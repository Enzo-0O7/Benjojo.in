import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-bg/80 py-10">
      <div className="container flex flex-col gap-4 text-sm text-muted sm:flex-row sm:justify-between sm:items-center">
        <p>© {new Date().getFullYear()} Abhinav. Built for clarity, craftsmanship, and speed.</p>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="#home" className="transition hover:text-white">Home</Link>
          <Link href="#projects" className="transition hover:text-white">Projects</Link>
          <Link href="#contact" className="transition hover:text-white">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
