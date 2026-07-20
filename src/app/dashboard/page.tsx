import { AdminShell } from '@/components/dashboard/AdminShell';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin';

export default async function DashboardPage() {
  const user = await requireAdmin();
  const projectCount = await prisma.project.count();
  const postCount = await prisma.blogPost.count();
  const messageCount = await prisma.contactMessage.count();

  return (
    <AdminShell>
      <div className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-accent/80">Welcome back</p>
            <h1 className="mt-3 text-3xl font-semibold text-white">Hello, admin.</h1>
            <p className="mt-3 text-sm leading-6 text-muted">A secure space for managing the portfolio experience.</p>
          </div>
          <div className="rounded-3xl bg-white/5 px-6 py-4 text-sm text-white shadow-surface">
            <p className="text-muted">Signed in as</p>
            <p className="mt-2 font-semibold text-white">{user?.userId}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
          <p className="text-sm uppercase tracking-[0.24em] text-muted">Projects</p>
          <p className="mt-4 text-4xl font-semibold text-white">{projectCount}</p>
          <p className="mt-2 text-sm text-muted">Live project records in the portfolio.</p>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
          <p className="text-sm uppercase tracking-[0.24em] text-muted">Blog posts</p>
          <p className="mt-4 text-4xl font-semibold text-white">{postCount}</p>
          <p className="mt-2 text-sm text-muted">Posts available in the blog CMS.</p>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
          <p className="text-sm uppercase tracking-[0.24em] text-muted">Messages</p>
          <p className="mt-4 text-4xl font-semibold text-white">{messageCount}</p>
          <p className="mt-2 text-sm text-muted">New contact form submissions.</p>
        </div>
      </div>
    </AdminShell>
  );
}
