"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { useTheme } from "next-themes";

const items = [
  { id: "top", label: "Top" },
  { id: "help", label: "How I Help" },
  { id: "case-studies", label: "Case Studies" },
  { id: "am-project", label: "Applied Materials Demo" },
  { id: "skills", label: "Skills" },
  { id: "thinking", label: "How I Think" },
  { id: "contact", label: "Contact" }
];

function scrollToId(id: string) {
  if (id === "top") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function StickyNav() {
  const [scrolled, setScrolled] = React.useState(false);
  const { theme, setTheme } = useTheme();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.nav
          initial={false}
          animate={{
            y: 0,
            opacity: 1
          }}
          className={cn(
            "mt-4 flex items-center justify-between gap-3 rounded-2xl border border-line/70 bg-white/60 px-3 py-2 shadow-glass backdrop-blur-xl",
            scrolled && "bg-white/70"
          )}
        >
          <button
            onClick={() => scrollToId("top")}
            className="group flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-ink/80 hover:text-ink"
          >
            <span className="h-2 w-2 rounded-full bg-blue-600 shadow-[0_0_0_6px_rgba(37,99,235,.12)] transition-shadow group-hover:shadow-[0_0_0_8px_rgba(37,99,235,.16)]" />
            Shamik
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {items.slice(1).map((it) => (
              <button
                key={it.id}
                onClick={() => scrollToId(it.id)}
                className="rounded-xl px-3 py-2 text-sm text-ink/70 hover:bg-blue-600/10 hover:text-ink"
              >
                {it.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/Shamik_Dutta_Majumdar_Resume.pdf"
              className="hidden rounded-xl border border-line/80 bg-white/70 px-3 py-2 text-sm text-ink/80 hover:bg-white md:inline-flex"
            >
              Download Resume
            </a>
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-xl border border-line/80 bg-white/70 px-3 py-2 text-sm text-ink/80 hover:bg-white"
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              {theme === "dark" ? "Light" : "Dark"}
            </button>
          </div>
        </motion.nav>
      </div>
    </div>
  );
}

