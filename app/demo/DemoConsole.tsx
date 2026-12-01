"use client";

import { useEffect, useMemo, useRef, useState, type ChangeEvent, type KeyboardEvent } from "react";
import RadarChart from "../components/RadarChart";
import { buttonStyles, Stat } from "../components/ui";
import {
  AXES,
  cosineSimilarity,
  extractFeatures,
  reasonCodes,
  signatureVector,
  strategyLabel,
  toSignature,
  type TraceEvent,
} from "../lib/signature";
import { tasks, type CheckResult } from "./tasks";

type Saved = { id: number; task: string; label: string; vector: number[]; at: string };

const MIN_ACTIONS = 15;

const fmtMs = (ms: number | null) =>
  ms == null ? "—" : ms >= 10_000 ? `${(ms / 1000).toFixed(0)}s` : ms >= 1000 ? `${(ms / 1000).toFixed(1)}s` : `${Math.round(ms)}ms`;

export default function DemoConsole() {
  const [taskId, setTaskId] = useState(tasks[0].id);
  const task = tasks.find((t) => t.id === taskId)!;

  const [value, setValue] = useState(task.starter);
  const [events, setEvents] = useState<TraceEvent[]>([]);
  // The clock starts when the task is shown, so "planning latency" can be measured.
  const [startedAt, setStartedAt] = useState<number | null>(() => (typeof performance === "undefined" ? null : performance.now()));
  const [now, setNow] = useState(0);
  const [result, setResult] = useState<CheckResult | null>(null);
  const [checking, setChecking] = useState(false);
  const [saved, setSaved] = useState<Saved[]>([]);
  const [compareId, setCompareId] = useState<number | null>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);

  // Tick for the live duration display.
  useEffect(() => {
    if (!events.length) return;
    const id = setInterval(() => setNow(performance.now()), 500);
    return () => clearInterval(id);
  }, [events.length]);

  const features = useMemo(() => extractFeatures(events, startedAt), [events, startedAt]);
  const signature = useMemo(() => toSignature(features), [features]);
  const vector = useMemo(() => signatureVector(signature), [signature]);
  const reasons = useMemo(() => reasonCodes(features, signature), [features, signature]);
  const label = strategyLabel(features, signature);
  const ready = features.keyActions >= MIN_ACTIONS;
  const compare = saved.find((s) => s.id === compareId) ?? null;
  const similarity = compare && ready ? cosineSimilarity(vector, compare.vector) : null;
  const elapsed = startedAt != null && events.length ? Math.max(now, events[events.length - 1].t) - startedAt : 0;

  const push = (...e: TraceEvent[]) => setEvents((prev) => [...prev, ...e]);

  function onChange(e: ChangeEvent<HTMLTextAreaElement>) {
    const next = e.target.value;
    const diff = next.length - value.length;
    const ne = e.nativeEvent as InputEvent;
    const type = ne.inputType ?? "";
    const t = performance.now();

    if (type.startsWith("insertFromPaste") || type.startsWith("insertFromDrop")) {
      push({ t, type: "paste", n: Math.max(diff, 1) });
    } else if (type.startsWith("delete")) {
      push({ t, type: "delete", n: Math.max(-diff, 1) });
    } else if (type.startsWith("insert")) {
      const typed = ne.data?.length ?? (type === "insertLineBreak" ? 1 : Math.max(diff, 1));
      const removed = typed - diff; // characters replaced by a selection
      if (removed > 0) push({ t, type: "delete", n: removed }, { t, type: "insert", n: typed });
      else push({ t, type: "insert", n: typed });
    } else if (diff !== 0) {
      // undo/redo, autocorrect, etc.
      push(diff > 0 ? { t, type: "insert", n: diff } : { t, type: "delete", n: -diff });
    }
    setValue(next);
    if (result && !result.ok) setResult(null);
  }

  // Let Tab indent in the code task instead of leaving the field.
  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (!task.mono || e.key !== "Tab" || e.shiftKey) return;
    e.preventDefault();
    const el = e.currentTarget;
    const { selectionStart: s, selectionEnd: end } = el;
    const next = value.slice(0, s) + "  " + value.slice(end);
    const t = performance.now();
    if (end > s) push({ t, type: "delete", n: end - s });
    push({ t, type: "insert", n: 2 });
    setValue(next);
    requestAnimationFrame(() => el.setSelectionRange(s + 2, s + 2));
  }

  async function submit() {
    setChecking(true);
    const r = await task.check(value);
    push({ t: performance.now(), type: "submit", ok: r.ok });
    setResult(r);
    setChecking(false);
  }

  function reset(nextTaskId = taskId) {
    const next = tasks.find((t) => t.id === nextTaskId)!;
    setTaskId(nextTaskId);
    setValue(next.starter);
    setEvents([]);
    setResult(null);
    setNow(0);
    setStartedAt(performance.now());
    requestAnimationFrame(() => textRef.current?.focus());
  }

  function save() {
    const id = Date.now();
    setSaved((prev) => [
      { id, task: task.title, label, vector, at: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
      ...prev,
    ]);
    setCompareId(id);
  }

  function exportJson() {
    const data = {
      generatedAt: new Date().toISOString(),
      task: task.id,
      solved: result?.ok ?? false,
      signature: Object.fromEntries(AXES.map((a, i) => [a.key, vector[i]])),
      strategy: label,
      reasonCodes: reasons.map((r) => r.code),
      features,
      // Timing trace only — the text you typed is not included.
      events: events.map((e) => ({ ...e, t: Math.round(e.t - (startedAt ?? 0)) })),
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `neuralid-signature-${task.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const recent = events.filter((e) => e.type !== "submit").slice(-80);

  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
      {/* LEFT — task */}
      <div className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
        <div role="tablist" aria-label="Choose a task" className="flex flex-wrap gap-2">
          {tasks.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={t.id === taskId}
              onClick={() => t.id !== taskId && reset(t.id)}
              className={`rounded-xl border px-3 py-2 text-sm transition ${
                t.id === taskId
                  ? "border-emerald-400/40 bg-emerald-400/10 text-white"
                  : "border-white/10 text-white/60 hover:border-white/25 hover:text-white"
              }`}
            >
              {t.title}
              <span className="ml-2 text-[11px] text-white/40">{t.kind}</span>
            </button>
          ))}
        </div>

        <p className="mt-5 whitespace-pre-line text-sm leading-relaxed text-white/80">{task.prompt}</p>

        <label htmlFor="answer" className="sr-only">
          Your answer
        </label>
        <textarea
          id="answer"
          ref={textRef}
          value={value}
          onChange={onChange}
          onKeyDown={onKeyDown}
          spellCheck={!task.mono}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          placeholder="Start typing here…"
          className={`mt-4 min-h-[240px] flex-1 resize-y rounded-2xl border border-white/10 bg-black/50 p-4 text-sm leading-relaxed text-white placeholder:text-white/30 focus:border-emerald-400/40 focus:outline-none focus:ring-2 focus:ring-emerald-400/20 ${
            task.mono ? "font-mono" : ""
          }`}
        />

        <div aria-live="polite" className="min-h-[1.5rem]">
          {result && (
            <p className={`mt-3 text-sm ${result.ok ? "text-emerald-300" : "text-amber-200"}`}>
              {result.ok ? "✓ " : "✗ "}
              {result.message}
            </p>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={submit} disabled={checking || !value.trim()} className={buttonStyles.primary}>
            {checking ? "Checking…" : "Submit answer"}
          </button>
          <button onClick={() => reset()} className={buttonStyles.secondary}>
            Reset
          </button>
        </div>

        {/* trace strip */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-white/40">
            <span>Live trace</span>
            <span className="flex gap-3 normal-case tracking-normal">
              <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-sm bg-emerald-400" />type</span>
              <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-sm bg-rose-400" />delete</span>
              <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-sm bg-indigo-400" />paste</span>
            </span>
          </div>
          <div className="mt-2 flex h-10 items-end gap-[2px] overflow-hidden rounded-lg border border-white/10 bg-black/40 p-1.5" aria-hidden>
            {recent.length === 0 && <span className="self-center px-1 text-xs text-white/30">Waiting for input…</span>}
            {recent.map((e, i) => {
              const prev = recent[i - 1];
              const gap = prev ? e.t - prev.t : 300;
              const h = Math.min(100, 20 + (gap / 1500) * 80);
              const color = e.type === "insert" ? "bg-emerald-400/80" : e.type === "delete" ? "bg-rose-400/80" : "bg-indigo-400/80";
              return <span key={i} className={`w-[5px] shrink-0 rounded-sm ${color}`} style={{ height: `${h}%` }} />;
            })}
          </div>
          <p className="mt-1.5 text-[11px] text-white/35">Taller bars = longer gap before that action.</p>
        </div>
      </div>

      {/* RIGHT — signature */}
      <div className="flex flex-col gap-4">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-white/40">Strategy</div>
              <div className="mt-1 text-xl font-semibold">{label}</div>
            </div>
            <div className="text-right">
              <div className="text-[11px] uppercase tracking-wider text-white/40">Elapsed</div>
              <div className="mt-1 font-mono text-xl">{fmtMs(elapsed || null)}</div>
            </div>
          </div>

          <div className="relative mt-2 flex justify-center">
            <RadarChart labels={AXES.map((a) => a.label)} values={ready ? vector : AXES.map(() => 0)} compare={compare?.vector} />
            {!ready && (
              <div className="absolute inset-0 grid place-items-center">
                <div className="rounded-xl border border-white/10 bg-black/70 px-4 py-3 text-center text-sm text-white/70 backdrop-blur">
                  Keep typing…
                  <div className="mt-2 h-1.5 w-32 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-emerald-400 transition-all"
                      style={{ width: `${(features.keyActions / MIN_ACTIONS) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {similarity != null && compare && (
            <div className="mb-3 flex items-center justify-between rounded-xl border border-indigo-400/20 bg-indigo-400/10 px-3 py-2 text-sm">
              <span className="text-white/70">
                vs. saved <span className="text-indigo-200">{compare.task}</span> ({compare.at})
              </span>
              <span className="font-mono font-semibold text-indigo-200">{(similarity * 100).toFixed(1)}% similar</span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Stat label="Median gap" value={fmtMs(features.medianIntervalMs)} />
            <Stat label="Rhythm CV" value={features.rhythmCV == null ? "—" : features.rhythmCV.toFixed(2)} />
            <Stat label="Write/del" value={features.writeDeleteRatio.toFixed(2)} />
            <Stat label="Bursts" value={String(features.correctionBursts)} />
            <Stat label="Pauses" value={String(features.pauses)} />
            <Stat label="First key" value={fmtMs(features.firstActionMs)} />
            <Stat
              label="Submits"
              value={String(features.submits)}
              hint={features.failedSubmits ? `${features.failedSubmits} wrong` : undefined}
            />
            <Stat label="Pasted" value={String(features.pastedChars)} />
          </div>

          <div className="mt-4">
            <div className="text-[11px] uppercase tracking-wider text-white/40">Reason codes</div>
            <div className="mt-2 flex min-h-[28px] flex-wrap gap-1.5">
              {reasons.length === 0 && <span className="text-xs text-white/35">None yet</span>}
              {reasons.map((r) => (
                <span
                  key={r.code}
                  title={r.code}
                  className={`rounded-full border px-2.5 py-1 text-xs ${
                    r.tone === "warn" ? "border-amber-400/30 bg-amber-400/10 text-amber-200" : "border-white/10 bg-white/5 text-white/75"
                  }`}
                >
                  {r.label}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-black/50 p-3 font-mono text-[11px] text-white/60">
            signature = [{vector.map((v) => v.toFixed(2)).join(", ")}]
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={save} disabled={!ready} className={buttonStyles.primary}>
              Save signature
            </button>
            <button onClick={exportJson} disabled={!events.length} className={buttonStyles.secondary}>
              Export JSON
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
          <div className="text-sm font-semibold">Saved signatures</div>
          {saved.length === 0 ? (
            <p className="mt-2 text-sm text-white/45">
              Save a signature, then reset or switch tasks. NeuralID will show how similar your next attempt is — the core
              idea behind behavioral consistency.
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {saved.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => setCompareId(s.id === compareId ? null : s.id)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-sm transition ${
                      s.id === compareId ? "border-indigo-400/40 bg-indigo-400/10" : "border-white/10 hover:border-white/25"
                    }`}
                  >
                    <span>
                      {s.task} <span className="text-white/40">· {s.label}</span>
                    </span>
                    <span className="font-mono text-xs text-white/40">{s.at}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
