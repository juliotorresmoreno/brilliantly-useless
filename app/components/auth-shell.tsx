import type { ReactNode } from "react";
import { Link } from "react-router";

export function AuthShell({
  eyebrow,
  title,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-ivory text-ink font-sans antialiased">
      <header className="border-b border-ink/10 bg-ivory/95">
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
            to="/"
            className="font-mono text-[11px] uppercase tracking-widest text-ink/60 transition hover:text-burgundy"
          >
            ← Back to home
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-md px-6 py-16 md:py-24">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-burgundy">
          {eyebrow}
        </p>
        <h1 className="font-serif text-4xl font-light leading-tight tracking-[-0.01em] text-ink md:text-5xl">
          {title}
        </h1>

        <div className="mt-10 border border-ink/15 bg-[#EFE9DA] p-6 md:p-8">
          {children}
        </div>

        <p className="mt-8 text-center text-[14px] text-ink/65">{footer}</p>
      </div>
    </main>
  );
}

export const inputClass =
  "mt-2 block w-full border border-ink/25 bg-ivory px-3.5 py-3 text-[15px] text-ink placeholder:text-ink/35 focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy";

export const buttonClass =
  "inline-flex w-full items-center justify-center border border-ink bg-ink px-7 py-3.5 text-sm text-ivory transition hover:border-burgundy hover:bg-burgundy disabled:cursor-not-allowed disabled:opacity-60";

export function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-2 text-[13px] text-burgundy">
      {message}
    </p>
  );
}
