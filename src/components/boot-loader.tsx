"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";

export function BootLoader() {
  const [show, setShow] = React.useState(true);

  React.useEffect(() => {
    const t = window.setTimeout(() => setShow(false), 1100);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          className="fixed inset-0 z-[60] grid place-items-center bg-white/70 backdrop-blur-xl"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45 } }}
        >
          <div className="flex flex-col items-center gap-4">
            <div className="relative h-16 w-16">
              <motion.div
                className="absolute inset-0 rounded-2xl border border-line/80 bg-white/70 shadow-glass"
                animate={{ rotate: [0, 90, 180, 270, 360] }}
                transition={{ duration: 1.1, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute inset-[10px] rounded-xl bg-gradient-to-br from-blue-600/70 to-blue-500/20"
                animate={{ opacity: [0.35, 0.85, 0.35] }}
                transition={{ duration: 1.1, ease: "easeInOut" }}
              />
              <div className="absolute -inset-6 rounded-full bg-blue-600/10 blur-2xl" />
            </div>
            <div className="text-center">
              <div className="text-sm font-medium text-ink/80">Initializing demo</div>
              <div className="text-xs text-ink/55">Loading interactive dashboards…</div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

