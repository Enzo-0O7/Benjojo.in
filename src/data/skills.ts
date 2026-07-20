import type { SkillCategory } from '@/types/skill';

export const skills: SkillCategory[] = [
  {
    title: 'Frontend',
    summary: 'Designing polished product interfaces with strong interaction and visual clarity.',
    skills: [
      { name: 'Next.js', level: 'Advanced' },
      { name: 'React', level: 'Advanced' },
      { name: 'Tailwind CSS', level: 'Advanced' },
      { name: 'Animation', level: 'Intermediate' }
    ]
  },
  {
    title: 'Product',
    summary: 'Shaping experiences with research, systems, and measurable growth in mind.',
    skills: [
      { name: 'UX Strategy', level: 'Advanced' },
      { name: 'Information Architecture', level: 'Advanced' },
      { name: 'Prototype', level: 'Intermediate' },
      { name: 'Accessibility', level: 'Intermediate' }
    ]
  },
  {
    title: 'Tools',
    summary: 'Crafting products with modern tools that scale quality and speed.',
    skills: [
      { name: 'Git', level: 'Advanced' },
      { name: 'Figma', level: 'Intermediate' },
      { name: 'Vercel', level: 'Intermediate' },
      { name: 'Notion', level: 'Advanced' }
    ]
  }
];
