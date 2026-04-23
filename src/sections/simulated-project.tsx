"use client";

import * as React from "react";
import { Reveal } from "@/components/reveal";
import { KpiCounter } from "@/components/kpi-counter";
import {
  AreaChart,
  Area,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell
} from "recharts";

type Risk = { id: string; title: string; severity: "Low" | "Medium" | "High"; owner: string };

const colors = ["rgba(37,99,235,1)", "rgba(37,99,235,.55)", "rgba(37,99,235,.25)"];

export function SimulatedProject() {
  const [phase, setPhase] = React.useState<"Plan" | "Execute" | "Stabilize">("Execute");
  const [risks, setRisks] = React.useState<Risk[]>([
    { id: "R-12", title: "Data latency from upstream system", severity: "Medium", owner: "Data Eng" },
    { id: "R-18", title: "Metric definition misalignment", severity: "High", owner: "Ops Lead" },
    { id: "R-21", title: "Resource contention across workstreams", severity: "Medium", owner: "PMO" }
  ]);
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
  }, []);

  const phaseData = React.useMemo(() => {
    if (phase === "Plan") return costData.slice(0, 4);
    if (phase === "Execute") return costData.slice(0, 8);
    return costData;
  }, [phase]);

  const budgetUsed = Math.round((phaseData[phaseData.length - 1]?.actual ?? 0) / 10);

  return (
    <section id="am-project" className="mt-16 scroll-mt-24" aria-label="Applied Materials demo">
      <Reveal>
        <div className="rounded-3xl border border-blue-600/25 bg-white/60 p-6 shadow-glass backdrop-blur-xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-ink/55">
                Simulated Applied Materials project
              </div>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                Semiconductor Manufacturing Process Optimization Dashboard
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink/65">
                A mock project environment showing how I’d run visibility, cost, resources, and risk in a high-precision manufacturing context.
                Everything below is interactive like a real internal tool.
              </p>
            </div>

            <div className="inline-flex rounded-2xl border border-line/70 bg-white/60 p-1 shadow-glass backdrop-blur-xl">
              {(["Plan", "Execute", "Stabilize"] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setPhase(p)}
                  className={
                    "rounded-xl px-3 py-2 text-sm " +
                    (phase === p ? "bg-blue-600 text-white" : "text-ink/70 hover:bg-blue-600/10")
                  }
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-4">
            <KpiCounter value={budgetUsed} suffix="%" label="Budget used" />
            <KpiCounter value={9} label="Weeks" />
            <KpiCounter value={3} label="Active risks" />
            <KpiCounter value={6} label="Resources" />
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
            <div className="rounded-3xl border border-line/70 bg-white/55 p-5">
              <div className="text-sm font-semibold text-ink">Cost tracking</div>
              <div className="mt-1 text-xs text-ink/55">Planned vs actual (simulated)</div>
              <div className="mt-4 h-64">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={phaseData}>
                      <CartesianGrid stroke="rgba(30,64,175,.12)" strokeDasharray="4 4" />
                      <XAxis dataKey="week" tick={{ fill: "rgba(4,20,44,.6)", fontSize: 12 }} />
                      <YAxis tick={{ fill: "rgba(4,20,44,.6)", fontSize: 12 }} />
                      <Tooltip
                        contentStyle={{
                          background: "rgba(255,255,255,.85)",
                          border: "1px solid rgba(220,231,250,.9)",
                          borderRadius: 14
                        }}
                      />
                      <Area type="monotone" dataKey="planned" stroke="rgba(37,99,235,.6)" fill="rgba(37,99,235,.15)" />
                      <Area type="monotone" dataKey="actual" stroke="rgba(37,99,235,1)" fill="rgba(37,99,235,.28)" />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full w-full rounded-2xl border border-line/70 bg-white/60" />
                )}
              </div>
            </div>

            <div className="rounded-3xl border border-line/70 bg-white/55 p-5">
              <div className="text-sm font-semibold text-ink">Resource allocation</div>
              <div className="mt-1 text-xs text-ink/55">Interactive distribution</div>
              <div className="mt-4 h-64">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={resData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                        {resData.map((_, i) => (
                          <Cell key={i} fill={colors[i % colors.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          background: "rgba(255,255,255,.85)",
                          border: "1px solid rgba(220,231,250,.9)",
                          borderRadius: 14
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full w-full rounded-2xl border border-line/70 bg-white/60" />
                )}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-ink/60">
                {resData.map((r, i) => (
                  <div key={r.name} className="rounded-xl border border-line/70 bg-white/60 px-3 py-2">
                    <div className="font-semibold text-ink/70">{r.name}</div>
                    <div>{r.value}%</div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-blue-600/10">
                      <div className="h-full rounded-full" style={{ width: `${r.value}%`, background: colors[i % colors.length] }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <RiskTracker risks={risks} setRisks={setRisks} />
            <Timeline />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function RiskTracker({
  risks,
  setRisks
}: {
  risks: Risk[];
  setRisks: React.Dispatch<React.SetStateAction<Risk[]>>;
}) {
  return (
    <div className="rounded-3xl border border-line/70 bg-white/55 p-5">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-ink">Risk tracker</div>
        <button
          onClick={() =>
            setRisks((r) => [
              { id: `R-${Math.floor(10 + Math.random() * 90)}`, title: "New risk: supplier lead time", severity: "Low", owner: "Supply" },
              ...r
            ])
          }
          className="rounded-xl border border-line/80 bg-white/70 px-3 py-2 text-xs font-semibold text-ink/70 hover:bg-white"
        >
          + Add risk
        </button>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-line/70 bg-white/60">
        <div className="grid grid-cols-[auto_1fr_auto_auto] gap-2 border-b border-line/70 bg-white/70 px-4 py-3 text-xs font-semibold text-ink/60">
          <div>ID</div>
          <div>Risk</div>
          <div>Severity</div>
          <div />
        </div>
        {risks.map((r) => (
          <div key={r.id} className="grid grid-cols-[auto_1fr_auto_auto] items-start gap-2 border-b border-line/60 px-4 py-3 text-sm last:border-b-0 hover:bg-blue-600/5">
            <div className="text-ink/60">{r.id}</div>
            <div>
              <div className="font-medium text-ink/80">{r.title}</div>
              <div className="mt-1 text-xs text-ink/55">Owner: {r.owner}</div>
            </div>
            <SeverityPill severity={r.severity} />
            <button
              onClick={() => setRisks((all) => all.filter((x) => x.id !== r.id))}
              className="rounded-xl border border-line/80 bg-white/70 px-2 py-1 text-xs text-ink/60 hover:bg-white"
              aria-label={`Remove ${r.id}`}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function SeverityPill({ severity }: { severity: Risk["severity"] }) {
  const cls =
    severity === "High"
      ? "border-red-500/30 bg-red-500/10 text-red-700"
      : severity === "Medium"
        ? "border-amber-500/30 bg-amber-500/10 text-amber-800"
        : "border-emerald-500/30 bg-emerald-500/10 text-emerald-800";
  return <div className={`rounded-full border px-2 py-1 text-xs ${cls}`}>{severity}</div>;
}

function Timeline() {
  return (
    <div className="rounded-3xl border border-line/70 bg-white/55 p-5">
      <div className="text-sm font-semibold text-ink">Project timeline</div>
      <div className="mt-1 text-xs text-ink/55">Milestones (simulated)</div>
      <div className="mt-4 space-y-3">
        {milestones.map((m) => (
          <div key={m.title} className="rounded-2xl border border-line/70 bg-white/60 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-semibold text-ink/80">{m.title}</div>
              <div className="text-xs text-ink/55">{m.when}</div>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-blue-600/10">
              <div className="h-full rounded-full bg-blue-600/70" style={{ width: `${m.progress}%` }} />
            </div>
            <div className="mt-1 text-xs text-ink/55">{m.progress}% complete</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const costData = [
  { week: "W1", planned: 12, actual: 10 },
  { week: "W2", planned: 24, actual: 22 },
  { week: "W3", planned: 36, actual: 34 },
  { week: "W4", planned: 48, actual: 52 },
  { week: "W5", planned: 60, actual: 66 },
  { week: "W6", planned: 72, actual: 78 },
  { week: "W7", planned: 84, actual: 86 },
  { week: "W8", planned: 96, actual: 98 },
  { week: "W9", planned: 110, actual: 108 }
];

const resData = [
  { name: "Ops", value: 35 },
  { name: "Eng", value: 45 },
  { name: "Data", value: 20 }
];

const milestones = [
  { title: "Baseline KPIs + definitions", when: "Week 1", progress: 100 },
  { title: "Data pipeline + validation gates", when: "Week 3", progress: 75 },
  { title: "Dashboard + stakeholder cadence", when: "Week 5", progress: 55 },
  { title: "Optimization experiments", when: "Week 7", progress: 30 }
];

