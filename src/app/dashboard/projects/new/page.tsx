import { AdminShell } from '@/components/dashboard/AdminShell';
import { requireAdmin } from '@/lib/admin';
import Link from 'next/link';

export default async function NewProjectPage() {
  await requireAdmin();

  return (
    <AdminShell>
      <div className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-accent/80">New project</p>
            <h1 className="text-3xl font-semibold text-white">Create a new project</h1>
          </div>
          <Link
            href="/dashboard/projects"
            className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-accent hover:text-accent"
          >
            Back to list
          </Link>
        </div>

        <form action="/api/projects" method="post" className="mt-8 grid gap-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm text-muted">
              Project title
              <input name="title" required className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent" />
            </label>
            <label className="grid gap-2 text-sm text-muted">
              Category
              <input name="category" required className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent" />
            </label>
          </div>

          <label className="grid gap-2 text-sm text-muted">
            Description
            <textarea name="description" rows={5} required className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent" />
          </label>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="grid gap-2 text-sm text-muted">
              Status
              <input name="status" defaultValue="Live" className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent" />
            </label>
            <label className="grid gap-2 text-sm text-muted">
              GitHub URL
              <input name="github" type="url" className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent" />
            </label>
            <label className="grid gap-2 text-sm text-muted">
              Live demo URL
              <input name="demo" type="url" className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent" />
            </label>
          </div>

          <label className="grid gap-2 text-sm text-muted">
            Technologies (comma separated)
            <input name="technologies" required className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent" />
          </label>

          <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent/90">
            Create project
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
