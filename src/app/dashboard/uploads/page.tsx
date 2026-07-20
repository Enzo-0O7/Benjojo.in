import { AdminShell } from '@/components/dashboard/AdminShell';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin';

export default async function DashboardUploadsPage() {
  await requireAdmin();
  const uploads = await prisma.upload.findMany({ orderBy: { uploadedAt: 'desc' } });

  return (
    <AdminShell>
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-accent/80">Uploads</p>
              <h1 className="text-3xl font-semibold text-white">Manage file assets</h1>
            </div>
            <div className="rounded-3xl bg-[#0f1118] px-5 py-3 text-sm text-muted">Stored metadata only</div>
          </div>

          <form action="/api/uploads" method="post" encType="multipart/form-data" className="mt-8 space-y-6">
            <label className="grid gap-2 text-sm text-muted">
              File
              <input type="file" name="file" required className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent" />
            </label>
            <label className="grid gap-2 text-sm text-muted">
              Type
              <select name="type" className="rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-white outline-none focus:border-accent">
                <option value="Resume">Resume</option>
                <option value="Image">Image</option>
                <option value="Asset">Asset</option>
              </select>
            </label>
            <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent/90">
              Upload file
            </button>
          </form>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
          <p className="text-sm uppercase tracking-[0.24em] text-accent/80">Recent uploads</p>
          <div className="mt-6 space-y-4">
            {uploads.map((upload) => (
              <div key={upload.id} className="rounded-3xl border border-white/10 bg-[#0f1118] p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted">{upload.type}</p>
                    <p className="mt-2 text-base font-semibold text-white">{upload.fileName}</p>
                  </div>
                  <a href={upload.url} target="_blank" rel="noreferrer" className="text-sm font-semibold text-accent transition hover:text-white">
                    View
                  </a>
                </div>
                <p className="mt-3 text-sm leading-6 text-muted">Uploaded on {new Date(upload.uploadedAt).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
