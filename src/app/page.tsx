import { Hero } from '@/sections/hero';
import { HowIHelp } from '@/sections/how-i-help';
import { CaseStudies } from '@/sections/case-studies';
import { SimulatedProject } from '@/sections/simulated-project';
import { SkillsViz } from '@/sections/skills-viz';
import { HowIThink } from '@/sections/how-i-think';
import { Contact } from '@/sections/contact';
import { StickyNav } from '@/components/sticky-nav';
import { PageTransition } from '@/components/page-transition';
import { BootLoader } from '@/components/boot-loader';

export default function HomePage() {
  return (
    <>
      <BootLoader />
      <StickyNav />
      <PageTransition>
        <main className="relative mx-auto w-full max-w-6xl px-5 pb-24 pt-20 sm:px-8">
          <Hero />
          <HowIHelp />
          <CaseStudies />
          <SimulatedProject />
          <SkillsViz />
          <HowIThink />
          <Contact />
        </main>
      </PageTransition>
    </>
  );
}

