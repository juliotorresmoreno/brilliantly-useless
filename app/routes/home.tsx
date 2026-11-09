import { Form, Link } from "react-router";
import type { Route } from "./+types/home";
import { getCurrentUser } from "~/.server/auth";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Brilliantly Useless — An Independent Academy for the Curious" },
    {
      name: "description",
      content:
        "Learn things you don't need. An independent interdisciplinary academy exploring philosophy, art, science, technology, economics, mathematics, history, psychology and culture. Knowledge without an agenda.",
    },
    { property: "og:title", content: "Brilliantly Useless" },
    {
      property: "og:description",
      content: "Knowledge without an agenda.",
    },
    { property: "og:type", content: "website" },
  ];
}

export async function loader({ request }: Route.LoaderArgs) {
  const user = await getCurrentUser(request);
  return {
    issue: { number: "No. 01", season: "Spring 2026" },
    user: user ? { label: user.name ?? user.email } : null,
  };
}

/* -------------------------------------------------------------------------- */
/*  Datos                                                                    */
/* -------------------------------------------------------------------------- */

const featured = [
  {
    n: "01",
    kind: "IDEA",
    title: "The Psychology of Luxury",
    abstract:
      "Why we pay more for things that do less — and what that tells us about status, scarcity, and the mind.",
    category: "Psychology",
    reading: "9 min",
    span: "wide",
  },
  {
    n: "02",
    kind: "DEEP DIVE",
    title: "The Ship of Theseus",
    abstract:
      "A short history of an old thought experiment, and why identity is still an open question.",
    category: "Philosophy",
    reading: "18 min",
    span: "narrow",
  },
  {
    n: "03",
    kind: "MISCELLANEA",
    title: "Why Is the Sky Blue?",
    abstract:
      "Rayleigh scattering, wave physics, and the quiet joy of finally understanding something you've seen every day.",
    category: "Science",
    reading: "7 min",
    span: "narrow",
  },
  {
    n: "04",
    kind: "EXPERIMENT",
    title: "Build a Neural Network From Scratch",
    abstract:
      "No frameworks. No abstractions. A notebook, some arithmetic, and a small network that learns.",
    category: "Computer Science",
    reading: "42 min",
    span: "wide",
  },
];

const departments = [
  {
    n: "01",
    name: "Philosophy & Human Thought",
    note: "On mind, ethics, meaning, and the questions that refuse to close.",
    glyph: "φ",
  },
  {
    n: "02",
    name: "Art, Design & Visual Culture",
    note: "Form, image, and the visual languages that shape how we see.",
    glyph: "◬",
  },
  {
    n: "03",
    name: "Marketing, Psychology & Persuasion",
    note: "How narratives move people — and how to notice when they do.",
    glyph: "◉",
  },
  {
    n: "04",
    name: "Economics & Finance",
    note: "Incentives, markets, and the stories we tell about value.",
    glyph: "§",
  },
  {
    n: "05",
    name: "Mathematics, Statistics & Probability",
    note: "Structures, uncertainty, and the quiet elegance of proof.",
    glyph: "∑",
  },
  {
    n: "06",
    name: "Computer Science & Artificial Intelligence",
    note: "Computation, learning, and the limits of machines.",
    glyph: "⌘",
  },
  {
    n: "07",
    name: "Science & Natural Systems",
    note: "Matter, life, and the machinery of the physical world.",
    glyph: "⚛",
  },
  {
    n: "08",
    name: "Society, History & Civilization",
    note: "How we got here, and what we keep telling ourselves about it.",
    glyph: "†",
  },
];

const collections = [
  { name: "Miscellanea", note: "Small, curious things that don't fit elsewhere." },
  { name: "The Human Condition", note: "Mind, body, and the problem of being a person." },
  { name: "Hidden Systems", note: "The infrastructure behind everyday life." },
  { name: "Everyday Mysteries", note: "Questions you forgot you had." },
  { name: "Beautifully Complex", note: "Deep structure, told clearly." },
  { name: "The Art of Everything", note: "Where craft, science, and beauty overlap." },
];

const formats = [
  {
    n: "I",
    name: "Ideas",
    body: "Short explorations of individual concepts. One idea, one page.",
  },
  {
    n: "II",
    name: "Deep Dives",
    body: "Detailed investigations into subjects that reward patience.",
  },
  {
    n: "III",
    name: "Courses",
    body: "Structured academic learning paths for topics that need progression.",
  },
  {
    n: "IV",
    name: "Experiments",
    body: "Interactive demonstrations and simulations. Learn by poking.",
  },
  {
    n: "V",
    name: "Unnecessary Thoughts",
    body: "Essays and philosophical reflections with no practical aim.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Página                                                                    */
/* -------------------------------------------------------------------------- */

export default function Home({ loaderData }: Route.ComponentProps) {
  const { issue, user } = loaderData;

  return (
    <main className="min-h-screen bg-ivory text-ink font-sans antialiased">
      {/* ================================================================ */}
      {/* NAVIGATION                                                       */}
      {/* ================================================================ */}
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

          <nav className="hidden items-center gap-7 text-[13px] text-ink/75 md:flex">
            <a href="#explore" className="transition hover:text-burgundy">Explore</a>
            <a href="#departments" className="transition hover:text-burgundy">Departments</a>
            <a href="#collections" className="transition hover:text-burgundy">Collections</a>
            <a href="/courses" className="transition hover:text-burgundy">Courses</a>
            <a href="#experiments" className="transition hover:text-burgundy">Experiments</a>
            <a href="#about" className="transition hover:text-burgundy">About</a>
          </nav>

          <div className="flex items-center gap-4">
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-muted lg:inline">
              {issue.number} · {issue.season}
            </span>
            {user ? (
              <>
                <span className="hidden text-[13px] text-ink/75 sm:inline">
                  {user.label}
                </span>
                <Form method="post" action="/logout">
                  <button
                    type="submit"
                    className="text-[13px] text-ink/75 transition hover:text-burgundy"
                  >
                    Sign out
                  </button>
                </Form>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-[13px] text-ink/75 transition hover:text-burgundy"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="hidden border border-ink px-4 py-2 text-[13px] text-ink transition hover:border-burgundy hover:bg-burgundy hover:text-ivory sm:inline-flex"
                >
                  Create account
                </Link>
              </>
            )}
            <button
              aria-label="Search"
              className="text-ink/70 transition hover:text-burgundy"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>
            <button
              aria-label="Menu"
              className="text-ink/70 transition hover:text-burgundy md:hidden"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* ================================================================ */}
      {/* HERO                                                             */}
      {/* ================================================================ */}
      <section className="relative border-b border-ink/10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 py-20 md:grid-cols-12 md:gap-10 md:py-28">
          {/* Columna editorial */}
          <div className="md:col-span-7">
            <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.28em] text-burgundy">
              An independent academy for the curious
            </p>

            <h1 className="font-serif text-[clamp(2.75rem,7vw,5.5rem)] font-light leading-[0.98] tracking-[-0.02em] text-ink">
              Learn things
              <br />
              you <span className="italic">don't need.</span>
            </h1>

            <p className="mt-9 max-w-xl text-[17px] leading-[1.7] text-ink/75">
              Explore fascinating ideas, scientific theories, mathematical
              curiosities, artistic movements, and the foundations of
              technology.
            </p>
            <p className="mt-3 max-w-xl text-[17px] italic leading-[1.7] text-ink/60">
              Not because you have to. Simply because understanding the world
              is wonderful.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#explore"
                className="inline-flex items-center gap-2 border border-ink bg-ink px-7 py-3.5 text-sm text-ivory transition hover:border-burgundy hover:bg-burgundy"
              >
                Explore the Library
                <span aria-hidden>→</span>
              </a>
              <a
                href="#about"
                className="border-b border-ink/40 pb-0.5 text-sm text-ink transition hover:border-burgundy hover:text-burgundy"
              >
                Our Philosophy
              </a>
            </div>

            {/* Nota de margen tipo manuscrito */}
            <div className="mt-14 flex items-start gap-4 border-t border-ink/10 pt-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                Fig. 01
              </span>
              <p className="font-serif text-sm italic leading-relaxed text-ink/60">
                From the editors — "Not everything you learn needs to become
                something you earn."
              </p>
            </div>
          </div>

          {/* Collage victoriano */}
          <aside className="relative md:col-span-5 md:border-l md:border-ink/10 md:pl-10">
            <div className="grid grid-cols-2 gap-4">
              {/* Placa 1: diagrama astronómico */}
              <div className="relative col-span-2 aspect-[16/10] overflow-hidden border border-ink/15 bg-[#EAE4D5]">
                <div className="absolute inset-0 [background-image:radial-gradient(circle_at_center,rgba(34,33,30,0.08)_1px,transparent_1px)] [background-size:14px_14px]" />
                <svg viewBox="0 0 400 250" className="absolute inset-0 h-full w-full" aria-hidden>
                  <g fill="none" stroke="#22211E" strokeOpacity="0.55" strokeWidth="0.8">
                    <circle cx="200" cy="125" r="90" />
                    <circle cx="200" cy="125" r="60" />
                    <circle cx="200" cy="125" r="30" />
                    <ellipse cx="200" cy="125" rx="140" ry="40" />
                    <ellipse cx="200" cy="125" rx="40" ry="140" />
                    <line x1="40" y1="125" x2="360" y2="125" strokeDasharray="2 4" />
                    <line x1="200" y1="10" x2="200" y2="240" strokeDasharray="2 4" />
                  </g>
                  <g fill="#762E38" fillOpacity="0.7">
                    <circle cx="200" cy="125" r="3" />
                    <circle cx="290" cy="125" r="2" />
                    <circle cx="140" cy="80" r="2" />
                  </g>
                </svg>
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-ink/50">
                  <span>Orbital diagram</span>
                  <span>Pl. II</span>
                </div>
              </div>

              {/* Placa 2: manuscrito matemático */}
              <div className="relative aspect-square overflow-hidden border border-ink/15 bg-[#EFE9DA] p-4">
                <p className="font-serif text-[10px] italic text-ink/70 leading-relaxed">
                  ∫ f(x) dx = F(b) − F(a)
                  <br />
                  <span className="not-italic font-mono text-[9px] uppercase tracking-widest text-ink/40">
                    Lemma iii · de calculo
                  </span>
                </p>
                <div className="absolute bottom-2 right-3 font-serif text-4xl italic text-ink/10">
                  ∫
                </div>
              </div>

              {/* Placa 3: sello institucional */}
              <div className="relative flex aspect-square flex-col items-center justify-center overflow-hidden border border-ink/15 bg-sage text-ivory">
                <span className="font-serif text-3xl italic leading-none">Bu</span>
                <span className="mt-2 font-mono text-[8px] uppercase tracking-[0.25em] text-ivory/70">
                  Est. MMXXVI
                </span>
              </div>
            </div>

            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Plates from the reading room
            </p>
          </aside>
        </div>
      </section>

      {/* ================================================================ */}
      {/* FEATURED PUBLICATIONS                                            */}
      {/* ================================================================ */}
      <section id="explore" className="border-b border-ink/10">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <div className="mb-12 grid grid-cols-1 items-end gap-6 border-b border-ink/15 pb-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-burgundy">
                The Knowledge Library
              </p>
              <h2 className="font-serif text-4xl font-light leading-tight tracking-[-0.01em] text-ink md:text-6xl">
                The things worth knowing.
              </h2>
            </div>
            <div className="md:col-span-4 md:col-start-9 md:text-right">
              <a
                href="#"
                className="font-mono text-[11px] uppercase tracking-widest text-ink/60 transition hover:text-burgundy"
              >
                All publications →
              </a>
            </div>
          </div>

          {/* Grid editorial asimétrico */}
          <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-12">
            {featured.map((p, i) => {
              const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];
              return (
                <article key={p.n} className={`${spans[i]} group`}>
                  <div className="mb-4 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                    <span className="text-burgundy">{p.kind}</span>
                    <span className="h-px flex-1 bg-ink/15" />
                    <span>{p.n}</span>
                  </div>

                  <h3 className="font-serif text-[28px] font-light leading-[1.15] text-ink transition group-hover:text-burgundy md:text-[34px]">
                    {p.title}
                  </h3>

                  <p className="mt-4 max-w-prose text-[15px] leading-[1.7] text-ink/70">
                    {p.abstract}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    <span>{p.category}</span>
                    <span>{p.reading}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* DEPARTMENTS                                                      */}
      {/* ================================================================ */}
      <section id="departments" className="border-b border-ink/10 bg-[#EDE7D8]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <div className="mb-14 grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-burgundy">
                Our Departments
              </p>
              <h2 className="font-serif text-4xl font-light leading-[1.05] tracking-[-0.01em] text-ink md:text-6xl">
                Eight faculties.
                <br />
                <span className="italic">One curiosity.</span>
              </h2>
            </div>
            <div className="md:col-span-5 md:col-start-8 md:flex md:items-end">
              <p className="text-[15px] leading-[1.7] text-ink/70">
                Each department is a room in a larger library. Read a single
                idea, follow a thread, or spend a season inside one discipline.
                Nothing is gated.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 border-t border-ink/20 md:grid-cols-2">
            {departments.map((d, i) => (
              <a
                key={d.n}
                href="#"
                className={`group flex items-start gap-5 border-b border-ink/15 py-7 transition hover:bg-ivory/60 ${i % 2 === 0 ? "md:border-r md:pr-8" : "md:pl-8"
                  }`}
              >
                <span className="mt-1 font-mono text-[11px] tracking-[0.15em] text-muted">
                  {d.n}
                </span>
                <span className="font-serif text-2xl text-burgundy/70 group-hover:text-burgundy">
                  {d.glyph}
                </span>
                <div className="flex-1">
                  <h3 className="font-serif text-[19px] leading-snug text-ink transition group-hover:text-burgundy">
                    {d.name}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink/65">
                    {d.note}
                  </p>
                </div>
                <span className="self-center font-serif text-lg text-ink/30 transition group-hover:text-burgundy group-hover:translate-x-0.5">
                  →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* COLLECTIONS                                                      */}
      {/* ================================================================ */}
      <section id="collections" className="border-b border-ink/10">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <div className="mb-14 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-burgundy">
                Curated Knowledge
              </p>
              <h2 className="font-serif text-4xl font-light leading-tight tracking-[-0.01em] text-ink md:text-5xl">
                Collections that<br />
                <span className="italic">cross disciplines.</span>
              </h2>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <p className="text-[14.5px] leading-[1.7] text-ink/65">
                Reading paths that connect ideas across departments — for
                when a single question leads somewhere unexpected.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-px border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((c, i) => (
              <a
                key={c.name}
                href="#"
                className="group flex min-h-[150px] flex-col justify-between bg-ivory p-6 transition hover:bg-[#EAE4D5]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Collection {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-serif text-xl leading-tight text-ink transition group-hover:text-burgundy">
                    {c.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.6] text-ink/60">
                    {c.note}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* FORMATS                                                          */}
      {/* ================================================================ */}
      <section className="border-b border-ink/10 bg-ivory">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-burgundy">
              A different way to learn
            </p>
            <h2 className="font-serif text-4xl font-light leading-tight tracking-[-0.01em] text-ink md:text-5xl">
              Five formats,
              <br />
              <span className="italic">one temperament.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
            {formats.map((f, i) => (
              <div
                key={f.n}
                className={
                  i === 0
                    ? "md:col-span-2 md:border-r md:border-ink/10 md:pr-10"
                    : ""
                }
              >
                <div className="mb-2 flex items-baseline gap-3">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-burgundy">
                    {f.n}
                  </span>
                  <h3 className="font-serif text-2xl leading-none text-ink">
                    {f.name}
                  </h3>
                </div>
                <p className="mt-2 text-[14px] leading-[1.65] text-ink/65">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* MANIFESTO                                                        */}
      {/* ================================================================ */}
      <section id="about" className="bg-ink text-ivory">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
          <p className="mb-10 font-mono text-[11px] uppercase tracking-[0.3em] text-ivory/50">
            Our Philosophy
          </p>

          <h2 className="font-serif text-[clamp(2.25rem,6vw,4.5rem)] font-light leading-[1.02] tracking-[-0.01em]">
            Knowledge without
            <br />
            <span className="italic text-burgundy/90" style={{ color: "#B47B84" }}>
              an agenda.
            </span>
          </h2>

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
        </div>
      </section>

      {/* ================================================================ */}
      {/* FOOTER                                                           */}
      {/* ================================================================ */}
      <footer className="bg-[#1A1917] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-serif text-2xl tracking-tight text-ivory">
                <span className="font-semibold">BRILLIANTLY</span>{" "}
                <span className="italic">Useless</span>
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-ivory opacity-50">
                The Useless Society · Est. 2026
              </p>
              <p className="mt-8 max-w-sm font-serif text-lg italic leading-relaxed text-ivory opacity-90">
                Stay curious. Be unnecessarily intelligent.
              </p>
            </div>

            <div className="md:col-span-2">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-ivory opacity-50">
                Explore
              </p>
              <ul className="space-y-2.5 text-sm text-ivory opacity-80">
                <li><a href="#explore" className="transition hover:opacity-100 hover:text-ivory">Library</a></li>
                <li><a href="#departments" className="transition hover:opacity-100 hover:text-ivory">Departments</a></li>
                <li><a href="#collections" className="transition hover:opacity-100 hover:text-ivory">Collections</a></li>
                <li><a href="/courses" className="transition hover:opacity-100 hover:text-ivory">Courses</a></li>
                <li><a href="#experiments" className="transition hover:opacity-100 hover:text-ivory">Experiments</a></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-ivory opacity-50">
                About
              </p>
              <ul className="space-y-2.5 text-sm text-ivory opacity-80">
                <li><a href="/philosophy" className="transition hover:opacity-100 hover:text-ivory">Philosophy</a></li>
                <li><a href="#" className="transition hover:opacity-100 hover:text-ivory">Colophon</a></li>
                <li><a href="#" className="transition hover:opacity-100 hover:text-ivory">Contact</a></li>
                <li><a href="/privacy" className="transition hover:opacity-100 hover:text-ivory">Privacy</a></li>
                <li><a href="#" className="transition hover:opacity-100 hover:text-ivory">RSS</a></li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-ivory opacity-50">
                Elsewhere
              </p>
              <ul className="space-y-2.5 text-sm text-ivory opacity-80">
                <li><a href="#" className="transition hover:opacity-100 hover:text-ivory">Mastodon</a></li>
                <li><a href="#" className="transition hover:opacity-100 hover:text-ivory">Newsletter</a></li>
                <li><a href="#" className="transition hover:opacity-100 hover:text-ivory">Colophon & colophon</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-ivory/10 pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory opacity-40 md:flex-row">
            <span>© 2026 Brilliantly Useless</span>
            <span>No analytics · no tracking · no agenda</span>
          </div>
        </div>
      </footer>
    </main>
  );
}