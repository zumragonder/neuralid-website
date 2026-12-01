# NeuralID — Behavioral Cognitive Fingerprinting

Marketing site and live demo for **NeuralID**, a research prototype that models *how* people solve problems (timing, revisions, pauses, error recovery) and turns it into an interpretable cognitive signature.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The demo is at http://localhost:3000/demo.

## Project structure

```
app/
  layout.tsx            Shared shell: metadata/SEO, header, footer, background
  page.tsx              Landing page
  globals.css           Tailwind + global styles
  demo/
    page.tsx            Demo page (server component, metadata)
    DemoConsole.tsx     Interactive console (client component)
    tasks.ts            Demo tasks and answer checkers
  components/
    SiteHeader.tsx      Sticky nav with mobile menu
    SiteFooter.tsx
    RadarChart.tsx      Dependency-free SVG radar chart
    ui.tsx              Badge, Card, Stat, SectionHeading, buttons
  lib/
    site.ts             Site name, description, URL, contact email, nav links
    signature.ts        Feature extraction → signature vector → reason codes
```

## How the demo works

Everything runs in the browser; nothing is sent to a server.

1. **Capture**: the textarea records `insert`, `delete`, `paste` and `submit` events with timestamps (via `InputEvent.inputType`, so it also works on mobile keyboards).
2. **Extract** (`lib/signature.ts`, `extractFeatures`): median/mean key interval, rhythm coefficient of variation, write–delete ratio, correction bursts, thinking pauses (> 2 s), planning latency and error rate.
3. **Normalize** (`toSignature`): six axes in [0, 1]: speed, rhythm, revision, deliberation, errors and planning.
4. **Explain** (`reasonCodes`, `strategyLabel`): human-readable codes such as `CORRECTION_BURSTS` or `PASTED_CONTENT`.
5. **Compare**: saved signatures are compared with cosine similarity.

Code answers are checked inside a Web Worker with a 2-second timeout, so an infinite loop can't freeze the page. **Export JSON** downloads the features, signature and timing trace (not the typed text).

Thresholds in `toSignature` and `reasonCodes` are first-pass heuristics. Tune them once you have real session data.

## Configuration

- Edit `app/lib/site.ts` to change the name, description or nav, or to add a contact email (the footer shows it automatically).
- Set `NEXT_PUBLIC_SITE_URL` in your hosting environment (e.g. Vercel) so Open Graph links resolve correctly.

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new); no extra configuration is needed.
