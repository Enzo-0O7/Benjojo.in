import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Inter } from 'next/font/google';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans'
});

export const metadata: Metadata = {
  title: 'Abhinav — Product Designer & Builder',
  description: 'Abhinav creates elegant digital experiences, communities, and products with modern design, strategy, and code.',
  metadataBase: new URL('https://benjojo.in'),
  alternates: {
    canonical: '/'
  },
  openGraph: {
    title: 'Abhinav — Product Designer & Builder',
    description: 'Abhinav creates elegant digital experiences, communities, and products with modern design, strategy, and code.',
    url: 'https://benjojo.in',
    siteName: 'Abhinav',
    type: 'website',
    locale: 'en_US'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abhinav — Product Designer & Builder',
    description: 'Abhinav creates elegant digital experiences, communities, and products with modern design, strategy, and code.',
    site: '@abhinav',
    creator: '@abhinav'
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-bg text-text antialiased`}>
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.16),_transparent_28%),radial-gradient(circle_at_80%_20%,_rgba(59,130,246,0.08),_transparent_24%)] blur-3xl" />
          <Navigation />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
