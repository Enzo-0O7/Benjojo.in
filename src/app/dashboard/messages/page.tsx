import { AdminShell } from '@/components/dashboard/AdminShell';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin';

export default async function DashboardMessagesPage() {
  await requireAdmin();
  const messages = await prisma.contactMessage.findMany({ orderBy: { sentAt: 'desc' } });

  return (
    <AdminShell>
      <div className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-accent/80">Messages</p>
            <h1 className="text-3xl font-semibold text-white">Contact submissions</h1>
          </div>
          <p className="text-sm text-muted">Total messages: {messages.length}</p>
        </div>

        <div className="mt-8 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className="rounded-[1.75rem] border border-white/10 bg-[#0f1118] p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm text-accent/80">{message.email}</p>
                  <h2 className="mt-2 text-xl font-semibold text-white">{message.name}</h2>
                </div>
                <p className="text-sm text-muted">{new Date(message.sentAt).toLocaleString()}</p>
              </div>
              <p className="mt-4 text-sm leading-7 text-muted">{message.message}</p>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
