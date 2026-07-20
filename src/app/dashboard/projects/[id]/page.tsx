import { AdminShell } from '@/components/dashboard/AdminShell';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin';
import Link from 'next/link';

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectEditPage({ params }: ProjectPageProps) {
  const { id } = await params;
  await requireAdmin();
  const project = await prisma.project.findUnique({ where: { id } });

  if (!project) {
    return (
      <AdminShell>
        <div className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
          <p className="text-sm font-semibold text-white">Project not found.</p>
          <Link href="/dashboard/projects" className="mt-4 inline-flex rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition hover:border-accent hover:text-accent">
            Back to projects
          </Link>
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <div className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-accent/80">Edit project</p>
            <h1 className="text-3xl font-semibold text-white">{project.title}</h1>
          </div>
          <Link
            href="/dashboard/projects"
            className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-accent hover:text-accent"
          >
            Back to list
          </Link>
        </div>

        <form action={`/api/projects/${project.id}`} method="POST" className="mt-8 grid gap-6">
          <input type="hidden" name="_method" value="patch" />
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm text-muted">
              Project title
              <input name="title" defaultValue={project.title} required className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent" />
            </label>
            <label className="grid gap-2 text-sm text-muted">
              Category
              <input name="category" defaultValue={project.category} required className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent" />
            </label>
          </div>

          <label className="grid gap-2 text-sm text-muted">
            Description
            <textarea name="description" rows={5} defaultValue={project.description} required className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent" />
          </label>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="grid gap-2 text-sm text-muted">
              Status
              <input name="status" defaultValue={project.status} className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent" />
            </label>
            <label className="grid gap-2 text-sm text-muted">
              GitHub URL
              <input name="github" type="url" defaultValue={project.github} className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent" />
            </label>
            <label className="grid gap-2 text-sm text-muted">
              Live demo URL
              <input name="demo" type="url" defaultValue={project.demo} className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent" />
            </label>
          </div>

          <label className="grid gap-2 text-sm text-muted">
            Technologies (comma separated)
            <input name="technologies" defaultValue={project.technologies.join(', ')} required className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent" />
          </label>

          <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent/90">
            Save changes
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
