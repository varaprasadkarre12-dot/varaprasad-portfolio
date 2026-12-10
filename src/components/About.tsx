import { BadgeCheck, Briefcase, Target } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { summary, profile, experience } from '../data/profile';

export default function About() {
  const [current, ...previous] = experience;
  const cards = [
    {
      icon: Briefcase,
      title: 'Now',
      text: `${current.title} at ${current.company} since ${current.period.split(' – ')[0]}, responsible for test design, AI automation testing, UI and API validation, data checks, defect investigation and release sign-off for AI-assisted workflows.`,
    },
    {
      icon: BadgeCheck,
      title: 'Before',
      text: previous.map((r) => `${r.title} at ${r.company}`).join('; ') + ': database operations, SQL troubleshooting and application support across development, test and production.',
    },
    {
      icon: Target,
      title: 'Focus',
      text: 'Cross-system workflow validation, evidence-based defect reports, and automation with Playwright and TypeScript that keeps regressions out of releases.',
    },
  ];

  return (
    <section id="about" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <SectionHeading label="About me" title="Quality engineering grounded in data, logs and real user journeys" />
          <p className="text-[17px] leading-[1.75] text-charcoal/85">{summary}</p>
          <p className="mt-5 text-[17px] leading-[1.75] text-charcoal/85">
            Before QA, I worked in database support and application support, which is why I check what the systems
            actually recorded, not only what the screen shows. I'm based in {profile.location}.
          </p>
        </div>
        <ul className="grid content-start gap-px border border-navy/10 bg-navy/10">
          {cards.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-5 bg-white p-6 sm:p-7">
              <Icon className="mt-1 shrink-0 text-gold" size={22} strokeWidth={1.6} />
              <div>
                <h3 className="text-xl text-navy">{title}</h3>
                <p className="mt-2 leading-relaxed text-charcoal/75">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
