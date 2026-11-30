import { useRef } from 'react';
import { facts } from '../data/facts';
import { useReveal } from '../hooks/useGsap';
import { useTheme } from '../context/ThemeContext';

export default function Contact() {
  const { isDark } = useTheme();
  const scope = useRef(null);
  useReveal(scope);
  const accent = isDark ? '#FFFFFF' : '#2563EB';

  const linkStyle = {
    color: 'var(--text-primary)',
    border: '1px solid var(--border-gold)',
    background: 'var(--bg-card)',
    minHeight: '48px',
  };
  const linkClass =
    'inline-flex items-center justify-center font-body text-xs font-semibold tracking-widest uppercase px-6 rounded-lg transition-colors duration-200';

  const links = [
    { label: 'LinkedIn', href: facts.linkedin, external: true },
    { label: 'GitHub', href: facts.github, external: true },
    { label: 'Resume', href: facts.resumeFile, external: true },
  ];

  return (
    <section ref={scope} id="contact" className="py-20 md:py-28 px-6 md:px-14" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto">
        <p className="section-label">10 / Contact</p>
        <h2 className="section-title mb-6" style={{ color: 'var(--text-primary)' }}>
          Contact
        </h2>
        <p className="font-body text-lg leading-relaxed mb-10" style={{ color: 'var(--text-secondary)', maxWidth: '640px' }}>
          I am looking for a full-time role in an established delivery team in Toronto. The fastest way to reach me is email.
        </p>

        <div data-reveal className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${facts.email}`}
            className="btn-gold inline-flex items-center justify-center rounded-lg"
            style={{ minHeight: '48px', padding: '0.9rem 1.8rem', ...(isDark ? {} : { background: accent, color: '#FFFFFF' }) }}
          >
            Email {facts.email}
          </a>
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
              style={linkStyle}
            >
              {l.label}
            </a>
          ))}
        </div>

        <p className="font-body text-sm mt-8" style={{ color: 'var(--text-secondary)' }}>
          {facts.workAuth}
        </p>
      </div>
    </section>
  );
}
