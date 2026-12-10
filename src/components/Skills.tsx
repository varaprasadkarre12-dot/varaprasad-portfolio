import { ClipboardCheck, Code2, Database, GitBranch, Wrench, Cloud } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { skillGroups, type SkillGroup } from '../data/profile';

const icons: Record<SkillGroup['icon'], typeof Code2> = {
  test: ClipboardCheck,
  code: Code2,
  data: Database,
  flow: GitBranch,
  tools: Wrench,
  cloud: Cloud,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHeading
          label="Technical skills"
          title="Testing depth, backed by data and automation"
          intro="Grouped as they appear in my CV, from test types to the platforms I investigate issues on."
        />
        <div className="grid gap-px border border-navy/10 bg-navy/10 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g) => {
            const Icon = icons[g.icon];
            return (
              <div key={g.name} className="group bg-white p-7 transition-colors duration-300 hover:bg-ivory">
                <div className="flex items-center gap-3">
                  <Icon size={22} strokeWidth={1.6} className="text-gold" />
                  <h3 className="text-xl text-navy">{g.name}</h3>
                </div>
                <div className="my-5 h-px w-10 bg-gold/60 transition-all duration-300 group-hover:w-20" />
                <ul className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <li key={s} className="tag">{s}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
