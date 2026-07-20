'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const appear = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

export function HeroSection() {
  return (
    <section id="home" className="container pt-14 pb-24 sm:pt-20 sm:pb-32">
      <div className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <motion.div initial="hidden" animate="visible" variants={appear} transition={{ duration: 0.7, ease: 'easeOut' }}>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-accent">
            <Sparkles size={16} /> Premium portfolio
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-tight text-white sm:text-6xl">
            Building digital experiences with creativity and technology.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            I help products, communities, and startups feel polished, purposeful, and ready for growth through clean interface design, thoughtful strategy, and fast front-end execution.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="#projects" className="shadow-surface">View Projects</Button>
            <Button variant="secondary" href="#contact">Contact</Button>
          </div>
          <a href="#about" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.32em] text-muted transition hover:text-white">
            Scroll to about <ArrowDown size={16} />
          </a>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={appear} transition={{ duration: 0.75, ease: 'easeOut', delay: 0.08 }} className="relative isolate mx-auto max-w-xl">
          <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.04),_transparent_30%)] blur-3xl" />
          <div className="glass-panel relative overflow-hidden rounded-[2rem] border border-white/10 p-8 shadow-surface">
            <div className="absolute -right-8 top-10 h-20 w-20 rounded-full bg-accent/10 blur-2xl" />
            <div className="absolute left-8 bottom-8 h-16 w-16 rounded-full bg-white/5 blur-2xl" />
            <div className="relative rounded-[1.75rem] border border-white/10 bg-[#111118] p-6">
              <div className="aspect-square rounded-[1.5rem] bg-gradient-to-br from-accent/15 via-transparent to-white/5 p-6">
                <div className="flex h-full flex-col items-center justify-center rounded-[1.25rem] bg-surface text-center text-sm leading-7 text-muted">
                  <p className="mb-4 text-sm uppercase tracking-[0.24em] text-accent/80">Profile</p>
                  <div className="mb-4 h-24 w-24 rounded-full bg-white/5" />
                  <p className="text-base text-white">Abhinav</p>
                  <p className="mt-2 text-sm text-muted">Product designer, builder, community creator.</p>
                </div>
              </div>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-muted">Focus</p>
                <p className="mt-3 text-sm text-white">Design systems, digital products, launch experiences.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-muted">Current</p>
                <p className="mt-3 text-sm text-white">Building product-focused digital experiences for creators and communities.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
