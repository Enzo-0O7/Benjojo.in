'use client';

import Link from 'next/link';

export default function Error({ error }: { error: Error }) {
  return (
    <div className="min-h-screen bg-bg text-text">
      <div className="container flex min-h-screen flex-col items-center justify-center text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-accent/80">Something went wrong</p>
        <h1 className="mt-6 text-5xl font-semibold text-white">500</h1>
        <p className="mt-4 max-w-xl text-base leading-8 text-muted">{error.message || 'An unexpected error occurred. Refresh the page or try again later.'}</p>
        <Link href="#home" className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent/90">
          Return home
        </Link>
      </div>
    </div>
  );
}
