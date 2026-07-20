'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { experience } from '@/data/experience';

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

export function ExperienceSection() {
  return (
    <motion.section id="experience" className="container border-t border-white/10 py-24 sm:py-28" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal} transition={{ duration: 0.6, ease: 'easeOut' }}>
      <SectionHeading
        eyebrow="Experience"
        title="A concise timeline of roles, outcomes, and impact."
        description="Professional milestones that reflect design leadership, product delivery, and community growth."
      />

      <div className="mt-12 space-y-6">
        {experience.map((item) => (
          <article key={`${item.company}-${item.role}`} className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-accent/80">{item.company}</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">{item.role}</h3>
              </div>
              <p className="text-sm font-medium text-muted">{item.timeframe}</p>
            </div>
            <p className="mt-6 text-base leading-7 text-muted">{item.description}</p>
            <ul className="mt-6 space-y-3 text-sm leading-7 text-white/90">
              {item.highlights.map((highlight) => (
                <li key={highlight} className="before:mr-3 before:inline-block before:h-2 before:w-2 before:rounded-full before:bg-accent before:align-middle">
                  {highlight}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </motion.section>
  );
}
