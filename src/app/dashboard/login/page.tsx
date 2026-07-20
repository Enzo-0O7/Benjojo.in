'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Mail, Lock } from 'lucide-react';

export default function DashboardLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const result = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(result.error ?? 'Unable to sign in.');
      return;
    }

    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#040406] py-24">
      <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6 rounded-[2rem] border border-white/10 bg-surface p-10 shadow-surface">
          <p className="text-sm uppercase tracking-[0.3em] text-accent/80">Admin sign in</p>
          <h1 className="text-4xl font-semibold text-white">Secure access to the dashboard.</h1>
          <p className="text-base leading-7 text-muted">Sign in with your admin credentials to manage projects, messages, blog posts, and analytic insights.</p>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-surface p-10 shadow-surface">
          <form onSubmit={handleSubmit} className="space-y-6">
            <label className="block text-sm text-muted">
              Email
              <div className="mt-3 flex items-center gap-3 rounded-3xl border border-white/10 bg-[#111118] px-4 py-3">
                <Mail className="text-accent" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="admin@abhinav.in"
                  required
                  className="w-full bg-transparent text-white outline-none placeholder:text-muted"
                />
              </div>
            </label>

            <label className="block text-sm text-muted">
              Password
              <div className="mt-3 flex items-center gap-3 rounded-3xl border border-white/10 bg-[#111118] px-4 py-3">
                <Lock className="text-accent" size={18} />
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-transparent text-white outline-none placeholder:text-muted"
                />
              </div>
            </label>

            {error ? <p className="text-sm text-red-400">{error}</p> : null}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
