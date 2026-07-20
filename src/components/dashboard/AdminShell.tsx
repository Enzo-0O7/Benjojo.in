'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { LogOut, LayoutDashboard, MessageCircle, PenTool, Sparkles, Trophy, Upload } from 'lucide-react';
import { usePathname } from 'next/navigation';

const sections = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/projects', label: 'Projects', icon: PenTool },
  { href: '/dashboard/blog', label: 'Blog', icon: Sparkles },
  { href: '/dashboard/messages', label: 'Messages', icon: MessageCircle },
  { href: '/dashboard/uploads', label: 'Uploads', icon: Upload },
  { href: '/dashboard/analytics', label: 'Analytics', icon: Trophy }
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#050507] text-white">
      <div className="container grid gap-8 py-10 xl:grid-cols-[260px_1fr]">
        <aside className="rounded-[2rem] border border-white/10 bg-surface p-6 shadow-surface">
          <div className="mb-10 space-y-3">
            <p className="text-xs uppercase tracking-[0.3em] text-accent/80">Admin dashboard</p>
            <h2 className="text-2xl font-semibold">Admin control</h2>
            <p className="text-sm text-muted">Manage projects, blog posts, messages, and analytics from one secure workspace.</p>
          </div>
          <nav className="space-y-2">
            {sections.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition ${
                    active ? 'bg-white/10 text-white' : 'text-muted hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/dashboard/login"
            className="mt-8 inline-flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-muted transition hover:border-accent hover:text-white"
          >
            <LogOut size={18} />
            Sign out
          </Link>
        </aside>

        <section className="space-y-6">{children}</section>
      </div>
    </div>
  );
}
