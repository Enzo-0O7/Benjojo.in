'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Badge } from '@/components/ui/Badge';

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

export function AboutSection() {
  return (
    <motion.section id="about" className="container border-t border-white/10 py-24 sm:py-28" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal} transition={{ duration: 0.6, ease: 'easeOut' }}>
      <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <div>
          <SectionHeading
            eyebrow="About"
            title="A thoughtful builder who designs for communities and business growth."
            description="I shape digital products that feel premium, intuitive, and built to scale. My work blends strategy, visual craft, and practical execution for startups, student communities, and creators."
          />
          <div className="mt-10 space-y-6 text-base leading-8 text-muted">
            <p>
              I am currently studying business while building product experiences that bridge design, technology, and community. I enjoy turning ideas into simple, elegant interfaces that help people move faster and feel confident.
            </p>
            <p>
              My focus is on creating polished digital experiences where details matter: clear structure, fast interactions, accessible components, and a calm brand presence.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-surface p-6 shadow-surface">
            <p className="text-sm uppercase tracking-[0.24em] text-muted">Education</p>
            <h3 className="mt-4 text-xl font-semibold text-white">BBA, NMIMS Hyderabad</h3>
            <p className="mt-2 text-sm leading-7 text-muted">Focused on business strategy, technology, and community-led growth.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-surface p-6 shadow-surface">
              <p className="text-sm uppercase tracking-[0.24em] text-muted">Current focus</p>
              <p className="mt-4 text-base text-white">Design systems, product launches, and community experiences.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-surface p-6 shadow-surface">
              <p className="text-sm uppercase tracking-[0.24em] text-muted">Quick stats</p>
              <ul className="mt-4 space-y-3 text-sm text-white/90">
                <li>• 4+ digital launches</li>
                <li>• 10k+ community members reached</li>
                <li>• 100% responsive experience design</li>
              </ul>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <Badge>Product</Badge>
            <Badge>Design</Badge>
            <Badge>Community</Badge>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
