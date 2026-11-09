import { Link } from "react-router";
import type { Route } from "./+types/philosophy";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Our Philosophy — Brilliantly Useless" },
    {
      name: "description",
      content: "Knowledge without an agenda. Why Brilliantly Useless exists.",
    },
  ];
}

export default function Philosophy() {
  return (
    <main className="min-h-screen bg-ink text-ivory font-sans antialiased">
      <header className="border-b border-ivory/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
          <Link
            to="/"
            className="font-serif text-base tracking-tight text-ivory md:text-lg"
            aria-label="Brilliantly Useless — home"
          >
            <span className="font-semibold tracking-[0.02em]">BRILLIANTLY</span>{" "}
            <span className="italic font-normal">Useless</span>
          </Link>
          <Link
            to="/"
            className="font-mono text-[11px] uppercase tracking-widest text-ivory/60 transition hover:text-ivory"
          >
            ← Back to home
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
        <p className="mb-10 font-mono text-[11px] uppercase tracking-[0.3em] text-ivory/50">
          Our Philosophy
        </p>

        <h1 className="font-serif text-[clamp(2.25rem,6vw,4.5rem)] font-light leading-[1.02] tracking-[-0.01em]">
          Knowledge without
          <br />
          <span className="italic" style={{ color: "#B47B84" }}>
            an agenda.
          </span>
        </h1>

        <div className="mx-auto mt-12 max-w-xl space-y-5 text-left text-[15px] leading-[1.75] text-ivory/75">
          <p>We believe curiosity deserves its own space.</p>
          <p>
            Not every question needs to become a business opportunity. Not
            every idea needs to increase productivity. Not everything worth
            learning needs a practical application.
          </p>
          <p className="font-serif text-lg italic text-ivory">
            Some things are simply fascinating.
          </p>
          <p className="font-serif text-lg italic" style={{ color: "#C99CA3" }}>
            And that is reason enough.
          </p>
        </div>

        <div className="mt-14 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-ivory/40">
          <span className="h-px w-8 bg-ivory/20" />
          <span>The Useless Society · Est. 2026</span>
          <span className="h-px w-8 bg-ivory/20" />
        </div>
      </article>
    </main>
  );
}
