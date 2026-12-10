import { motion } from 'framer-motion';
import { Download, Mail, MapPin, Linkedin, Github } from 'lucide-react';
import { profile, highlights } from '../data/profile';

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section id="top" className="relative bg-navy text-ivory">
      <div className="wrap grid items-center gap-12 pb-16 pt-28 sm:pt-32 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16 lg:pb-24 lg:pt-36">
        <div className="order-2 lg:order-1">
          <motion.p {...rise(0)} className="mb-6 flex items-center gap-4 text-sm text-gold-light">
            <span className="rule" />
            {profile.role} at {profile.company}
          </motion.p>

          <motion.h1 {...rise(0.08)} className="text-[2.75rem] leading-[1.05] sm:text-6xl lg:text-[4.25rem]">
            {profile.name}
          </motion.h1>

          <motion.p {...rise(0.16)} className="mt-5 text-lg text-ivory/90 sm:text-xl">
            {profile.headline}
          </motion.p>

          <motion.p {...rise(0.24)} className="mt-6 max-w-xl text-[17px] leading-relaxed text-ivory/70">
            {profile.intro}
          </motion.p>

          <motion.div {...rise(0.32)} className="mt-9 flex flex-wrap gap-3">
            <a href={profile.cv} download={profile.cvFileName} className="btn-gold">
              <Download size={17} /> Download CV
            </a>
            <a href="#contact" className="btn-line">
              <Mail size={17} /> Contact me
            </a>
          </motion.div>

          <motion.div {...rise(0.4)} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ivory/70">
            <span className="inline-flex items-center gap-2"><MapPin size={16} className="text-gold" />{profile.location}</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-gold">
              <Linkedin size={16} className="text-gold" /> LinkedIn
            </a>
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-gold">
                <Github size={16} className="text-gold" /> GitHub
              </a>
            )}
          </motion.div>
        </div>

        <motion.figure
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="order-1 mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:order-2 lg:max-w-none"
        >
          <div className="relative">
            <div className="absolute -bottom-4 -right-4 left-4 top-4 border border-gold/70" aria-hidden />
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={1254}
              height={1254}
              fetchPriority="high"
              className="relative aspect-[4/5] w-full object-cover object-[4%_50%]"
            />
          </div>
        </motion.figure>
      </div>

      <div className="border-t border-gold/25">
        <dl className="wrap grid grid-cols-1 divide-y divide-ivory/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {highlights.map((h) => (
            <div key={h.label} className="py-6 sm:px-8 sm:first:pl-0">
              <dt className="sr-only">{h.label}</dt>
              <dd className="font-display text-2xl text-gold-light">{h.value}</dd>
              <dd className="mt-1 text-sm text-ivory/65">{h.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
