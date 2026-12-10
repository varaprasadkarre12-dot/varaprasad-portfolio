import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { nav, profile } from '../data/profile';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const solid = scrolled || open;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? 'bg-navy/95 shadow-[0_1px_0_rgba(182,154,98,0.35)] backdrop-blur' : 'bg-transparent'}`}>
      <nav className="wrap flex h-[72px] items-center justify-between" aria-label="Main">
        <a href="#top" className="font-display text-xl text-ivory" onClick={() => setOpen(false)}>
          {profile.name.split(' ')[0]} <span className="text-gold">{profile.name.split(' ').slice(1).join(' ')}</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className={`relative py-2 text-sm transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300 ${
                  active === n.id ? 'text-gold after:scale-x-100' : 'text-ivory/80 after:scale-x-0 hover:text-ivory hover:after:scale-x-100'
                }`}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center text-ivory md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <ul className="wrap border-t border-gold/25 pb-4 md:hidden">
          {nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block py-3 text-ivory/90 hover:text-gold">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
