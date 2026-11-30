import { navigateTo, navigateToSection } from '../routes';
import SocialBar from './SocialBar';
import { useTheme } from '../context/ThemeContext';
import { facts } from '../data/facts';

const links = [
  { label: 'Home', type: 'section', target: 'home' },
  { label: 'Work', type: 'section', target: 'selected-work' },
  { label: 'Approach', type: 'section', target: 'capabilities' },
  { label: 'About', type: 'section', target: 'about' },
  { label: 'Writing', type: 'section', target: 'writing' },
  { label: 'Contact', type: 'section', target: 'contact' },
];

export default function Footer() {
  const { isDark } = useTheme();
  const accent = isDark ? '#FFFFFF' : '#2563EB';

  const go = (link) => {
    if (link.type === 'route') {
      navigateTo(link.target);
      return;
    }

    navigateToSection(link.target);
  };

  const hrefFor = (link) => (link.type === 'route' ? link.target : `/#${link.target}`);

  return (
    <footer
      className="py-10 px-6 md:px-14"
      style={{
        borderTop: isDark ? '1px solid rgba(255,255,255,0.16)' : '1px solid rgba(0,0,0,0.08)',
        background: 'var(--bg-primary)',
        contentVisibility: 'auto',
        containIntrinsicSize: 'auto 220px',
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <a
          href="/"
          aria-label={`${facts.name}, home`}
          className="font-title text-xl tracking-[.3em] cursor-pointer"
          style={{ fontFamily: "'Bebas Neue',sans-serif", color: isDark ? '#FFFFFF' : '#111827' }}
          onClick={(e) => {
            e.preventDefault();
            go(links[0]);
          }}
        >
          ANISHA.
        </a>

        <div className="flex flex-wrap justify-center gap-6">
          {links.map((l) => (
            <a
              key={l.label}
              href={hrefFor(l)}
              onClick={(e) => {
                e.preventDefault();
                go(l);
              }}
              className="font-body text-xs tracking-widest uppercase transition-colors"
              style={{ color: isDark ? 'rgba(255,255,255,0.6)' : '#4B5563' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = accent)}
              onMouseLeave={(e) => (e.currentTarget.style.color = isDark ? 'rgba(255,255,255,0.6)' : '#4B5563')}
            >
              {l.label}
            </a>
          ))}
        </div>

        <SocialBar size="sm" />
      </div>
      <div
        className="max-w-7xl mx-auto mt-6 pt-6"
        style={{ borderTop: isDark ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(0,0,0,0.06)' }}
      >
        <p
          className="font-body text-xs text-center"
          style={{ color: isDark ? 'rgba(255,255,255,0.6)' : '#6B7280', letterSpacing: '.1em' }}
        >
          © 2026 {facts.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
