import { useState, type FormEvent } from 'react';
import { Mail, Phone, Linkedin, MapPin, Github, Copy, Check, Send } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { profile } from '../data/profile';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [opened, setOpened] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError(`Copy isn't available here. The address is ${profile.email}.`);
    }
  };

  // No server: the form drafts an email in the visitor's own mail app.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') || '').trim();
    const from = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (!name || !from || !message) {
      setError('Please fill in your name, email and message.');
      return;
    }
    setError('');
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${from}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  const rows = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phoneHref}` },
    { icon: Linkedin, label: 'LinkedIn', value: profile.linkedinLabel, href: profile.linkedin, external: true },
    ...(profile.github ? [{ icon: Github, label: 'GitHub', value: profile.github.replace(/^https?:\/\//, ''), href: profile.github, external: true }] : []),
    { icon: MapPin, label: 'Location', value: profile.location },
  ];

  return (
    <section id="contact" className="section border-t border-navy/10 bg-white">
      <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
        <div>
          <SectionHeading
            label="Contact"
            title="Let's talk about your Product needs"
            intro="Open to conversations with recruiters, hiring managers and engineering teams. Email is the quickest way to reach me."
          />
          <ul className="divide-y divide-navy/10 border-y border-navy/10">
            {rows.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label} className="flex items-center gap-4 py-4">
                <Icon size={20} strokeWidth={1.6} className="shrink-0 text-gold" />
                <div className="min-w-0">
                  <p className="text-xs text-charcoal/55">{label}</p>
                  {href ? (
                    <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} className="break-words text-navy hover:text-gold">
                      {value}
                    </a>
                  ) : (
                    <p className="text-navy">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <button type="button" onClick={copyEmail} className="btn mt-6 border border-navy/20 text-navy hover:border-gold">
            {copied ? <Check size={16} className="text-gold" /> : <Copy size={16} />}
            {copied ? 'Email copied' : 'Copy email address'}
          </button>
        </div>

        <form onSubmit={onSubmit} noValidate className="border border-navy/10 bg-ivory p-6 sm:p-10">
          <h3 className="text-2xl text-navy">Send a message</h3>
          <p className="mt-2 text-sm text-charcoal/65">This opens your email app with the message ready to send.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <label className="block" htmlFor="contact-name">
              <span className="mb-2 block text-sm text-charcoal/80">Your name</span>
              <input id="contact-name" name="name" autoComplete="name" required className="field" />
            </label>
            <label className="block" htmlFor="contact-email">
              <span className="mb-2 block text-sm text-charcoal/80">Your email</span>
              <input id="contact-email" name="email" type="email" autoComplete="email" required className="field" />
            </label>
          </div>
          <label className="mt-5 block" htmlFor="contact-message">
            <span className="mb-2 block text-sm text-charcoal/80">Message</span>
            <textarea id="contact-message" name="message" rows={6} required className="field resize-y" placeholder="A role, a project, or a question" />
          </label>
          {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
          {opened && !error && (
            <p className="mt-4 text-sm text-charcoal/70">
              Your email app should now be open with the message. If it didn't open, write to {profile.email}.
            </p>
          )}
          <button type="submit" className="btn-navy mt-6 w-full sm:w-auto">
            <Send size={16} /> Draft email
          </button>
        </form>
      </div>
    </section>
  );
}
