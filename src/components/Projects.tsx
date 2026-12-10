import { ArrowRight, Layers } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { projects } from '../data/profile';

export default function Projects() {
  const [featured, ...others] = projects;

  return (
    <section id="projects" className="section bg-navy text-ivory">
      <div className="wrap">
        <SectionHeading
          light
          label="Selected projects"
          title="Work that shows how I test, and what I've built with"
          intro="The first is my current QA work; the others are applications listed in my CV with the technology each used."
        />

        {/* Featured project */}
        <article className="border border-gold/40 bg-navy-deep">
          <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
            <div>
              <p className="text-sm text-gold-light">{featured.context}</p>
              <h3 className="mt-3 text-3xl leading-tight sm:text-[2.1rem]">{featured.name}</h3>
              <p className="mt-5 leading-relaxed text-ivory/80">{featured.overview}</p>

              <dl className="mt-8 space-y-6">
                <div>
                  <dt className="text-sm font-medium text-gold-light">Objective</dt>
                  <dd className="mt-1.5 leading-relaxed text-ivory/75">{featured.objective}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gold-light">My role</dt>
                  <dd className="mt-1.5 leading-relaxed text-ivory/75">{featured.role}</dd>
                </div>
              </dl>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gold-light">What I did</h4>
              <ul className="mt-4 space-y-4">
                {featured.work?.map((w) => (
                  <li key={w} className="flex gap-3 border-t border-ivory/10 pt-4 text-[15px] leading-relaxed text-ivory/85">
                    <span className="mt-2.5 h-px w-3 shrink-0 bg-gold" aria-hidden />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* How a result is verified, end to end */}
          {featured.workflow && (
            <div className="border-t border-gold/25 px-6 py-7 sm:px-10">
              <p className="mb-4 flex items-center gap-2 text-sm text-gold-light">
                <Layers size={16} /> How each result is verified
              </p>
              <ol className="flex flex-wrap items-center gap-x-3 gap-y-3">
                {featured.workflow.map((step, i) => (
                  <li key={step} className="flex items-center gap-3">
                    <span className="border border-ivory/25 px-3 py-2 text-sm text-ivory/90">{step}</span>
                    {i < featured.workflow!.length - 1 && <ArrowRight size={16} className="text-gold" aria-hidden />}
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="flex flex-wrap gap-2 border-t border-gold/25 px-6 py-6 sm:px-10">
            {featured.tech.map((t) => (
              <span key={t} className="border border-gold/40 px-2.5 py-1 text-xs text-gold-light">{t}</span>
            ))}
          </div>
        </article>

        {/* Other projects */}
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {others.map((p) => (
            <article key={p.name} className="group flex flex-col border border-ivory/15 p-6 transition-colors duration-300 hover:border-gold/60 sm:p-8">
              <p className="text-sm text-gold-light">{p.context}</p>
              <h3 className="mt-3 text-2xl leading-snug">{p.name}</h3>
              <p className="mt-4 leading-relaxed text-ivory/75">{p.overview}</p>
              {p.work && (
                <>
                  <h4 className="mt-6 text-sm font-medium text-gold-light">Key features</h4>
                  <ul className="mt-3 space-y-2">
                    {p.work.map((w) => (
                      <li key={w} className="flex gap-3 text-[15px] text-ivory/80">
                        <span className="mt-2.5 h-px w-3 shrink-0 bg-gold" aria-hidden />
                        {w}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <h4 className="mt-6 text-sm font-medium text-gold-light">Technology</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="border border-gold/40 px-2.5 py-1 text-xs text-gold-light">{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
