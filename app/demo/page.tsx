import type { Metadata } from "next";
import { Badge } from "../components/ui";
import DemoConsole from "./DemoConsole";

export const metadata: Metadata = {
  title: "Interactive demo",
  description:
    "Solve a short task and watch your NeuralID cognitive signature form in real time. Runs entirely in your browser.",
};

export default function DemoPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 pt-12">
      <Badge>Live · runs locally in your browser</Badge>
      <h1 className="mt-5 text-3xl font-semibold tracking-tight md:text-5xl">Signature console</h1>
      <p className="mt-4 max-w-2xl text-white/65">
        Pick a task and solve it naturally. As you type, delete, pause and submit, NeuralID extracts behavioral features and
        builds your signature live. Save a signature, try another task, and compare how consistent you are.
      </p>
      <DemoConsole />
    </section>
  );
}
