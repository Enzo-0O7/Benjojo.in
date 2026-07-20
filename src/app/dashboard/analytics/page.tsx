import { AdminShell } from '@/components/dashboard/AdminShell';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin';

export default async function DashboardAnalyticsPage() {
  await requireAdmin();
  const projectCount = await prisma.project.count();
  const postsCount = await prisma.blogPost.count();
  const messagesCount = await prisma.contactMessage.count();

  return (
    <AdminShell>
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
          <p className="text-sm uppercase tracking-[0.24em] text-accent/80">Project pipeline</p>
          <p className="mt-4 text-4xl font-semibold text-white">{projectCount}</p>
          <p className="mt-2 text-sm text-muted">Live portfolio projects and draft entries.</p>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
          <p className="text-sm uppercase tracking-[0.24em] text-accent/80">Blog engagement</p>
          <p className="mt-4 text-4xl font-semibold text-white">{postsCount}</p>
          <p className="mt-2 text-sm text-muted">Stories created for the public portfolio and thought leadership.</p>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
          <p className="text-sm uppercase tracking-[0.24em] text-accent/80">Incoming leads</p>
          <p className="mt-4 text-4xl font-semibold text-white">{messagesCount}</p>
          <p className="mt-2 text-sm text-muted">New contact inquiries from portfolio visitors.</p>
        </div>
      </div>
      <div className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
        <p className="text-sm uppercase tracking-[0.24em] text-accent/80">Insights</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-[#0f1118] p-6">
            <p className="text-sm text-muted">Conversion focus</p>
            <p className="mt-4 text-3xl font-semibold text-white">Streamlined contact flow</p>
          </div>
          <div className="rounded-3xl bg-[#0f1118] p-6">
            <p className="text-sm text-muted">Growth opportunity</p>
            <p className="mt-4 text-3xl font-semibold text-white">More project storytelling</p>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
