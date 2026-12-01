import RadarChart from "./components/RadarChart";
import { Badge, ButtonLink, Card, SectionHeading, Stat } from "./components/ui";
import { AXES } from "./lib/signature";
import { site } from "./lib/site";

const exampleSignature = [0.72, 0.58, 0.31, 0.44, 0.2, 0.36];

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const signals = [
  { name: "Action intervals", what: "Time between keystrokes — median, spread and rhythm stability." },
  { name: "Write–delete ratio", what: "How much is removed relative to what is written." },
  { name: "Correction bursts", what: "Runs of consecutive deletions that signal a rethink." },
  { name: "Thinking pauses", what: "Gaps over two seconds and where they occur." },
  { name: "Planning latency", what: "Time from seeing the task to the first action." },
  { name: "Error recovery", what: "Failed attempts and how behavior changes afterwards." },
];

const steps = [
  { n: "01", title: "Capture", desc: "Lightweight events — inserts, deletions, pastes, submissions — with timestamps. No screen or camera." },
  { n: "02", title: "Extract", desc: "Raw traces become interpretable features: intervals, ratios, bursts, pauses and error indices." },
  { n: "03", title: "Normalize", desc: "Features are scaled into a compact signature vector, comparable across users and sessions." },
  { n: "04", title: "Explain", desc: "Every signature ships with reason codes, so a result is never a black-box score." },
];

const faqs = [
  {
    q: "What data does NeuralID collect?",
    a: "Only interaction metadata: when a character was inserted or deleted, when something was pasted, and when an answer was submitted. The interactive demo runs entirely in your browser and sends nothing to a server.",
  },
  {
    q: "Is this a form of authentication?",
    a: "Not primarily. NeuralID models how someone approaches a problem. Signatures can support integrity signals — for example, a sudden shift in behavior — but they are designed to inform people, not to make automatic decisions.",
  },
  {
    q: "How is this different from keystroke biometrics?",
    a: "Classic keystroke dynamics focus on typing timing to identify a person. NeuralID focuses on problem-solving behavior — revisions, pauses, trial-and-error and planning — to describe a strategy.",
  },
  {
    q: "Can two people reach the same answer and get different signatures?",
    a: "Yes, and that is the point. Outcome-only evaluation treats them as identical; NeuralID shows that one person planned first and typed fluently while another iterated through several attempts.",
  },
  {
    q: "Is it accurate?",
    a: "NeuralID is a research prototype. Evaluation is ongoing, and published results will appear in the Research section once available. We avoid presenting placeholder numbers as findings.",
  },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-16 md:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Badge>Research prototype</Badge>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance md:text-6xl">
              See <span className="bg-gradient-to-r from-emerald-300 to-indigo-300 bg-clip-text text-transparent">how</span> people
              solve problems — not just the answer.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">
              {site.name} turns interaction traces — timing, revisions, pauses and error recovery — into a personal,
              explainable <strong className="font-medium text-white/85">cognitive signature</strong>.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/demo">
                Try the live demo
                <span aria-hidden>→</span>
              </ButtonLink>
              <ButtonLink href="/#how" variant="secondary">
                How it works
              </ButtonLink>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/50">
              <li>✓ Runs in the browser</li>
              <li>✓ No content stored</li>
              <li>✓ Explainable output</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-emerald-500/5 backdrop-blur">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-white/85">Signature snapshot</div>
              <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-white/50">Example</span>
            </div>
            <div className="mt-2 flex justify-center">
              <RadarChart labels={AXES.map((a) => a.label)} values={exampleSignature} />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <Stat label="Median gap" value="182ms" />
              <Stat label="Revision" value="0.16" />
              <Stat label="Pauses" value="5" />
            </div>
            <div className="mt-3 rounded-xl border border-white/10 bg-black/40 p-3 font-mono text-[11px] leading-relaxed text-white/60">
              strategy: <span className="text-emerald-300">&quot;Fast &amp; confident&quot;</span>
              <br />
              reasons: [FAST_TYPING, PLANS_FIRST]
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section id="tech" className="mx-auto max-w-6xl px-4 py-20">
        <SectionHeading eyebrow="Technology" title="Beyond outcome-only evaluation">
          Two people can submit the same correct answer through completely different strategies. Correctness hides
          that difference; {site.name} measures it.
        </SectionHeading>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Card title="Risk vs. caution" icon={icon("M13 2 3 14h9l-1 8 10-12h-9l1-8z")}>
            Fast attempts versus careful, iterative refinement — quantified through action timing and revision behavior.
          </Card>
          <Card title="Backtracking dynamics" icon={icon("M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11")}>
            Undo, delete and re-edit patterns summarize stability and self-correction tendencies.
          </Card>
          <Card title="Error recovery style" icon={icon("M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z")}>
            Repeated mistakes and correction bursts reveal how someone reacts under uncertainty.
          </Card>
        </div>

        <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {signals.map((s, i) => (
            <div key={s.name} className="bg-neutral-950 p-5">
              <div className="font-mono text-xs text-emerald-300/80">signal_{String(i + 1).padStart(2, "0")}</div>
              <div className="mt-1 font-medium">{s.name}</div>
              <div className="mt-1 text-sm text-white/55">{s.what}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="mx-auto max-w-6xl px-4 py-20">
        <SectionHeading eyebrow="Pipeline" title="From keystrokes to a signature in four steps" />
        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="font-mono text-sm text-emerald-300">{s.n}</div>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{s.desc}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 rounded-2xl border border-white/10 bg-black/40 p-5 font-mono text-xs leading-relaxed text-white/60 md:text-sm">
          <span className="text-white/40">{"// output"}</span>
          <br />
          {"{ "}signature: [speed, rhythm, revision, deliberation, errors, planning],{" "}
          <span className="hidden md:inline">reasons: [&quot;CORRECTION_BURSTS&quot;, &quot;LONG_PAUSES&quot;] </span>
          {"}"}
        </div>
      </section>

      {/* USE CASES */}
      <section id="use" className="mx-auto max-w-6xl px-4 py-20">
        <SectionHeading eyebrow="Use cases" title="A behavior analytics layer for learning and trust">
          Designed to sit alongside existing assessments and platforms rather than replace them.
        </SectionHeading>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Card title="Education & assessment" icon={icon("M22 10 12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5")}>
            Compare problem-solving strategies, not just final answers. Give feedback on <em>process</em> — planning,
            persistence, recovery.
          </Card>
          <Card title="Behavioral profiling" icon={icon("M3 3v18h18M7 15l4-4 3 3 5-6")}>
            Summarize users with a signature vector for clustering, similarity search and tracking growth over time.
          </Card>
          <Card title="Integrity signals" icon={icon("M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z")}>
            Highlight sudden shifts in interaction patterns — such as large pastes after no typing — for human review.
          </Card>
        </div>
      </section>

      {/* PRIVACY */}
      <section id="privacy" className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/[0.07] to-indigo-500/[0.05] p-8 md:grid-cols-2 md:p-12">
          <SectionHeading eyebrow="Privacy by design" title="We measure behavior, not what you write" />
          <ul className="space-y-4 text-sm leading-relaxed text-white/70">
            <li className="flex gap-3">
              <span className="mt-0.5 text-emerald-300">●</span>
              <span>Features use event timing and counts — the text itself is not needed to build a signature.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-0.5 text-emerald-300">●</span>
              <span>The demo computes everything locally in your browser. Nothing is uploaded.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-0.5 text-emerald-300">●</span>
              <span>Every score comes with human-readable reason codes, so results can be questioned and corrected.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* RESEARCH */}
      <section id="research" className="mx-auto max-w-6xl px-4 py-20">
        <SectionHeading eyebrow="Research" title="How we evaluate signatures">
          Results will be published here once experiments are complete. Until then, this is the protocol we follow.
        </SectionHeading>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            { k: "Consistency", d: "Is a user's signature similar to itself across sessions and tasks?", m: "within-user cosine similarity" },
            { k: "Separability", d: "Are different users' signatures distinguishable from each other?", m: "between-user distance" },
            { k: "Interpretability", d: "Do reason codes match what human reviewers observe in replays?", m: "reviewer agreement" },
          ].map((r) => (
            <div key={r.k} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{r.k}</h3>
                <span className="rounded-full bg-amber-400/10 px-2.5 py-0.5 text-[11px] text-amber-200">In progress</span>
              </div>
              <p className="mt-2 text-sm text-white/60">{r.d}</p>
              <div className="mt-4 font-mono text-xs text-white/40">metric: {r.m}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-4 py-20">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        <div className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10">
          {faqs.map((f) => (
            <details key={f.q} className="group p-5 [&_summary]:cursor-pointer">
              <summary className="flex items-center justify-between gap-4 font-medium">
                {f.q}
                <span className="text-white/40 transition group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-10 text-center md:p-16">
          <div aria-hidden className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/20 blur-3xl" />
          <h2 className="relative text-3xl font-semibold tracking-tight md:text-4xl">Generate your own signature</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-white/65">
            Solve a short task and watch your signature form in real time. Takes about two minutes.
          </p>
          <div className="relative mt-8 flex justify-center">
            <ButtonLink href="/demo">
              Launch the console <span aria-hidden>→</span>
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
