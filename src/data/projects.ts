import type { Project } from '@/types/project';

export const projects: Project[] = [
  {
    title: 'Community Launch Platform',
    description: 'A membership-focused platform for creators to build community, share events, and grow trust with a polished digital experience.',
    technologies: ['Next.js', 'Tailwind', 'TypeScript', 'Stripe'],
    status: 'Live',
    github: 'https://github.com/abhinav/community-launch',
    demo: 'https://benjojo.in/community',
    category: 'Product',
    imageAlt: 'Dashboard for community launch platform'
  },
  {
    title: 'Creator Growth Dashboard',
    description: 'A data-driven dashboard designed to help community founders understand growth, engagement, and product momentum at a glance.',
    technologies: ['React', 'Framer Motion', 'Chart.js', 'Vercel'],
    status: 'Prototype',
    github: 'https://github.com/abhinav/creator-dashboard',
    demo: 'https://benjojo.in/dashboard',
    category: 'Design',
    imageAlt: 'Creator growth analytics dashboard'
  },
  {
    title: 'Portfolio Studio',
    description: 'A streamlined personal brand site built for speed, readability, and subtle motion that feels premium across devices.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind', 'SEO'],
    status: 'Building',
    github: 'https://github.com/abhinav/portfolio-studio',
    demo: 'https://benjojo.in',
    category: 'Brand',
    imageAlt: 'Premium portfolio studio interface'
  }
];
