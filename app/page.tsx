export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-white/10 ring-1 ring-white/15" />
            <span className="font-semibold tracking-tight">NeuralID</span>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-white/80 md:flex">
            <a className="hover:text-white" href="#tech">Technology</a>
            <a className="hover:text-white" href="#use">Use Cases</a>
            <a className="hover:text-white" href="#bench">Benchmarks</a>
            <a className="hover:text-white" href="#faq">FAQ</a>
            <a className="hover:text-white" href="#contact">Contact</a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#demo"
              className="rounded-xl border border-white/15 px-3 py-2 text-sm text-white/90 hover:bg-white/5"
            >
              Try Demo
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Research Prototype
        </div>

        <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
          NeuralID
          <span className="block text-white/70">Behavioral Cognitive Fingerprinting</span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
          NeuralID models problem-solving behavior from interaction traces (errors, write–delete
          ratio, action intervals, and backtracking) to build a personalized cognitive signature
          vector per user.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#demo"
            className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-black hover:bg-white/90"
          >
            Try Interactive Demo
          </a>
          <a
            href="#tech"
            className="rounded-xl border border-white/15 px-4 py-2 text-sm text-white/90 hover:bg-white/5"
          >
            Explore Technology
          </a>
        </div>
      </section>

      {/* PROBLEM / WHY */}
      <section id="tech" className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
          Beyond outcome-only evaluation
        </h2>
        <p className="mt-3 max-w-2xl text-white/70">
          Two users can reach the same answer with very different strategies. NeuralID captures the
          behavioral pattern behind problem-solving.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { title: "Risk vs. Caution", desc: "Fast attempts vs. careful iterative refinement." },
            { title: "Backtracking", desc: "Undo/delete and revision frequency as a stability cue." },
            { title: "Error Patterns", desc: "Repeated mistake types and recovery style." }
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]"
            >
              <h3 className="text-base font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PIPELINE + STATUS */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-semibold">How it works</h2>
            <ol className="mt-4 space-y-3 text-sm text-white/75">
              <li>1) Collect events: keypress, delete/backspace, submits</li>
              <li>2) Extract features: intervals, ratios, error/backtracking indices</li>
              <li>3) Aggregate per-user: summary stats + normalized vector</li>
              <li>4) Output: signature + interpretable reason codes</li>
            </ol>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white/80">Pipeline Status</h3>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs text-emerald-200">
                OPTIMAL
              </span>
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between text-white/75">
                <span>Event Ingestion</span>
                <span className="text-white/60">~12ms</span>
              </div>
              <div className="flex items-center justify-between text-white/75">
                <span>Feature Extraction</span>
                <span className="text-white/60">vectorize</span>
              </div>
              <div className="flex items-center justify-between text-white/75">
                <span>Signature Confidence</span>
                <span className="text-white/60">94.2%</span>
              </div>

              <div className="mt-6 rounded-xl border border-white/10 bg-black/40 p-4 text-xs text-white/70">
                Output: user_signature_vector + reason_codes (high backtracking, long pauses, frequent
                correction bursts)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEMO CTA */}
      <section id="demo" className="mx-auto max-w-6xl px-4 py-14">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-8">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Ready to test the demo?
          </h2>
          <p className="mt-3 max-w-2xl text-white/70">
            Launch the console, solve a task, and observe how behavior metrics shape the signature.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="/demo"
              className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-black hover:bg-white/90"
            >
              Launch Console
            </a>
            <a
              href="#contact"
              className="rounded-xl border border-white/15 px-4 py-2 text-sm text-white/90 hover:bg-white/5"
            >
              Contact
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="text-white/80">NeuralID</span> — Behavioral cognitive fingerprinting prototype.
          </div>
          <div className="flex gap-4">
            <a className="hover:text-white" href="#tech">Technology</a>
            <a className="hover:text-white" href="#demo">Demo</a>
          </div>
        </div>
      </footer>
    </main>
  );
}