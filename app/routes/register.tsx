import { Form, Link, data, redirect, useNavigation } from "react-router";
import type { Route } from "./+types/register";
import {
  type FormErrors,
  createAccount,
  createSession,
  getCurrentUser,
  safeRedirect,
  sessionCookie,
  validateRegistration,
} from "~/.server/auth";
import {
  AuthShell,
  FieldError,
  buttonClass,
  inputClass,
} from "~/components/auth-shell";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Create account — Brilliantly Useless" }];
}

export async function loader({ request }: Route.LoaderArgs) {
  const redirectTo = safeRedirect(new URL(request.url).searchParams.get("redirectTo"));
  if (await getCurrentUser(request)) throw redirect(redirectTo);
  return { redirectTo };
}

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();
  const values = {
    email: String(form.get("email") ?? "").trim().toLowerCase(),
    name: String(form.get("name") ?? "").trim(),
    password: String(form.get("password") ?? ""),
  };

  const redirectTo = safeRedirect(String(form.get("redirectTo") ?? ""));

  const errors = validateRegistration(values);
  if (errors) {
    return data(
      { errors, email: values.email, name: values.name },
      { status: 400 },
    );
  }

  const userId = await createAccount(values.email, values.name, values.password);
  if (!userId) {
    const conflict: FormErrors = {
      email: "An account with this email already exists.",
    };
    return data(
      {
        errors: conflict,
        email: values.email,
        name: values.name,
      },
      { status: 409 },
    );
  }

  const token = await createSession(userId);
  return redirect(redirectTo, {
    headers: { "Set-Cookie": await sessionCookie.serialize(token) },
  });
}

export default function Register({ loaderData, actionData }: Route.ComponentProps) {
  const navigation = useNavigation();
  const submitting = navigation.state === "submitting";
  const errors: FormErrors | undefined = actionData?.errors;

  return (
    <AuthShell
      eyebrow="Members"
      title="Create account"
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="text-burgundy underline underline-offset-4">
            Sign in
          </Link>
        </>
      }
    >
      <Form method="post" className="space-y-6" noValidate>
        <input type="hidden" name="redirectTo" value={loaderData.redirectTo} />
        <div>
          <label htmlFor="name" className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70">
            Name <span className="normal-case tracking-normal text-ink/40">(optional)</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            defaultValue={actionData?.name ?? ""}
            className={inputClass}
          />
          <FieldError message={errors?.name} />
        </div>

        <div>
          <label htmlFor="email" className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={actionData?.email ?? ""}
            className={inputClass}
          />
          <FieldError message={errors?.email} />
        </div>

        <div>
          <label htmlFor="password" className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            aria-describedby="password-hint"
            className={inputClass}
          />
          <p id="password-hint" className="mt-2 text-[12px] text-ink/55">
            At least 8 characters.
          </p>
          <FieldError message={errors?.password} />
        </div>

        {errors?.form && <FieldError message={errors.form} />}

        <button type="submit" disabled={submitting} className={buttonClass}>
          {submitting ? "Creating account…" : "Create account"}
        </button>
      </Form>
    </AuthShell>
  );
}
