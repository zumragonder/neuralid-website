// Pure, dependency-free feature extraction for NeuralID signatures.
// Everything runs in the browser; no data leaves the device.

export type TraceEvent =
  | { t: number; type: "insert"; n: number }
  | { t: number; type: "delete"; n: number }
  | { t: number; type: "paste"; n: number }
  | { t: number; type: "submit"; ok: boolean };

export type Features = {
  durationMs: number;
  inserts: number; // characters typed
  deletes: number; // characters removed
  pastedChars: number;
  keyActions: number;
  submits: number;
  failedSubmits: number;
  firstActionMs: number | null; // planning latency
  meanIntervalMs: number | null;
  medianIntervalMs: number | null;
  rhythmCV: number | null; // coefficient of variation of intervals (lower = steadier)
  writeDeleteRatio: number; // deletes / inserts
  correctionBursts: number; // runs of >= 3 consecutive deletes
  backtrackingIndex: number; // share of deletions that happened inside bursts
  pauses: number; // gaps > PAUSE_MS
  longestPauseMs: number;
  errorRate: number; // failed / total submits
};

export const PAUSE_MS = 2000;
const BURST_MIN = 3;

export const AXES = [
  { key: "speed", label: "Speed" },
  { key: "rhythm", label: "Rhythm" },
  { key: "revision", label: "Revision" },
  { key: "deliberation", label: "Deliberation" },
  { key: "errors", label: "Errors" },
  { key: "planning", label: "Planning" },
] as const;

export type AxisKey = (typeof AXES)[number]["key"];
export type Signature = Record<AxisKey, number>; // each in [0, 1]

export type ReasonCode = { code: string; label: string; tone: "info" | "warn" };

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

function median(xs: number[]): number {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

export function extractFeatures(events: TraceEvent[], startedAt: number | null): Features {
  const keyEvents = events.filter((e) => e.type === "insert" || e.type === "delete");
  const submits = events.filter((e): e is Extract<TraceEvent, { type: "submit" }> => e.type === "submit");

  let inserts = 0;
  let deletes = 0;
  let pastedChars = 0;
  for (const e of events) {
    if (e.type === "insert") inserts += e.n;
    else if (e.type === "delete") deletes += e.n;
    else if (e.type === "paste") pastedChars += e.n;
  }

  const gaps: number[] = [];
  let pauses = 0;
  let longestPauseMs = 0;
  for (let i = 1; i < keyEvents.length; i++) {
    const g = keyEvents[i].t - keyEvents[i - 1].t;
    if (g > longestPauseMs) longestPauseMs = g;
    if (g > PAUSE_MS) pauses++;
    else gaps.push(g); // rhythm = typing flow only; thinking pauses are counted separately
  }

  let meanIntervalMs: number | null = null;
  let medianIntervalMs: number | null = null;
  let rhythmCV: number | null = null;
  if (gaps.length >= 2) {
    const mean = gaps.reduce((a, b) => a + b, 0) / gaps.length;
    const sd = Math.sqrt(gaps.reduce((a, g) => a + (g - mean) ** 2, 0) / gaps.length);
    meanIntervalMs = mean;
    medianIntervalMs = median(gaps);
    rhythmCV = mean > 0 ? sd / mean : null;
  }

  // Correction bursts: consecutive delete events.
  let correctionBursts = 0;
  let burstDeletes = 0;
  let run = 0;
  let runChars = 0;
  const flush = () => {
    if (run >= BURST_MIN) {
      correctionBursts++;
      burstDeletes += runChars;
    }
    run = 0;
    runChars = 0;
  };
  for (const e of keyEvents) {
    if (e.type === "delete") {
      run++;
      runChars += e.n;
    } else flush();
  }
  flush();

  const failedSubmits = submits.filter((s) => !s.ok).length;
  const firstKey = keyEvents[0]?.t ?? events.find((e) => e.type === "paste")?.t;
  const last = events.length ? events[events.length - 1].t : startedAt ?? 0;

  return {
    durationMs: startedAt != null ? Math.max(0, last - startedAt) : 0,
    inserts,
    deletes,
    pastedChars,
    keyActions: keyEvents.length,
    submits: submits.length,
    failedSubmits,
    firstActionMs: startedAt != null && firstKey != null ? firstKey - startedAt : null,
    meanIntervalMs,
    medianIntervalMs,
    rhythmCV,
    writeDeleteRatio: inserts ? deletes / inserts : 0,
    correctionBursts,
    backtrackingIndex: deletes ? burstDeletes / deletes : 0,
    pauses,
    longestPauseMs,
    errorRate: submits.length ? failedSubmits / submits.length : 0,
  };
}

/** Map raw features to a normalized 6-axis signature in [0, 1]. */
export function toSignature(f: Features): Signature {
  const median = f.medianIntervalMs ?? 400;
  return {
    // 80ms between keys → 1, 600ms → 0
    speed: clamp01(1 - (median - 80) / 520),
    // CV of 0.25 → 1 (very steady), 1.25 → 0 (very irregular)
    rhythm: clamp01(1 - ((f.rhythmCV ?? 0.75) - 0.25) / 1.0),
    // 0.5 deletes per typed char → 1
    revision: clamp01(f.writeDeleteRatio / 0.5),
    // pauses per 100 key actions; 12 → 1
    deliberation: clamp01(f.keyActions ? (f.pauses / f.keyActions) * 100 / 12 : 0),
    // failed submissions; 3 or more → 1 (a single wrong try shouldn't max out the axis)
    errors: clamp01(f.failedSubmits / 3),
    // time before first keystroke; 15s → 1
    planning: clamp01((f.firstActionMs ?? 0) / 15_000),
  };
}

export function signatureVector(s: Signature): number[] {
  return AXES.map((a) => Number(s[a.key].toFixed(3)));
}

export function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  return na && nb ? dot / Math.sqrt(na * nb) : 0;
}

export function reasonCodes(f: Features, s: Signature): ReasonCode[] {
  const out: ReasonCode[] = [];
  if (f.keyActions < 15) return out;
  if (s.speed > 0.7) out.push({ code: "FAST_TYPING", label: "Fast, fluent typing", tone: "info" });
  if (s.speed < 0.3) out.push({ code: "SLOW_TYPING", label: "Slow, measured typing", tone: "info" });
  if (s.rhythm < 0.35) out.push({ code: "IRREGULAR_RHYTHM", label: "Irregular rhythm", tone: "info" });
  if (s.revision > 0.6) out.push({ code: "HIGH_REVISION", label: "Frequent revisions", tone: "info" });
  if (f.correctionBursts >= 3) out.push({ code: "CORRECTION_BURSTS", label: "Correction bursts", tone: "info" });
  if (s.deliberation > 0.5) out.push({ code: "LONG_PAUSES", label: "Many thinking pauses", tone: "info" });
  if (s.planning > 0.5) out.push({ code: "PLANS_FIRST", label: "Plans before typing", tone: "info" });
  if (f.failedSubmits >= 2) out.push({ code: "TRIAL_AND_ERROR", label: "Trial-and-error submissions", tone: "info" });
  if (f.pastedChars > 0 && f.pastedChars >= f.inserts * 0.3)
    out.push({ code: "PASTED_CONTENT", label: "Large pasted content", tone: "warn" });
  return out;
}

/** A short, human-readable strategy label from the two most telling axes. */
export function strategyLabel(f: Features, s: Signature): string {
  if (f.keyActions < 15) return "Collecting data…";
  const fast = s.speed >= 0.5;
  const revises = s.revision >= 0.4 || s.errors >= 0.5;
  if (fast && revises) return "Fast & exploratory";
  if (fast && !revises) return "Fast & confident";
  if (!fast && revises) return "Careful & iterative";
  return "Deliberate & precise";
}
