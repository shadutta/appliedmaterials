"use client";

import { Reveal } from "@/components/reveal";

export function Contact() {
  return (
    <section id="contact" className="mt-16 scroll-mt-24" aria-label="Contact">
      <Reveal>
        <div className="rounded-3xl border border-line/70 bg-white/60 p-8 shadow-glass backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Let’s build something impactful
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/65">
                If you’re hiring for Applied Materials, I’d love to walk you through
                the demo and discuss where I can drive measurable operational impact.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-[0_10px_30px_rgba(37,99,235,.22)] transition hover:bg-blue-700"
                href="mailto:shamik@example.com"
              >
                Email
              </a>
              <a
                className="inline-flex items-center justify-center rounded-2xl border border-line/80 bg-white/60 px-5 py-3 text-sm font-medium text-ink/80 shadow-glass backdrop-blur-xl transition hover:bg-white"
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

