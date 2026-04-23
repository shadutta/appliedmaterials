"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/cn";

type HelpCard = {
  title: string;
  subtitle: string;
  problem: string;
  approach: string[];
  outcome: string[];
};

const cards: HelpCard[] = [
  {
    title: "Project tracking & scheduling optimization",
    subtitle: "Keep programs on-rail with visibility + early risk signals",
    problem:
      "In complex engineering environments, teams lose time to unclear ownership, shifting dependencies, and late discovery of schedule risk.",
    approach: [
      "Define a lightweight delivery system (milestones, dependencies, owners)",
      "Automate status rollups and exception reporting",
      "Create a cadence for stakeholder updates and risk reviews"
    ],
    outcome: [
      "Clear accountability and predictable execution cadence",
      "Faster decision-making on blockers and resource conflicts",
      "Stakeholders see risk early (not after the slip)"
    ]
  },
  {
    title: "Process improvement & KPI tracking",
    subtitle: "Find bottlenecks, validate data, drive measurable gains",
    problem:
      "Processes drift over time. Without consistent KPIs and validation, teams can’t see where variability and waste are accumulating.",
    approach: [
      "Map the workflow (BPMN-style) and identify failure points",
      "Instrument KPIs and leading indicators",
      "Run experiments and lock in improvements with control plans"
    ],
    outcome: [
      "Reduced inefficiencies and fewer rework loops",
      "KPI dashboards aligned to operational outcomes",
      "Sustainable improvement instead of one-off fixes"
    ]
  },
  {
    title: "Data-driven decision making",
    subtitle: "Turn dashboards into actions, not screenshots",
    problem:
      "Dashboards often show numbers without explaining what to do next. Leaders need insight → recommendation → measurable impact.",
    approach: [
      "Define decision questions first (what would we change?)",
      "Build interactive views with filters and drilldowns",
      "Attach an 'insight + next action' narrative to each KPI"
    ],
    outcome: [
      "Decisions grounded in leading signals, not lagging reports",
      "Faster iteration loops between teams and leadership",
      "Measurable improvement tied to specific actions"
    ]
  },
  {
    title: "Cross-functional coordination",
    subtitle: "Bridge business + tech with crisp communication",
    problem:
      "Misalignment between engineering, ops, and business stakeholders creates churn, duplicated work, and unclear priorities.",
    approach: [
      "Translate objectives into executable requirements and metrics",
      "Create shared artifacts (specs, trackers, dashboards)",
      "Run a tight feedback loop with stakeholders"
    ],
    outcome: [
      "Reduced ambiguity, fewer handoff failures",
      "Aligned stakeholders around outcomes and constraints",
      "Higher trust via consistent updates and delivery"
    ]
  }
];

export function HowIHelp() {
  const [open, setOpen] = React.useState<number | null>(0);

  return (
    <section id="help" className="mt-16 scroll-mt-24" aria-label="How I help">
      <Reveal>
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              How I can help Applied Materials
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/65">
              Think of this as a consulting slide deck — each card expands into a
              repeatable playbook: problem → approach → outcome.
            </p>
          </div>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {cards.map((c, idx) => {
          const active = open === idx;
          return (
            <Reveal key={c.title} delay={0.02 * idx}>
              <button
                onClick={() => setOpen((v) => (v === idx ? null : idx))}
                className={cn(
                  "group w-full rounded-3xl border border-line/70 bg-white/60 p-5 text-left shadow-glass backdrop-blur-xl transition",
                  "hover:bg-white/70"
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-base font-semibold text-ink">
                      {c.title}
                    </div>
                    <div className="mt-1 text-sm text-ink/65">{c.subtitle}</div>
                  </div>
                  <motion.div
                    animate={{ rotate: active ? 45 : 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="mt-1 grid h-9 w-9 place-items-center rounded-2xl border border-line/80 bg-white/70 text-ink/70"
                    aria-hidden
                  >
                    +
                  </motion.div>
                </div>

                <AnimatePresence initial={false}>
                  {active ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 grid gap-3">
                        <Block title="Problem">{c.problem}</Block>
                        <Block title="Approach">
                          <ul className="list-disc pl-5 text-sm leading-relaxed text-ink/70">
                            {c.approach.map((a) => (
                              <li key={a}>{a}</li>
                            ))}
                          </ul>
                        </Block>
                        <Block title="Outcome">
                          <ul className="list-disc pl-5 text-sm leading-relaxed text-ink/70">
                            {c.outcome.map((o) => (
                              <li key={o}>{o}</li>
                            ))}
                          </ul>
                        </Block>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </button>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Block({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-line/70 bg-white/50 p-4">
      <div className="text-xs font-semibold uppercase tracking-wide text-ink/55">
        {title}
      </div>
      <div className="mt-2 text-sm text-ink/70">{children}</div>
    </div>
  );
}

