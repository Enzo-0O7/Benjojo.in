'use client';

import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, Github, Mail, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const contactLinks = [
  {
    label: 'Email',
    value: 'hello@abhinav.in',
    href: 'mailto:hello@abhinav.in',
    icon: Mail
  },
  {
    label: 'GitHub',
    value: 'github.com/abhinav',
    href: 'https://github.com/abhinav',
    icon: Github
  },
  {
    label: 'Discord',
    value: 'abhinav#1234',
    href: 'https://discord.com',
    icon: MessageCircle
  }
];

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const canSubmit = useMemo(() => name.trim().length > 0 && email.trim().length > 0 && message.trim().length > 0, [name, email, message]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!canSubmit) {
      setStatus('Please complete the form before sending.');
      return;
    }

    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:hello@abhinav.in?subject=Portfolio inquiry from ${encodeURIComponent(name)}&body=${body}`;
    setStatus('A draft email has been opened in your mail client.');
  };

  return (
    <section id="contact" className="container border-t border-white/10 py-24 sm:py-28">
      <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <div className="mb-8 rounded-[2rem] border border-white/10 bg-surface p-10 shadow-surface">
            <p className="text-sm uppercase tracking-[0.24em] text-accent">Contact</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Let&apos;s build something memorable together.</h2>
            <p className="mt-6 text-base leading-8 text-muted">
              Reach out to discuss product design, community strategy, or collaborative development. I respond quickly to thoughtful opportunities.
            </p>
            <div className="mt-10 space-y-4">
              {contactLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-white transition hover:border-accent hover:text-accent">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-accent/10 text-accent">
                      <Icon size={18} />
                    </span>
                    <div>
                      <p className="font-semibold">{item.label}</p>
                      <p className="text-sm text-muted">{item.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
          <p className="text-sm uppercase tracking-[0.24em] text-accent">Send a note</p>
          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm text-muted">
                <span>Name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none transition focus:border-accent"
                />
              </label>
              <label className="space-y-2 text-sm text-muted">
                <span>Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none transition focus:border-accent"
                />
              </label>
            </div>
            <label className="space-y-2 text-sm text-muted">
              <span>Message</span>
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Tell me about your project and how I can help."
                rows={6}
                className="w-full rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none transition focus:border-accent"
              />
            </label>
            {status ? <p className="text-sm text-muted">{status}</p> : null}
            <div className="flex items-center justify-between gap-4">
              <Button type="submit" disabled={!canSubmit} className="w-full justify-center">
                Send message
              </Button>
              <span className="hidden items-center gap-2 text-sm text-muted sm:inline-flex">
                Fast response <ArrowRight size={16} />
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
