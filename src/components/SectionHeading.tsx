type Props = { label: string; title: string; intro?: string; light?: boolean };

/** Section title with the thin gold rule used across the site. */
export default function SectionHeading({ label, title, intro, light }: Props) {
  return (
    <header className="mb-12 max-w-2xl sm:mb-16">
      <div className="mb-5 flex items-center gap-4">
        <span className="rule" />
        <span className={`text-sm font-medium ${light ? 'text-gold-light' : 'text-gold'}`}>{label}</span>
      </div>
      <h2 className={`text-3xl leading-tight sm:text-[2.6rem] ${light ? 'text-ivory' : 'text-navy'}`}>{title}</h2>
      {intro && <p className={`mt-5 text-[17px] leading-relaxed ${light ? 'text-ivory/75' : 'text-charcoal/75'}`}>{intro}</p>}
    </header>
  );
}
