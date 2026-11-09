import { Link } from "react-router";
import type { Route } from "./+types/courses";
import { courses } from "~/data/courses";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Courses — Brilliantly Useless" },
    {
      name: "description",
      content:
        "Structured academic learning paths at Brilliantly Useless, across philosophy, science, mathematics, economics and more.",
    },
  ];
}

const courseFormat = {
  name: "Courses",
  body: "Structured academic learning paths for topics that need progression.",
};

const subjects = [
  { n: "01", name: "Philosophy & Human Thought", note: "On mind, ethics, meaning, and the questions that refuse to close.", glyph: "φ" },
  { n: "02", name: "Art, Design & Visual Culture", note: "Form, image, and the visual languages that shape how we see.", glyph: "◬" },
  { n: "03", name: "Marketing, Psychology & Persuasion", note: "How narratives move people — and how to notice when they do.", glyph: "◉" },
  { n: "04", name: "Economics & Finance", note: "Incentives, markets, and the stories we tell about value.", glyph: "§" },
  { n: "05", name: "Mathematics, Statistics & Probability", note: "Structures, uncertainty, and the quiet elegance of proof.", glyph: "∑" },
  { n: "06", name: "Computer Science & Artificial Intelligence", note: "Computation, learning, and the limits of machines.", glyph: "⌘" },
  { n: "07", name: "Science & Natural Systems", note: "Matter, life, and the machinery of the physical world.", glyph: "⚛" },
  { n: "08", name: "Society, History & Civilization", note: "How we got here, and what we keep telling ourselves about it.", glyph: "†" },
];

export default function Courses() {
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
            to="/"
            className="font-mono text-[11px] uppercase tracking-widest text-ink/60 transition hover:text-burgundy"
          >
            ← Back to home
          </Link>
        </div>
      </header>

      <section className="border-b border-ink/10">
        <div className="mx-auto max-w-4xl px-6 py-20 md:py-28">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-burgundy">
            Format III
          </p>
          <h1 className="font-serif text-5xl font-light leading-tight tracking-[-0.01em] text-ink md:text-6xl">
            {courseFormat.name}
          </h1>
          <p className="mt-8 max-w-prose text-[17px] leading-[1.7] text-ink/75">
            {courseFormat.body}
          </p>
        </div>
      </section>

      <section className="border-b border-ink/10">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-burgundy">
            Catalogue
          </p>
          <h2 className="mb-14 font-serif text-4xl font-light leading-tight tracking-[-0.01em] text-ink md:text-5xl">
            Courses <span className="italic">on offer.</span>
          </h2>

          <ul className="grid grid-cols-1 gap-px border border-ink/15 bg-ink/15 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((c) => (
              <li key={c.slug} className="flex flex-col justify-between bg-ivory p-7">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    {c.subject}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl leading-tight text-ink">
                    <Link to={`/courses/${c.slug}`} className="transition hover:text-burgundy">
                      {c.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.65] text-ink/65">{c.summary}</p>
                </div>
                <p className="mt-6 flex items-center justify-between border-t border-ink/10 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  <span>{c.level}</span>
                  <span>{c.weeks} weeks</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#EDE7D8]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-burgundy">
            Subjects
          </p>
          <h2 className="mb-14 font-serif text-4xl font-light leading-tight tracking-[-0.01em] text-ink md:text-5xl">
            Where courses <span className="italic">take place.</span>
          </h2>

          <ul className="grid grid-cols-1 gap-px border border-ink/15 bg-ink/15 md:grid-cols-2">
            {subjects.map((s) => (
              <li key={s.n} className="flex items-start gap-5 bg-ivory p-6">
                <span className="font-serif text-2xl text-burgundy/70" aria-hidden="true">
                  {s.glyph}
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.15em] text-muted">{s.n}</p>
                  <h3 className="mt-1 font-serif text-[19px] leading-snug text-ink">{s.name}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink/65">{s.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
