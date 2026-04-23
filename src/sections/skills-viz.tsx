"use client";

import { Reveal } from "@/components/reveal";
import { motion } from "framer-motion";

const skills = [
  { group: "Data & Analytics", items: [{ name: "SQL", v: 90 }, { name: "Power BI", v: 85 }, { name: "Tableau", v: 75 }] },
  { group: "Process & Operations", items: [{ name: "BPMN", v: 80 }, { name: "Optimization", v: 78 }, { name: "KPI Systems", v: 88 }] },
  { group: "Tools", items: [{ name: "SAP", v: 70 }, { name: "Excel", v: 92 }, { name: "Python", v: 76 }] }
];

export function SkillsViz() {
  return (
    <section id="skills" className="mt-16 scroll-mt-24" aria-label="Skills visualization">
      <Reveal>
        <h2 className="text-2xl font-semibold tracking-tight">Skills visualization</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/65">
          Not a list — a dynamic proficiency map that reads like a systems toolkit.
        </p>
      </Reveal>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {skills.map((g, gi) => (
          <Reveal key={g.group} delay={0.04 * gi}>
            <div className="rounded-3xl border border-line/70 bg-white/60 p-6 shadow-glass backdrop-blur-xl">
              <div className="text-sm font-semibold text-ink">{g.group}</div>
              <div className="mt-4 space-y-4">
                {g.items.map((s) => (
                  <div key={s.name}>
                    <div className="flex items-center justify-between text-sm">
                      <div className="font-medium text-ink/80">{s.name}</div>
                      <div className="text-xs text-ink/55">{s.v}%</div>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-blue-600/10">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-blue-600/80 to-blue-500/20"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.v}%` }}
                        viewport={{ once: true, margin: "-20% 0px -20% 0px" }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

