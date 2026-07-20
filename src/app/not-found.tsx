import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <div className="container flex min-h-screen flex-col items-center justify-center text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-accent/80">Page not found</p>
        <h1 className="mt-6 text-5xl font-semibold text-white">404</h1>
        <p className="mt-4 max-w-xl text-base leading-8 text-muted">The page you’re looking for doesn’t exist yet. Return home to continue exploring the portfolio.</p>
        <Link href="#home" className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent/90">
          Return home
        </Link>
      </div>
    </div>
  );
}
