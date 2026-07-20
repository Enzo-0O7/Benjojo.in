import type { ReactNode } from 'react';

export const metadata = {
  title: 'Dashboard — Abhinav',
  description: 'Secure admin dashboard for managing portfolio content, messages, and analytics.'
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}
