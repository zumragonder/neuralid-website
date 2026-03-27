// TEST: IF YOU SEE THIS, YOU'RE EDITING THE RIGHT FILE
const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
    {children}
  </span>
);

const Card = ({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) => (
  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] transition hover:bg-white/[0.06]">
    <h3 className="text-base font-semibold text-white">{title}</h3>
    <p className="mt-2 text-sm leading-relaxed text-white/70">{desc}</p>
  </div>
);

const Stat = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
    <div className="text-xs text-white/60">{label}</div>
    <div className="mt-1 text-lg font-semibold tracking-tight">{value}</div>
  </div>
);

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black text-white">
      {/* background: soft grid + gradients */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.18),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(99,102,241,0.16),transparent_55%)]" />
        <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:48px_48px]" />
        <div className="absolute left-1/2 top-[-140px] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-3xl" />
      </div>

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-xl border border-white/10 bg-white/5">
              <div className="h-3 w-3 rounded-sm bg-white/80" />
            </div>
            <span className="font-semibold tracking-tight">NeuralID</span>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-white/75 md:flex">
            <a className="hover:text-white" href="#tech">Technology</a>
            <a className="hover:text-white" href="#use">Use Cases</a>
            <a className="hover:text-white" href="#bench">Benchmarks</a>
            <a className="hover:text-white" href="#faq">FAQ</a>
            <a className="hover:text-white" href="#contact">Contact</a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="/demo"
              className="rounded-xl bg-white px-3 py-2 text-sm font-medium text-black hover:bg-white/90"
            >
              Launch Demo
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative mx-auto max-w-6xl px-4 pb-10 pt-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-2xl">
            <Badge>Research Prototype</Badge>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight md:text-6xl">
              NeuralID
              <span className="block text-white/70">
                Behavioral Cognitive Fingerprinting
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-white/70 md:text-lg">
              NeuralID builds personalized cognitive signatures by analyzing interaction traces
              during problem-solving—errors, write–delete behavior, action intervals, and
              backtracking dynamics—into a compact feature vector per user.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/demo"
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

            <div className="mt-8 flex flex-wrap gap-2 text-xs text-white/60">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                keystroke traces
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                behavior vectors
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                explainable metrics
              </span>
            </div>
          </div>

          {/* right panel */}
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-white/85">Signature Snapshot</div>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs text-emerald-200">
                OPTIMAL
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <Stat label="Avg interval" value="~240 ms" />
              <Stat label="Backtracking" value="0.18" />
              <Stat label="Error bursts" value="Low" />
              <Stat label="Stability" value="High" />
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-black/40 p-4 text-xs leading-relaxed text-white/70">
              Output: <span className="text-white/85">signature_vector</span> +
              reason codes (e.g., long pauses, correction bursts, frequent revisions)
            </div>

            <div className="mt-4 text-xs text-white/55">
              Tip: Different users can solve the same task with distinct behavioral trajectories.
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section id="tech" className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
          Beyond outcome-only evaluation
        </h2>
        <p className="mt-3 max-w-2xl text-white/70">
          Correctness alone misses how a solution is reached. NeuralID captures the “how” as
          measurable, interpretable behavior signals.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Card
            title="Risk vs. Caution"
            desc="Fast attempts vs. careful iterative refinement—quantified through action timing and revision behavior."
          />
          <Card
            title="Backtracking Dynamics"
            desc="Undo/delete and re-edit patterns summarize stability and self-correction tendencies."
          />
          <Card
            title="Error Recovery Style"
            desc="Mistake type repetition + correction bursts reveal how users react under uncertainty."
          />
        </div>
      </section>

      {/* USE CASES */}
      <section id="use" className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Use cases</h2>
        <p className="mt-3 max-w-2xl text-white/70">
          NeuralID is designed as a behavior analytics layer that can support multiple evaluation and
          security settings.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Card
            title="Education & Assessment"
            desc="Compare problem-solving strategies, not only final answers; detect unusually inconsistent behavior."
          />
          <Card
            title="Behavioral Profiling"
            desc="Summarize users with a signature vector for clustering, similarity search, and longitudinal tracking."
          />
          <Card
            title="Integrity Signals"
            desc="Flag suspicious shifts in interaction fingerprints that may indicate external assistance or account misuse."
          />
        </div>
      </section>

      {/* BENCHMARKS */}
      <section id="bench" className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Benchmarks</h2>
        <p className="mt-3 max-w-2xl text-white/70">
          Prototype metrics shown below are placeholders—replace with your experiment results when ready.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Stat label="Signature consistency (same user)" value="↑ High" />
          <Stat label="Separability (between users)" value="↑ Strong" />
          <Stat label="False alarm rate" value="↓ Low" />
        </div>

        <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6">
          <div className="text-sm font-semibold text-white/85">Evaluation plan</div>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>• Collect multiple sessions per user across tasks.</li>
            <li>• Build per-user feature vectors (timing, edits, errors, backtracking).</li>
            <li>• Compare similarity within-user vs. between-user (e.g., cosine distance).</li>
          </ul>
        </div>
      </section>

      {/* DEMO CTA */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.04] p-8">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Ready to test the demo?
          </h2>
          <p className="mt-3 max-w-2xl text-white/70">
            Open the console, solve a mini task, and export the interaction log for signature extraction.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="/demo"
              className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-black hover:bg-white/90"
            >
              Launch Console
            </a>
            <a
              href="#faq"
              className="rounded-xl border border-white/15 px-4 py-2 text-sm text-white/90 hover:bg-white/5"
            >
              Read FAQ
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-6xl px-4 pb-12">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">FAQ</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Card
            title="What data do you collect?"
            desc="Only interaction traces (e.g., key events, timing, edits) required to compute behavior metrics. No sensitive content is required."
          />
          <Card
            title="Is it authentication?"
            desc="NeuralID can support identity or integrity signals, but the core goal is modeling cognitive behavior signatures."
          />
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
            <a className="hover:text-white" href="/demo">Demo</a>
          </div>
        </div>
      </footer>
    </main>
    
  );
}