'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github } from 'lucide-react';
import { projects } from '@/data/projects';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/layout/SectionHeading';

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

export function ProjectsSection() {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((project) => project.category)))],
    []
  );
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = useMemo(
    () => (activeCategory === 'All' ? projects : projects.filter((project) => project.category === activeCategory)),
    [activeCategory]
  );

  return (
    <section id="projects" className="container border-t border-white/10 py-24 sm:py-28">
      <SectionHeading
        eyebrow="Projects"
        title="Modern product work with focus on clarity, launch readiness, and community value."
        description="Selected work that demonstrates how I create thoughtful digital products, polished brand systems, and practical launch experiences."
      />

      <div className="mt-10 flex flex-wrap gap-3" role="group" aria-label="Filter projects by category">
        {categories.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={isSelected}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 ${
                isSelected
                  ? 'border-accent bg-accent/10 text-white'
                  : 'border-white/10 bg-white/5 text-muted hover:border-accent hover:text-white'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <motion.article
            key={project.title}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={cardVariants}
            transition={{ duration: 0.6, delay: index * 0.08 }}
            className="group overflow-hidden rounded-[2rem] border border-white/10 bg-surface shadow-surface"
          >
            <div className="h-48 bg-gradient-to-br from-accent/15 via-transparent to-white/5 p-6">
              <div className="h-full rounded-[1.75rem] border border-white/10 bg-[#111118]" aria-hidden="true">
                <div className="flex h-full items-end justify-between p-6">
                  <span className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-muted">{project.category}</span>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-white">{project.status}</span>
                </div>
              </div>
            </div>
            <div className="space-y-6 p-6">
              <div>
                <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{project.description}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <Badge key={technology}>{technology}</Badge>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 rounded-md">
                  <Github size={16} /> GitHub
                </a>
                <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 rounded-md">
                  Demo <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
