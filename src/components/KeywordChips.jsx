import { useEffect, useRef, useState } from 'react';

// Reusable dark keyword-chip grid with a white highlight that cycles across the
// chips. Chip look matches the site's existing chips (the Skills terminal tags:
// #232323 border, faint dark fill, mono, gray text). Honors prefers-reduced-motion
// by rendering the chips statically (no cycling highlight).

const MONO = "'JetBrains Mono','SF Mono',monospace";

export default function KeywordChips({ items, intervalMs = 1400 }) {
  const [active, setActive] = useState(-1);

  const rootRef = useRef(null);

  // The highlight only cycles while the pointer is over the chips; otherwise
  // they sit still. Never with reduced motion.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !items || items.length === 0) return undefined;

    let id;

    const start = () => {
      if (id || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      setActive(0);
      id = setInterval(() => {
        setActive(prev => (prev + 1) % items.length);
      }, intervalMs);
    };

    const stop = () => {
      if (id) clearInterval(id);
      id = undefined;
      setActive(-1);
    };

    el.addEventListener('pointerenter', start);
    el.addEventListener('pointerleave', stop);
    return () => {
      stop();
      el.removeEventListener('pointerenter', start);
      el.removeEventListener('pointerleave', stop);
    };
  }, [items, intervalMs]);

  return (
    <div ref={rootRef} className="flex flex-wrap gap-2.5">
      {items.map((label, i) => {
        const on = i === active;
        return (
          <span
            key={label}
            style={{
              fontFamily: MONO,
              fontSize: 11,
              letterSpacing: '0.02em',
              whiteSpace: 'nowrap',
              padding: '5px 11px',
              borderRadius: 5,
              border: `1px solid ${on ? '#FFFFFF' : '#232323'}`,
              background: on ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.02)',
              color: on ? '#FFFFFF' : '#9CA3AF',
              boxShadow: on ? '0 0 14px rgba(255,255,255,0.22)' : 'none',
              transition: 'background 0.3s ease, border-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease',
            }}
          >
            {label}
          </span>
        );
      })}
    </div>
  );
}
