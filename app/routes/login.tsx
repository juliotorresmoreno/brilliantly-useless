import { Form, Link, data, redirect, useNavigation } from "react-router";
import type { Route } from "./+types/login";
import {
  checkCredentials,
  createSession,
  getCurrentUser,
  safeRedirect,
  sessionCookie,
} from "~/.server/auth";
import {
  AuthShell,
  FieldError,
  buttonClass,
  inputClass,
} from "~/components/auth-shell";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Sign in — Brilliantly Useless" }];
}

export async function loader({ request }: Route.LoaderArgs) {
  const redirectTo = safeRedirect(new URL(request.url).searchParams.get("redirectTo"));
  if (await getCurrentUser(request)) throw redirect(redirectTo);
  return { redirectTo };
}

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  const redirectTo = safeRedirect(String(form.get("redirectTo") ?? ""));

  if (!email || !password) {
    return data(
      { error: "Enter your email and password.", email },
      { status: 400 },
    );
  }

  const userId = await checkCredentials(email, password);
  if (!userId) {
    // Same message for unknown email and wrong password.
    return data(
      { error: "Invalid email or password.", email },
      { status: 401 },
    );
  }

  const token = await createSession(userId);
  return redirect(redirectTo, {
    headers: { "Set-Cookie": await sessionCookie.serialize(token) },
  });
}

export default function Login({ loaderData, actionData }: Route.ComponentProps) {
  const navigation = useNavigation();
  const submitting = navigation.state === "submitting";

  return (
    <AuthShell
      eyebrow="Members"
      title="Sign in"
      footer={
        <>
          New here?{" "}
          <Link to="/register" className="text-burgundy underline underline-offset-4">
            Create an account
          </Link>
        </>
      }
    >
      <Form method="post" className="space-y-6" noValidate>
        <input type="hidden" name="redirectTo" value={loaderData.redirectTo} />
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
        </div>

        <div>
          <label htmlFor="password" className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className={inputClass}
          />
        </div>

        {actionData?.error && <FieldError message={actionData.error} />}

        <button type="submit" disabled={submitting} className={buttonClass}>
          {submitting ? "Signing in…" : "Sign in"}
        </button>
      </Form>
    </AuthShell>
  );
}
