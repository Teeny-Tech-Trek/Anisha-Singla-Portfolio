import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { facts } from '../data/facts';

export default function AvailabilityBanner() {
  const rootRef = useRef(null);
  const { isDark } = useTheme();

  // Hero.jsx reserves exactly this much space below the fold so the banner
  // is never cut off — measured for real (font wrap varies a lot by
  // viewport: ~2 lines on desktop, ~6-7 wrapped lines on a narrow phone),
  // not guessed from font-metric math, since that guess was wrong before.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof ResizeObserver === 'undefined') {
      return undefined;
    }

    const setHeightVar = () => {
      document.documentElement.style.setProperty('--availability-banner-h', `${el.offsetHeight}px`);
    };

    setHeightVar();
    const observer = new ResizeObserver(setHeightVar);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      id="availability"
      ref={rootRef}
      style={{
        background: '#072450',
        borderTop: isDark ? '1px solid rgba(255,255,255,0.28)' : '1px solid rgba(255,255,255,0.15)',
        borderBottom: isDark ? '1px solid rgba(255,255,255,0.28)' : '1px solid rgba(255,255,255,0.15)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-14 py-4 md:py-5">
        <p
          className="font-body text-center"
          style={{
            color: '#FFFFFF',
            fontSize: 'clamp(1rem, 1.4vw, 1.05rem)',
            fontWeight: 500,
            lineHeight: 1.6,
            letterSpacing: '0.01em',
          }}
        >
          {facts.availability} · {facts.workAuth} ·{' '}
          <a
            href={`mailto:${facts.email}`}
            style={{
              color: isDark ? '#FFFFFF' : '#60A5FA',
              fontWeight: 700,
              textDecoration: 'underline',
              textUnderlineOffset: '2px',
            }}
          >
            {facts.email}
          </a>
        </p>
      </div>
    </div>
  );
}
