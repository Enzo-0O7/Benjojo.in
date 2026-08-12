'use client';

import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, Github, Mail, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/ToastProvider';

const contactLinks = [
  {
    label: 'Email',
    value: 'contact@benjojo.in',
    href: 'mailto:contact@benjojo.in',
    icon: Mail
  },
  {
    label: 'GitHub',
    value: 'github.com/Enzo-0O7',
    href: 'https://github.com/Enzo-0O7',
    icon: Github
  },
  {
    label: 'Discord',
    value: 'Enzo',
    href: 'https://discord.com/users/1177830717846212661',
    icon: MessageCircle
  }
];

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const canSubmit = useMemo(() => name.trim().length > 0 && email.trim().length > 0 && message.trim().length > 0, [name, email, message]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) {
      toast('Please complete the form before sending.', 'error');
      return;
    }

    setLoading(true);

    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message })
    });

    const result = await response.json();
    setLoading(false);

    if (!response.ok) {
      toast(result.error ?? 'Unable to send your message at this time.', 'error');
      return;
    }

    toast('Message sent successfully. I will reply shortly.', 'success');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <motion.section id="contact" className="container border-t border-white/10 py-24 sm:py-28" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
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
              <div className="flex flex-col space-y-2">
                <label htmlFor="contact-name" className="text-sm font-medium text-muted">
                  Name <span className="text-accent" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  aria-required="true"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none transition focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/40"
                />
              </div>
              <div className="flex flex-col space-y-2">
                <label htmlFor="contact-email" className="text-sm font-medium text-muted">
                  Email <span className="text-accent" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  aria-required="true"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none transition focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/40"
                />
              </div>
            </div>
            <div className="flex flex-col space-y-2">
              <div className="flex justify-between items-center text-sm font-medium text-muted">
                <label htmlFor="contact-message">
                  Message <span className="text-accent" aria-hidden="true">*</span>
                </label>
                <span className={`text-xs ${message.length > 900 ? 'text-red-400' : 'text-muted/60'}`} aria-live="polite">
                  {message.length}/1000
                </span>
              </div>
              <textarea
                id="contact-message"
                required
                aria-required="true"
                maxLength={1000}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Tell me about your project and how I can help."
                rows={6}
                className="w-full rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none transition focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/40"
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <Button type="submit" disabled={!canSubmit || loading} className="w-full justify-center">
                {loading ? 'Sending…' : 'Send message'}
              </Button>
              <span className="hidden items-center gap-2 text-sm text-muted sm:inline-flex">
                Fast response <ArrowRight size={16} />
              </span>
            </div>
          </form>
        </div>
      </div>
    </motion.section>
  );
}
