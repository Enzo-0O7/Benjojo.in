'use client';

import { Monitor, Layers, Sparkles, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { skills } from '@/data/skills';
import { Badge } from '@/components/ui/Badge';

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

const iconMap = {
  Frontend: Monitor,
  Product: Sparkles,
  Tools: Wrench
};

export function SkillsSection() {
  return (
    <motion.section id="skills" className="container border-t border-white/10 py-24 sm:py-28" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal} transition={{ duration: 0.6, ease: 'easeOut' }}>
      <SectionHeading
        eyebrow="Skills"
        title="Technical skills and strategic strengths for polished digital work."
        description="A balanced toolkit for modern interfaces, thoughtful product design, and effective delivery."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {skills.map((category) => (
          <article key={category.title} className="rounded-[2rem] border border-white/10 bg-surface p-6 shadow-surface">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-accent/10 text-accent">
                  {(() => {
                    const Icon = iconMap[category.title as keyof typeof iconMap] ?? Layers;
                    return <Icon size={18} />;
                  })()}
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{category.summary}</p>
                </div>
              </div>
              <Badge>{category.title}</Badge>
            </div>
            <div className="space-y-4">
              {category.skills.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex items-center justify-between gap-4 text-sm font-medium text-white">
                    <span>{skill.name}</span>
                    <span className="text-muted">{skill.level}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/5">
                    <div
                      className={`h-full rounded-full bg-accent transition-all duration-500 ${
                        skill.level === 'Advanced' ? 'w-[92%]' : skill.level === 'Intermediate' ? 'w-[66%]' : 'w-[44%]'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </motion.section>
  );
}
