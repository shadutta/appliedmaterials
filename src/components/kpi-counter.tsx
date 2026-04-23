"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";

function format(n: number, suffix?: string) {
  const txt =
    Math.abs(n) >= 1000 ? Intl.NumberFormat("en-US").format(n) : String(n);
  return `${txt}${suffix ?? ""}`;
}

export function KpiCounter({
  value,
  label,
  suffix,
  prefix
}: {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
}) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px -20% 0px" });

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-line/70 bg-white/60 p-4 shadow-glass backdrop-blur-xl"
    >
      <div className="text-xs font-medium text-ink/60">{label}</div>
      <div className="mt-2 text-2xl font-semibold tracking-tight">
        {prefix ?? ""}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          <motion.span
            initial={{}}
            animate={{}}
          >
            {inView ? (
              <CountTo value={value} suffix={suffix} />
            ) : (
              format(0, suffix)
            )}
          </motion.span>
        </motion.span>
      </div>
    </div>
  );
}

function CountTo({ value, suffix }: { value: number; suffix?: string }) {
  const [v, setV] = React.useState(0);

  React.useEffect(() => {
    const start = performance.now();
    const dur = 900;
    const from = 0;

    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const next = Math.round(from + (value - from) * eased);
      setV(next);
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return <>{format(v, suffix)}</>;
}

