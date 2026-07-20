import { AdminShell } from '@/components/dashboard/AdminShell';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin';
import Link from 'next/link';

export default async function DashboardProjectsPage() {
  await requireAdmin();
  const projects = await prisma.project.findMany({ orderBy: { updatedAt: 'desc' } });

  return (
    <AdminShell>
      <div className="flex flex-col gap-6 rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-accent/80">Projects</p>
            <h1 className="text-3xl font-semibold text-white">Manage project records</h1>
          </div>
          <Link href="/dashboard/projects/new" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent/90">
            Add project
          </Link>
        </div>

        <div className="grid gap-4">
          {projects.map((project) => (
            <div key={project.id} className="rounded-[1.75rem] border border-white/10 bg-[#0f1118] p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm text-accent/80">{project.category}</p>
                  <h2 className="mt-2 text-xl font-semibold text-white">{project.title}</h2>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{project.description}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
                  <span>{project.status}</span>
                  <span>•</span>
                  <span>{project.technologies.length} tech items</span>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link href={`/dashboard/projects/${project.id}`} className="text-sm font-semibold text-accent transition hover:text-white">
                  Edit
                </Link>
                <form action={`/api/projects/${project.id}`} method="post" className="inline">
                  <input type="hidden" name="_method" value="delete" />
                  <button type="submit" className="rounded-full border border-white/10 px-4 py-2 text-sm text-white transition hover:border-red-500 hover:text-red-400">
                    Delete
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
