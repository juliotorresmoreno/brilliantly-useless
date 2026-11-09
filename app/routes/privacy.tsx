import type { Route } from "./+types/privacy";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Privacy Policy — Brilliantly Useless" },
    {
      name: "description",
      content:
        "How Brilliantly Useless handles information when you visit the site.",
    },
  ];
}

const LAST_UPDATED = "9 November 2026";

export default function Privacy() {
  return (
    <main className="min-h-screen bg-ivory text-ink font-sans antialiased">
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-ivory/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
          <a
            href="/"
            className="font-serif text-base tracking-tight text-ink md:text-lg"
            aria-label="Brilliantly Useless — home"
          >
            <span className="font-semibold tracking-[0.02em]">BRILLIANTLY</span>{" "}
            <span className="italic font-normal">Useless</span>
          </a>
          <a
            href="/"
            className="font-mono text-[11px] uppercase tracking-widest text-ink/60 transition hover:text-burgundy"
          >
            ← Back to home
          </a>
        </div>
      </header>

      <article className="mx-auto max-w-2xl px-6 py-20 md:py-28">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-burgundy">
          Legal
        </p>
        <h1 className="font-serif text-5xl font-light leading-tight tracking-[-0.01em] text-ink md:text-6xl">
          Privacy Policy
        </h1>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          Last updated: {LAST_UPDATED}
        </p>

        <div className="mt-12 space-y-10 text-[15px] leading-[1.75] text-ink/80">
          <section>
            <h2 className="mb-3 font-serif text-2xl font-light text-ink">
              Summary
            </h2>
            <p>
              Brilliantly Useless is an independent publication. Reading the
              site does not require an account, and we do not run analytics or
              advertising. If you create an account, we store your email
              address, an optional name, and a securely hashed password. We
              set one essential cookie to keep you signed in. This policy
              explains what data is involved and who receives it.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl font-light text-ink">
              Information you give us
            </h2>
            <p>
              <strong className="font-medium text-ink">Account data.</strong>{" "}
              When you create an account we collect your email address and,
              optionally, your name. Your password is never stored in plain
              text; we keep only a salted PBKDF2-SHA256 hash of it. We use this
              information to identify you, let you sign in, and contact you
              about your account if needed.
            </p>
            <p className="mt-4">
              <strong className="font-medium text-ink">Course enrollments.</strong>{" "}
              When you enroll in a course we record which course you joined and
              when. You can leave a course at any time, which removes that
              record.
            </p>
            <p className="mt-4">
              The site has no comment, contact or checkout forms. If we add
              features that collect other information, this policy will be
              updated before they go live.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl font-light text-ink">
              Information collected automatically
            </h2>
            <p>
              Like any website, our hosting infrastructure may process
              technical data needed to deliver pages to you, such as your IP
              address, the requested URL, the time of the request, and your
              browser type. This data is used to operate and secure the site
              and is handled by our hosting provider under its own policies. We
              do not use it to build profiles of visitors.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl font-light text-ink">
              Cookies and local storage
            </h2>
            <p>
              We set one essential cookie, named <span className="font-mono text-[13px]">bu_session</span>, when you
              sign in. It holds a random session token so you stay signed in,
              and it is removed when you sign out or after 30 days. It is
              <strong className="font-medium text-ink"> not</strong> used for tracking, and we set no other cookies.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl font-light text-ink">
              Third-party services
            </h2>
            <p>
              The site loads the Inter typeface from Google Fonts. When your
              browser requests that font, Google may receive your IP address
              and the request headers. Google processes this under its own
              privacy policy. Links to external services, such as social
              platforms, are governed by those services' policies once you
              leave this site.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl font-light text-ink">
              How we use information
            </h2>
            <p>
              Account data is used only to run your account. Technical data is
              used only to serve, maintain and protect the site. We do not
              sell, rent or share personal information, and we do not use it
              for advertising.
            </p>
            <p className="mt-4">
              Account data is stored in a Cloudflare D1 database. We keep it
              while your account exists. You can ask us to delete your account
              and its data at any time (see Contact below).
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl font-light text-ink">
              Children
            </h2>
            <p>
              The site is not directed at children under 13, and we do not
              knowingly collect personal information from them.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl font-light text-ink">
              Your rights
            </h2>
            <p>
              Depending on where you live, you may have rights to access,
              correct or delete personal information we hold about you, and to
              object to or restrict certain processing. Because we hold little
              or no personal information, most requests will have a short
              answer. To make a request, use the contact details below.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl font-light text-ink">
              Changes to this policy
            </h2>
            <p>
              We may update this policy from time to time. The date at the top
              of this page shows when it last changed.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl font-light text-ink">
              Contact
            </h2>
            <p>
              Questions about this policy can be sent to{" "}
              <span className="font-mono text-[13px]">[contact email]</span>.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
