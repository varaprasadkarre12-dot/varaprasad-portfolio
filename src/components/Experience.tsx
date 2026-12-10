import { CheckCircle2 } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { experience } from '../data/profile';

export default function Experience() {
  const [current, ...previous] = experience;

  return (
    <section id="experience" className="section border-t border-navy/10 bg-white">
      <div className="wrap">
        <SectionHeading
          label="Professional experience"
          title="From database support to product quality"
          intro="Three roles, each building on the last: application support, database operations, and now product QA for AI-driven workflows."
        />

        {/* Current role, given the most space */}
        <article className="grid gap-10 border border-navy/10 bg-ivory p-6 sm:p-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-14">
          <div>
            <span className="inline-flex items-center gap-2 bg-navy px-3 py-1 text-xs font-medium text-gold-light">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Current role
            </span>
            <h3 className="mt-5 text-3xl leading-tight text-navy">{current.title}</h3>
            <p className="mt-2 text-lg text-charcoal/80">{current.company}</p>
            <p className="mt-1 text-sm text-gold">{current.period}</p>
            <p className="mt-6 leading-relaxed text-charcoal/75">{current.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {current.tools.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {current.points.map((p) => (
              <li key={p} className="flex gap-3 border-t border-gold/40 pt-4 text-[15px] leading-relaxed text-charcoal/85">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-gold" strokeWidth={1.7} />
                {p}
              </li>
            ))}
          </ul>
        </article>

        {/* Earlier roles as a timeline */}
        <ol className="relative mt-14 border-l border-gold/50 pl-8 sm:pl-12">
          {previous.map((r) => (
            <li key={r.company} className="relative pb-12 last:pb-0">
              <span className="absolute -left-[37px] top-2 h-2.5 w-2.5 rotate-45 border border-gold bg-white sm:-left-[53px]" aria-hidden />
              <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-14">
                <div>
                  <p className="text-sm text-gold">{r.period}</p>
                  <h3 className="mt-2 text-2xl leading-snug text-navy">{r.title}</h3>
                  <p className="mt-1 text-charcoal/80">{r.company}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {r.tools.map((t) => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
                <ul className="space-y-3">
                  {r.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-charcoal/80">
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-gold" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
