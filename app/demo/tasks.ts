export type CheckResult = { ok: boolean; message: string };

export type Task = {
  id: string;
  title: string;
  kind: string;
  prompt: string;
  starter: string;
  mono?: boolean;
  check: (answer: string) => Promise<CheckResult>;
};

const normalizeWords = (s: string) =>
  s
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter(Boolean);

// Runs the user's code in a Web Worker with a timeout so an infinite loop can't freeze the page.
function workerMain() {
  self.onmessage = (e: MessageEvent<string>) => {
    try {
      const fn = new Function(`${e.data}\n;return typeof isPalindrome === "function" ? isPalindrome : null;`)();
      if (!fn) {
        self.postMessage({ ok: false, message: "Define a function named isPalindrome(s)." });
        return;
      }
      const tests: [string, boolean][] = [
        ["racecar", true],
        ["hello", false],
        ["A man, a plan, a canal: Panama", true],
        ["", true],
        ["No lemon, no melon", true],
        ["ab", false],
      ];
      for (const [input, expected] of tests) {
        const got = fn(input);
        if (got !== expected) {
          self.postMessage({
            ok: false,
            message: `isPalindrome(${JSON.stringify(input)}) returned ${JSON.stringify(got)} — expected ${expected}.`,
          });
          return;
        }
      }
      self.postMessage({ ok: true, message: `All ${tests.length} tests passed.` });
    } catch (err) {
      self.postMessage({ ok: false, message: String(err) });
    }
  };
}

function runCode(code: string): Promise<CheckResult> {
  return new Promise((resolve) => {
    const blob = new Blob([`(${workerMain.toString()})()`], { type: "text/javascript" });
    const url = URL.createObjectURL(blob);
    const worker = new Worker(url);
    const done = (r: CheckResult) => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(r);
    };
    const timer = setTimeout(() => done({ ok: false, message: "Timed out after 2s — is there an infinite loop?" }), 2000);
    worker.onmessage = (e: MessageEvent<CheckResult>) => done(e.data);
    worker.onerror = (e) => done({ ok: false, message: e.message || "Script error." });
    worker.postMessage(code);
  });
}

export const tasks: Task[] = [
  {
    id: "unscramble",
    title: "Word puzzle",
    kind: "Logic",
    prompt: "Unscramble each group of letters into a common English word. Separate your answers with commas.\n\nNIRBA · TADA · ROMEMY · NALPET",
    starter: "",
    async check(answer) {
      const expected = ["brain", "data", "memory", "planet"];
      const words = normalizeWords(answer);
      const correct = expected.filter((w) => words.includes(w)).length;
      if (correct === expected.length) return { ok: true, message: "All four words correct." };
      const scrambled = ["nirba", "tada", "romemy", "nalpet"];
      if (scrambled.some((s) => words.includes(s)))
        return {
          ok: false,
          message: "Rearrange the letters into real words rather than copying them. Tip: TADA → D _ _ A.",
        };
      return { ok: false, message: `${correct} of ${expected.length} correct — keep going.` };
    },
  },
  {
    id: "code",
    title: "Code challenge",
    kind: "Programming",
    prompt:
      "Write a JavaScript function isPalindrome(s) that returns true if s reads the same forwards and backwards, ignoring case, spaces and punctuation.",
    starter: "function isPalindrome(s) {\n  \n}\n",
    mono: true,
    check: runCode,
  },
  {
    id: "explain",
    title: "Short explanation",
    kind: "Reasoning",
    prompt:
      "In your own words (at least 30 words): how would you find the one duplicated number in a list of 1,000 numbers, as efficiently as possible?",
    starter: "",
    async check(answer) {
      const n = answer.trim().split(/\s+/).filter(Boolean).length;
      return n >= 30
        ? { ok: true, message: `Accepted — ${n} words.` }
        : { ok: false, message: `${n} words so far — aim for at least 30.` };
    },
  },
];
