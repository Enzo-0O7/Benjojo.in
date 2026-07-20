import type { ComponentType } from 'react';
import { ArrowUpRight, Discord, ExternalLink, Gamepad2, Instagram, Music2, Twitter } from 'lucide-react';
import Link from 'next/link';
import { gamingLinks } from '@/data/gaming';
import { SectionHeading } from '@/components/layout/SectionHeading';

const iconMap: Record<string, ComponentType<{ size?: number }>> = {
  Discord: Discord,
  Steam: Gamepad2,
  Spotify: Music2,
  Roblox: ExternalLink,
  'Epic Games': ExternalLink,
  Twitter: Twitter,
  Instagram: Instagram
};

export function GamingSection() {
  return (
    <section id="gaming" className="container border-t border-white/10 py-24 sm:py-28">
      <SectionHeading
        eyebrow="Gaming"
        title="A refined view of my community and gaming identity."
        description="A secondary space for the platforms I visit, the communities I support, and the creative rhythm behind my work."
      />

      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {gamingLinks.map((link) => {
          const Icon = iconMap[link.platform] ?? ArrowUpRight;

          return (
            <Link
              key={link.title}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="group rounded-[2rem] border border-white/10 bg-surface p-6 transition hover:-translate-y-1 hover:border-accent/60 hover:bg-white/5"
            >
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-white/5 text-accent transition group-hover:bg-accent/10">
                <Icon size={24} />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{link.title}</p>
                <p className="mt-3 text-sm leading-7 text-muted">{link.description}</p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-accent">
                <span>{link.label}</span>
                <ArrowUpRight size={16} />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
