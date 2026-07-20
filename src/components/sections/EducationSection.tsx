import { SectionHeading } from '@/components/layout/SectionHeading';

export function EducationSection() {
  return (
    <section id="education" className="container border-t border-white/10 py-24 sm:py-28">
      <SectionHeading
        eyebrow="Education"
        title="Academic foundations that support design, strategy, and product thinking."
        description="A compact overview of the education path that informs my approach to building communities and digital experiences."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        <article className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
          <p className="text-sm uppercase tracking-[0.24em] text-accent/80">Degree</p>
          <h3 className="mt-4 text-2xl font-semibold text-white">Bachelor of Business Administration</h3>
          <p className="mt-4 text-sm leading-7 text-muted">NMIMS Hyderabad — focused on business strategy, entrepreneurship, and digital product growth.</p>
        </article>

        <article className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
          <p className="text-sm uppercase tracking-[0.24em] text-accent/80">Key courses</p>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-muted">
            <li>• Digital marketing and community engagement</li>
            <li>• Product strategy and launch planning</li>
            <li>• Business analytics and growth measurement</li>
          </ul>
        </article>

        <article className="rounded-[2rem] border border-white/10 bg-surface p-8 shadow-surface">
          <p className="text-sm uppercase tracking-[0.24em] text-accent/80">Learning focus</p>
          <p className="mt-4 text-sm leading-7 text-muted">Combining business acumen with product thinking to build experiences that are meaningful, measurable, and beautifully executed.</p>
        </article>
      </div>
    </section>
  );
}
