import { AdminShell } from '@/components/dashboard/AdminShell';
import { requireAdmin } from '@/lib/admin';
import Link from 'next/link';

export default async function NewBlogPostPage() {
  await requireAdmin();

  return (
    <AdminShell>
      <div className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-accent/80">Blog post</p>
            <h1 className="text-3xl font-semibold text-white">Create a new post</h1>
          </div>
          <Link
            href="/dashboard/blog"
            className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-accent hover:text-accent"
          >
            Back to blog
          </Link>
        </div>

        <form action="/api/blog" method="post" className="mt-8 grid gap-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm text-muted">
              Title
              <input name="title" required className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent" />
            </label>
            <label className="grid gap-2 text-sm text-muted">
              Slug
              <input name="slug" className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent" />
            </label>
          </div>

          <label className="grid gap-2 text-sm text-muted">
            Summary
            <textarea name="summary" rows={4} required className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent" />
          </label>

          <label className="grid gap-2 text-sm text-muted">
            Content
            <textarea name="content" rows={8} required className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent" />
          </label>

          <label className="inline-flex items-center gap-3 text-sm text-muted">
            <input name="published" type="checkbox" className="h-4 w-4 rounded border-white/10 bg-white/5 text-accent focus:ring-accent" />
            Publish immediately
          </label>

          <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent/90">
            Save post
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
