"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/reveal";
import { KpiCounter } from "@/components/kpi-counter";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar
} from "recharts";

type ViewMode = "business" | "technical";

export function CaseStudies() {
  const [mode, setMode] = React.useState<ViewMode>("business");
  const [open, setOpen] = React.useState<1 | 2 | 3>(1);

  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="case-studies"
      className="mt-16 scroll-mt-24"
      aria-label="Case studies"
    >
      <Reveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Interactive case studies
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/65">
              Click to expand. Toggle the lens. Everything is built to feel like a
              live product demo — not a resume.
            </p>
          </div>

          <div className="inline-flex rounded-2xl border border-line/70 bg-white/60 p-1 shadow-glass backdrop-blur-xl">
            <button
              onClick={() => setMode("business")}
              className={
                "rounded-xl px-3 py-2 text-sm " +
                (mode === "business"
                  ? "bg-blue-600 text-white"
                  : "text-ink/70 hover:bg-blue-600/10")
              }
            >
              Business view
            </button>
            <button
              onClick={() => setMode("technical")}
              className={
                "rounded-xl px-3 py-2 text-sm " +
                (mode === "technical"
                  ? "bg-blue-600 text-white"
                  : "text-ink/70 hover:bg-blue-600/10")
              }
            >
              Technical view
            </button>
          </div>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <CaseTab
          title="Case 1 — Process Optimization (Strayos)"
          subtitle="Interactive workflow + measurable efficiency gains"
          active={open === 1}
          onClick={() => setOpen(1)}
        />
        <CaseTab
          title="Case 2 — Data Analytics & Reporting"
          subtitle="Power BI-style dashboard + filterable insights"
          active={open === 2}
          onClick={() => setOpen(2)}
        />
        <CaseTab
          title="Case 3 — Project Coordination & Execution"
          subtitle="Timeline + tracker that feels like a real PM tool"
          active={open === 3}
          onClick={() => setOpen(3)}
        />
      </div>

      <div className="mt-4">
        {mounted ? (
          <AnimatePresence mode="wait">
          {open === 1 ? (
            <motion.div
              key="c1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <Case1 mode={mode} />
            </motion.div>
          ) : null}
          {open === 2 ? (
            <motion.div
              key="c2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <Case2 mode={mode} />
            </motion.div>
          ) : null}
          {open === 3 ? (
            <motion.div
              key="c3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <Case3 mode={mode} />
            </motion.div>
          ) : null}
          </AnimatePresence>
        ) : (
          <div className="rounded-3xl border border-line/70 bg-white/60 p-6 shadow-glass backdrop-blur-xl">
            <div className="text-sm font-semibold text-ink">Loading visuals…</div>
            <div className="mt-1 text-sm text-ink/65">
              Initializing interactive charts.
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function CaseTab({
  title,
  subtitle,
  active,
  onClick
}: {
  title: string;
  subtitle: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={
        "w-full rounded-3xl border p-5 text-left shadow-glass backdrop-blur-xl transition " +
        (active
          ? "border-blue-600/40 bg-white/75"
          : "border-line/70 bg-white/60 hover:bg-white/70")
      }
    >
      <div className="text-sm font-semibold text-ink">{title}</div>
      <div className="mt-1 text-sm text-ink/65">{subtitle}</div>
    </button>
  );
}

function Case1({ mode }: { mode: ViewMode }) {
  const [selected, setSelected] = React.useState<"ingest" | "validate" | "analyze" | "act">(
    "validate"
  );

  return (
    <div className="rounded-3xl border border-line/70 bg-white/60 p-6 shadow-glass backdrop-blur-xl">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-ink/55">
            Strayos • Process Optimization
          </div>
          <h3 className="mt-1 text-xl font-semibold tracking-tight">
            Workflow clarity → validation → operational efficiency
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/65">
            {mode === "business"
              ? "Mapped the workflow, standardized data checks, and introduced KPI visibility to reduce inefficiencies across the process."
              : "Modeled the process as a staged pipeline, added deterministic validation gates, and instrumented metrics to track failure modes and throughput."}
          </p>
        </div>
        <div className="grid w-full gap-3 sm:grid-cols-3 lg:w-[420px]">
          <KpiCounter value={15} suffix="%" label="Inefficiencies reduced" />
          <KpiCounter value={92} suffix="%" label="Validation pass-rate" />
          <KpiCounter value={28} suffix="%" label="Rework avoided" />
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.15fr_.85fr]">
        <div className="rounded-3xl border border-line/70 bg-white/55 p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="text-sm font-semibold text-ink">
              Interactive workflow (BPMN-style)
            </div>
            <div className="text-xs text-ink/55">Click nodes for details</div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Node
              id="ingest"
              title="Ingest"
              subtitle="Inputs + constraints"
              active={selected === "ingest"}
              onClick={() => setSelected("ingest")}
            />
            <Node
              id="validate"
              title="Validate"
              subtitle="Data quality gates"
              active={selected === "validate"}
              onClick={() => setSelected("validate")}
            />
            <Node
              id="analyze"
              title="Analyze"
              subtitle="KPIs + anomalies"
              active={selected === "analyze"}
              onClick={() => setSelected("analyze")}
            />
            <Node
              id="act"
              title="Act"
              subtitle="Fixes + control plan"
              active={selected === "act"}
              onClick={() => setSelected("act")}
            />
          </div>

          <div className="mt-4 rounded-2xl border border-line/70 bg-white/60 p-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-ink/55">
              Node detail
            </div>
            <div className="mt-2 text-sm text-ink/70">
              {selected === "ingest" &&
                (mode === "business"
                  ? "Clarified what the process needs up-front: required fields, owners, and acceptable ranges."
                  : "Defined schema + required fields; added constraints so downstream steps fail fast when inputs drift.")}
              {selected === "validate" &&
                (mode === "business"
                  ? "Introduced consistent validation so bad data doesn’t create rework and delays."
                  : "Added deterministic validation gates (null checks, type/range checks, integrity rules) and tracked failure reasons.")}
              {selected === "analyze" &&
                (mode === "business"
                  ? "Turned the process into measurable KPIs for throughput, rework, and cycle time."
                  : "Instrumented throughput/cycle-time KPIs; flagged anomalies via threshold-based monitoring and trend checks.")}
              {selected === "act" &&
                (mode === "business"
                  ? "Converted insights into actions: standard work, SOP updates, and a control plan."
                  : "Created feedback loop: root-cause capture → fixes → control plan; maintained baseline vs improved performance trends.")}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-line/70 bg-white/55 p-5">
          <div className="text-sm font-semibold text-ink">Impact trend</div>
          <div className="mt-1 text-xs text-ink/55">
            Simulated cycle-time improvement after validation gates
          </div>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={cycleTimeData}>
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
                <Line
                  type="monotone"
                  dataKey="cycle"
                  stroke="rgba(37,99,235,1)"
                  strokeWidth={2.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function Node({
  title,
  subtitle,
  active,
  onClick
}: {
  id: string;
  title: string;
  subtitle: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={
        "relative overflow-hidden rounded-2xl border p-4 text-left transition " +
        (active
          ? "border-blue-600/40 bg-white"
          : "border-line/70 bg-white/60 hover:bg-white/80")
      }
    >
      <div className="text-sm font-semibold text-ink">{title}</div>
      <div className="mt-1 text-xs text-ink/60">{subtitle}</div>
      {active ? (
        <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-blue-600/10 blur-2xl" />
      ) : null}
    </button>
  );
}

function Case2({ mode }: { mode: ViewMode }) {
  const [channel, setChannel] = React.useState<"All" | "Email" | "Search" | "Social">(
    "All"
  );
  const [range, setRange] = React.useState<"Q1" | "Q2" | "Q3" | "Q4">("Q2");

  const filtered = React.useMemo(() => {
    return dashData.filter((d) => {
      const okChannel = channel === "All" ? true : d.channel === channel;
      const okRange = d.quarter === range;
      return okChannel && okRange;
    });
  }, [channel, range]);

  const kpi = React.useMemo(() => {
    const base = filtered.reduce(
      (acc, d) => {
        acc.spend += d.spend;
        acc.leads += d.leads;
        acc.conv += d.conv;
        return acc;
      },
      { spend: 0, leads: 0, conv: 0 }
    );
    const convRate = base.leads ? Math.round((base.conv / base.leads) * 100) : 0;
    return { ...base, convRate };
  }, [filtered]);

  return (
    <div className="rounded-3xl border border-line/70 bg-white/60 p-6 shadow-glass backdrop-blur-xl">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-ink/55">
            Data Analytics & Reporting
          </div>
          <h3 className="mt-1 text-xl font-semibold tracking-tight">
            Dashboard → insight → action loop
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/65">
            {mode === "business"
              ? "Built KPI reporting that teams could actually act on — with interactive filters and a clear story for stakeholders."
              : "Designed a metric model, built interactive visuals with filters, and structured outputs to support decision workflows."}
          </p>
        </div>
        <div className="grid w-full gap-3 sm:grid-cols-3 lg:w-[420px]">
          <KpiCounter value={40} suffix="%" label="Performance lift" />
          <KpiCounter value={kpi.leads} label="Leads" />
          <KpiCounter value={kpi.convRate} suffix="%" label="Conv. rate" />
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[.9fr_1.1fr]">
        <div className="rounded-3xl border border-line/70 bg-white/55 p-5">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-ink">Controls</div>
            <div className="text-xs text-ink/55">Try changing filters</div>
          </div>
          <div className="mt-4 grid gap-3">
            <SelectRow
              label="Quarter"
              value={range}
              options={["Q1", "Q2", "Q3", "Q4"]}
              onChange={(v) => setRange(v as typeof range)}
            />
            <SelectRow
              label="Channel"
              value={channel}
              options={["All", "Email", "Search", "Social"]}
              onChange={(v) => setChannel(v as typeof channel)}
            />
          </div>

          <div className="mt-4 rounded-2xl border border-line/70 bg-white/60 p-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-ink/55">
              Insight
            </div>
            <div className="mt-2 text-sm text-ink/70">
              {mode === "business"
                ? "When performance dips, the dashboard highlights which channels are driving lower conversion — so the next step is obvious."
                : "KPI deltas are computed from filtered slices; this enables simple, explainable recommendations (reallocate spend, adjust targeting)."}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-line/70 bg-white/55 p-5">
          <div className="text-sm font-semibold text-ink">Campaign performance</div>
          <div className="mt-1 text-xs text-ink/55">
            Simulated Power BI-style visual (Spend vs Conversions)
          </div>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={filtered}>
                <CartesianGrid stroke="rgba(30,64,175,.12)" strokeDasharray="4 4" />
                <XAxis dataKey="name" tick={{ fill: "rgba(4,20,44,.6)", fontSize: 12 }} />
                <YAxis tick={{ fill: "rgba(4,20,44,.6)", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(255,255,255,.85)",
                    border: "1px solid rgba(220,231,250,.9)",
                    borderRadius: 14
                  }}
                />
                <Bar dataKey="spend" fill="rgba(37,99,235,.35)" radius={[10, 10, 0, 0]} />
                <Bar dataKey="conv" fill="rgba(37,99,235,1)" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function SelectRow({
  label,
  value,
  options,
  onChange
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-line/70 bg-white/60 p-3">
      <div className="text-sm font-medium text-ink/70">{label}</div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-line/80 bg-white/80 px-3 py-2 text-sm text-ink/80 outline-none focus:ring-2 focus:ring-blue-600/30"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

function Case3({ mode }: { mode: ViewMode }) {
  const [active, setActive] = React.useState(2);
  return (
    <div className="rounded-3xl border border-line/70 bg-white/60 p-6 shadow-glass backdrop-blur-xl">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-ink/55">
            Project Coordination & Execution
          </div>
          <h3 className="mt-1 text-xl font-semibold tracking-tight">
            A cadence people trust: tracking + communication + risk control
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/65">
            {mode === "business"
              ? "Led cross-functional coordination with crisp stakeholder reporting and a tracker that surfaces what matters."
              : "Structured execution via milestones, dependency mapping, and risk/issue workflows; automated rollups for stakeholders."}
          </p>
        </div>
        <div className="grid w-full gap-3 sm:grid-cols-3 lg:w-[420px]">
          <KpiCounter value={12} label="Stakeholders aligned" />
          <KpiCounter value={6} label="Active workstreams" />
          <KpiCounter value={3} label="Risks mitigated" />
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
        <div className="rounded-3xl border border-line/70 bg-white/55 p-5">
          <div className="text-sm font-semibold text-ink">Animated timeline</div>
          <div className="mt-4 space-y-3">
            {timeline.map((t, idx) => (
              <button
                key={t.title}
                onClick={() => setActive(idx)}
                className={
                  "w-full rounded-2xl border p-4 text-left transition " +
                  (active === idx
                    ? "border-blue-600/40 bg-white"
                    : "border-line/70 bg-white/60 hover:bg-white/80")
                }
              >
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-ink">{t.title}</div>
                  <div className="text-xs text-ink/55">{t.when}</div>
                </div>
                <AnimatePresence>
                  {active === idx ? (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.25 }}
                      className="mt-2 text-sm text-ink/70"
                    >
                      {mode === "business" ? t.business : t.technical}
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-line/70 bg-white/55 p-5">
          <div className="text-sm font-semibold text-ink">Live tracker (simulated)</div>
          <div className="mt-1 text-xs text-ink/55">
            Hover rows for micro-insights
          </div>
          <div className="mt-4 overflow-hidden rounded-2xl border border-line/70 bg-white/60">
            <div className="grid grid-cols-[1fr_auto] gap-2 border-b border-line/70 bg-white/70 px-4 py-3 text-xs font-semibold text-ink/60">
              <div>Work item</div>
              <div>Status</div>
            </div>
            {tasks.map((t) => (
              <div
                key={t.title}
                className="group grid grid-cols-[1fr_auto] gap-2 border-b border-line/60 px-4 py-3 text-sm last:border-b-0 hover:bg-blue-600/5"
              >
                <div>
                  <div className="font-medium text-ink/80">{t.title}</div>
                  <div className="mt-1 text-xs text-ink/55 opacity-0 transition group-hover:opacity-100">
                    {mode === "business" ? t.hintBusiness : t.hintTechnical}
                  </div>
                </div>
                <div className="self-start rounded-full border border-line/80 bg-white/70 px-2 py-1 text-xs text-ink/70">
                  {t.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const cycleTimeData = [
  { week: "W1", cycle: 14 },
  { week: "W2", cycle: 13 },
  { week: "W3", cycle: 12 },
  { week: "W4", cycle: 12 },
  { week: "W5", cycle: 11 },
  { week: "W6", cycle: 10 },
  { week: "W7", cycle: 10 },
  { week: "W8", cycle: 9 }
];

const dashData = [
  { name: "A", channel: "Email", quarter: "Q1", spend: 18, leads: 120, conv: 20 },
  { name: "B", channel: "Email", quarter: "Q2", spend: 22, leads: 160, conv: 34 },
  { name: "C", channel: "Search", quarter: "Q2", spend: 30, leads: 210, conv: 46 },
  { name: "D", channel: "Social", quarter: "Q2", spend: 14, leads: 140, conv: 26 },
  { name: "E", channel: "Search", quarter: "Q3", spend: 26, leads: 190, conv: 38 },
  { name: "F", channel: "Social", quarter: "Q4", spend: 16, leads: 150, conv: 29 }
];

const timeline = [
  {
    title: "Kickoff & alignment",
    when: "Week 1",
    business:
      "Clarified goals, KPIs, and stakeholder expectations. Built a shared execution plan.",
    technical:
      "Translated objectives into measurable requirements; defined milestone gates and ownership."
  },
  {
    title: "Dependency mapping",
    when: "Week 2",
    business:
      "Surfaced cross-team dependencies early to prevent late-stage delays.",
    technical:
      "Created dependency graph and critical path view; set up tracker automation."
  },
  {
    title: "Execution cadence",
    when: "Weeks 3–6",
    business:
      "Ran weekly stakeholder reporting, decision logs, and risk reviews.",
    technical:
      "Automated rollups; managed issues/risks with clear SLAs and owners."
  },
  {
    title: "Closeout & learnings",
    when: "Week 7+",
    business:
      "Captured learnings and standardized what worked for future programs.",
    technical:
      "Produced retrospectives, baseline comparisons, and a re-usable tracker template."
  }
];

const tasks = [
  {
    title: "Milestone plan locked",
    status: "Done",
    hintBusiness: "Stakeholders aligned on scope + timeline.",
    hintTechnical: "Owners + dependencies captured; plan versioned."
  },
  {
    title: "Risk register operational",
    status: "Active",
    hintBusiness: "Risks discussed weekly with clear mitigations.",
    hintTechnical: "Probability/impact scoring + mitigation owners."
  },
  {
    title: "Status automation",
    status: "In progress",
    hintBusiness: "Fewer manual slides; faster executive updates.",
    hintTechnical: "Automated rollups from tracker → summary KPIs."
  }
];

