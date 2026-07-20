import { AdminShell } from '@/components/dashboard/AdminShell';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin';
import Link from 'next/link';

export default async function DashboardBlogPage() {
  await requireAdmin();
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: 'desc' } });

  return (
    <AdminShell>
      <div className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-accent/80">Blog CMS</p>
            <h1 className="text-3xl font-semibold text-white">Manage blog posts</h1>
          </div>
          <Link href="/dashboard/blog/new" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent/90">
            Add post
          </Link>
        </div>

        <div className="mt-8 grid gap-4">
          {posts.map((post) => (
            <div key={post.id} className="rounded-[1.75rem] border border-white/10 bg-[#0f1118] p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-start">
                <div>
                  <h2 className="text-xl font-semibold text-white">{post.title}</h2>
                  <p className="mt-2 text-sm leading-7 text-muted">{post.summary}</p>
                </div>
                <div className="text-sm text-muted">{post.published ? 'Published' : 'Draft'}</div>
              </div>
              <div className="mt-6 flex gap-3">
                <Link href={`/dashboard/blog/${post.id}`} className="text-sm font-semibold text-accent transition hover:text-white">
                  Edit
                </Link>
                <form action={`/api/blog/${post.id}`} method="post" className="inline">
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
