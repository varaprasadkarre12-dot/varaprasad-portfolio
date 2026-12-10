import { Linkedin, Mail, Github } from 'lucide-react';
import { profile, nav } from '../data/profile';

export default function Footer() {
  return (
    <footer className="bg-navy text-ivory/70">
      <div className="wrap grid gap-8 border-t border-gold/30 py-12 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <div>
          <p className="font-display text-2xl text-ivory">{profile.name}</p>
          <p className="mt-1 text-sm">{profile.role} · {profile.location}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="hover:text-gold">{n.label}</a>
          ))}
          <span className="hidden h-4 w-px bg-ivory/20 sm:block" aria-hidden />
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-gold"><Mail size={18} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-gold"><Linkedin size={18} /></a>
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-gold"><Github size={18} /></a>
          )}
        </div>
      </div>
      <div className="wrap border-t border-ivory/10 py-5 text-xs text-ivory/50">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </div>
    </footer>
  );
}
