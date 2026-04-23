"use client";

import { Reveal } from "@/components/reveal";

const steps = [
  {
    title: "Understand business drivers",
    body: "Clarify what matters (yield, cycle time, cost, uptime), what decisions will change, and the constraints."
  },
  {
    title: "Analyze data",
    body: "Validate inputs, define metrics, and isolate the levers that explain variance and risk."
  },
  {
    title: "Recommend solutions",
    body: "Translate insights into a playbook: owners, milestones, KPIs, and the next best action."
  },
  {
    title: "Measure impact",
    body: "Baseline vs after, control plans, and stakeholder reporting so improvements stick."
  }
];

export function HowIThink() {
  return (
    <section id="thinking" className="mt-16 scroll-mt-24" aria-label="How I think">
      <Reveal>
        <h2 className="text-2xl font-semibold tracking-tight">How I think</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/65">
          A repeatable method for bridging business + technology in execution-heavy environments.
        </p>
      </Reveal>

      <div className="mt-6 rounded-3xl border border-line/70 bg-white/60 p-6 shadow-glass backdrop-blur-xl">
        <div className="grid gap-4 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.title} className="rounded-3xl border border-line/70 bg-white/55 p-5">
              <div className="text-sm font-semibold text-ink">{s.title}</div>
              <div className="mt-2 text-sm leading-relaxed text-ink/70">{s.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

