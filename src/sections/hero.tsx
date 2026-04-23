"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/reveal";

export function Hero() {
  return (
    <section className="pt-6" aria-label="Hero">
      <div className="grid gap-10 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
        <div>
          <Reveal>
            <div className="flex items-center gap-4">
              <div className="relative h-10 w-[210px] overflow-hidden rounded-2xl border border-line/70 bg-white/70 px-3 py-2 shadow-glass backdrop-blur-xl">
                <Image
                  src="/applied-materials.png"
                  alt="Applied Materials"
                  fill
                  sizes="210px"
                  className="object-contain object-left"
                  priority
                />
              </div>
              <div className="text-xs font-medium text-ink/65">
                For Applied Materials — created by Shamik
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Turning Data Into Operational Impact
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-ink/70">
              Bridging analytics, process optimization, and execution to drive
              measurable improvements in complex engineering environments.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#case-studies"
                className="group inline-flex items-center justify-center rounded-2xl bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-[0_10px_30px_rgba(37,99,235,.22)] transition hover:bg-blue-700"
              >
                Explore My Impact
                <span className="ml-2 inline-block transition group-hover:translate-x-0.5">
                  →
                </span>
              </a>
              <a
                href="#am-project"
                className="inline-flex items-center justify-center rounded-2xl border border-line/80 bg-white/60 px-5 py-3 text-sm font-medium text-ink/80 shadow-glass backdrop-blur-xl transition hover:bg-white"
              >
                See Applied Materials Demo
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-3xl border border-line/70 bg-white/60 p-5 shadow-glass backdrop-blur-xl">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-blue-600/10 blur-3xl" />
            <div className="text-xs font-medium text-ink/60">
              Snapshot: What you get
            </div>
            <div className="mt-3 grid gap-3">
              <Metric
                title="Process efficiency"
                value="15%"
                note="reduction in inefficiencies"
              />
              <Metric
                title="Campaign performance"
                value="+40%"
                note="improvement via KPI feedback loops"
              />
              <Metric
                title="Execution cadence"
                value="Weekly"
                note="stakeholder reporting + risk tracking"
              />
            </div>
            <motion.div
              className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-blue-600/10"
              aria-hidden
            >
              <motion.div
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-blue-600/70 to-blue-500/20"
                animate={{ x: ["-60%", "140%"] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Metric({
  title,
  value,
  note
}: {
  title: string;
  value: string;
  note: string;
}) {
  return (
    <div className="rounded-2xl border border-line/70 bg-white/50 p-4">
      <div className="flex items-baseline justify-between gap-3">
        <div className="text-sm font-medium text-ink/80">{title}</div>
        <div className="text-lg font-semibold text-ink">{value}</div>
      </div>
      <div className="mt-1 text-xs text-ink/60">{note}</div>
    </div>
  );
}

