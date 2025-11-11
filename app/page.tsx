import Link from "next/link";

const HOW_IT_WORKS = [
  {
    title: "Take the quiz",
    description:
      "Answer 15 beginner-friendly questions about how you think, react, and prefer to work.",
  },
  {
    title: "Instant scoring",
    description:
      "We crunch the psychology-backed scoring system to reveal which tech paths match you best.",
  },
  {
    title: "Personalized roadmap",
    description:
      "See the top 3 career paths with tailored guidance so you know exactly where to start.",
  },
];

export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.15),_transparent_55%)]" />
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-24 px-6 py-24 sm:px-10 lg:px-16">
        <section className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div className="space-y-8">
            <span className="inline-flex items-center rounded-full border border-slate-800 bg-slate-900/60 px-4 py-1 text-sm text-slate-300 shadow-sm shadow-slate-900/40 backdrop-blur">
              10-minute assessment · Beginner friendly
            </span>
            <header className="space-y-6">
              <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Find Your Perfect Tech Career Path in 10 Minutes
              </h1>
              <p className="text-lg text-slate-300 sm:text-xl">
                No technical knowledge required. Just answer honestly and we’ll
                match you to the tech roles that fit your strengths, personality,
                and motivations.
              </p>
            </header>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/quiz"
                className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                Start Assessment
                <span aria-hidden className="ml-2 text-xl">
                  →
                </span>
              </Link>
              <p className="text-sm text-slate-400">
                Trusted by beginners, students, and career switchers.
              </p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60 p-8 shadow-xl shadow-cyan-500/10 backdrop-blur">
            <div className="absolute -top-16 right-0 h-40 w-40 rounded-full bg-cyan-500/30 blur-3xl" />
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">
                What you’ll discover
              </p>
              <ul className="space-y-4 text-sm text-slate-200">
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300" />
                  <div>
                    <p className="font-medium text-white">
                      Top 3 tech career matches
                    </p>
                    <p className="text-slate-300/90">
                      Ranked by fit with personalized insights from your answers.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300" />
                  <div>
                    <p className="font-medium text-white">
                      Day-in-the-life snapshots
                    </p>
                    <p className="text-slate-300/90">
                      Understand what daily work looks like before you commit.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300" />
                  <div>
                    <p className="font-medium text-white">
                      Step-by-step learning plans
                    </p>
                    <p className="text-slate-300/90">
                      Concrete roadmap, starter project ideas, and skills to build.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            How it works
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {HOW_IT_WORKS.map((item, index) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-cyan-400/60 hover:bg-slate-900/80"
              >
                <span className="text-sm font-semibold text-cyan-300">
                  Step {index + 1}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-auto border-t border-slate-800/80 pt-8 text-sm text-slate-400">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p>
              Built by Tech Path Finder · Helping beginners choose their first tech
              adventure.
            </p>
            <Link
              href="mailto:hello@techpathfinder.com"
              className="text-slate-300 transition hover:text-white"
            >
              hello@techpathfinder.com
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}

