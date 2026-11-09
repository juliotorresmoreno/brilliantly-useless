import { Form, Link, data, redirect, useNavigation } from "react-router";
import type { Route } from "./+types/course";
import { findCourse } from "~/data/courses";
import { enroll, isEnrolled, unenroll } from "~/.server/enrollments";
import { getCurrentUser } from "~/.server/auth";
import { buttonClass } from "~/components/auth-shell";

export function meta({ params }: Route.MetaArgs) {
  const course = findCourse(params.slug);
  const title = course ? course.title : "Course";
  return [
    { title: `${title} — Brilliantly Useless` },
    ...(course ? [{ name: "description", content: course.summary }] : []),
  ];
}

export async function loader({ params, request }: Route.LoaderArgs) {
  const course = findCourse(params.slug);
  if (!course) throw data("The requested course could not be found.", { status: 404 });

  const user = await getCurrentUser(request);
  const enrolled = user ? await isEnrolled(user.id, course.slug) : false;
  return { course, signedIn: user !== null, enrolled };
}

export async function action({ params, request }: Route.ActionArgs) {
  const course = findCourse(params.slug);
  if (!course) throw data("The requested course could not be found.", { status: 404 });

  const here = `/courses/${course.slug}`;
  const user = await getCurrentUser(request);
  if (!user) {
    return redirect(`/login?redirectTo=${encodeURIComponent(here)}`);
  }

  const form = await request.formData();
  const intent = form.get("intent");
  if (intent === "enroll") {
    await enroll(user.id, course.slug);
  } else if (intent === "unenroll") {
    await unenroll(user.id, course.slug);
  } else {
    throw data("Unknown action.", { status: 400 });
  }
  return redirect(here);
}

export default function Course({ loaderData }: Route.ComponentProps) {
  const { course, signedIn, enrolled } = loaderData;
  const navigation = useNavigation();
  const busy = navigation.state === "submitting";

  return (
    <main className="min-h-screen bg-ivory text-ink font-sans antialiased">
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-ivory/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
          <Link
            to="/"
            className="font-serif text-base tracking-tight text-ink md:text-lg"
            aria-label="Brilliantly Useless — home"
          >
            <span className="font-semibold tracking-[0.02em]">BRILLIANTLY</span>{" "}
            <span className="italic font-normal">Useless</span>
          </Link>
          <Link
            to="/courses"
            className="font-mono text-[11px] uppercase tracking-widest text-ink/60 transition hover:text-burgundy"
          >
            ← All courses
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-burgundy">
          {course.subject}
        </p>
        <h1 className="mt-4 font-serif text-4xl font-light leading-tight tracking-[-0.01em] text-ink md:text-6xl">
          {course.title}
        </h1>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          {course.level} · {course.weeks} weeks · {course.modules.length} modules
        </p>

        <div className="mt-10 space-y-5 text-[16px] leading-[1.75] text-ink/80">
          {course.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <section className="mt-14">
          <h2 className="mb-6 font-mono text-[11px] uppercase tracking-[0.25em] text-ink/60">
            Modules
          </h2>
          <ol className="divide-y divide-ink/10 border-y border-ink/10">
            {course.modules.map((m, i) => (
              <li key={m} className="flex items-baseline gap-5 py-4">
                <span className="font-mono text-[11px] tracking-[0.15em] text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-serif text-lg text-ink">{m}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-14 border border-ink/15 bg-[#EFE9DA] p-6 md:p-8">
          {!signedIn ? (
            <div className="space-y-5">
              <p className="text-[15px] leading-[1.7] text-ink/75">
                Sign in or create an account to enroll in this course.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  to={`/login?redirectTo=${encodeURIComponent(`/courses/${course.slug}`)}`}
                  className={buttonClass}
                >
                  Sign in to enroll
                </Link>
                <Link
                  to={`/register?redirectTo=${encodeURIComponent(`/courses/${course.slug}`)}`}
                  className="inline-flex w-full items-center justify-center border border-ink px-7 py-3.5 text-sm text-ink transition hover:border-burgundy hover:text-burgundy"
                >
                  Create account
                </Link>
              </div>
            </div>
          ) : enrolled ? (
            <div className="space-y-5">
              <p className="text-[15px] leading-[1.7] text-ink/75">
                <span className="font-serif text-lg italic text-burgundy">You are enrolled.</span>{" "}
                Good luck with the course.
              </p>
              <Form method="post">
                <input type="hidden" name="intent" value="unenroll" />
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex w-full items-center justify-center border border-ink px-7 py-3.5 text-sm text-ink transition hover:border-burgundy hover:text-burgundy disabled:opacity-60 sm:w-auto"
                >
                  {busy ? "Updating…" : "Leave course"}
                </button>
              </Form>
            </div>
          ) : (
            <div className="space-y-5">
              <p className="text-[15px] leading-[1.7] text-ink/75">
                Enroll to add this course to your list.
              </p>
              <Form method="post">
                <input type="hidden" name="intent" value="enroll" />
                <button type="submit" disabled={busy} className={`${buttonClass} sm:w-auto sm:px-10`}>
                  {busy ? "Enrolling…" : "Enroll in this course"}
                </button>
              </Form>
            </div>
          )}
        </section>
      </article>
    </main>
  );
}
