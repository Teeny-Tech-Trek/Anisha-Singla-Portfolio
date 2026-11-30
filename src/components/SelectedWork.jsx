import { selectedWork } from '../data/selectedWorkData';
import { useRef } from 'react';
import { navigateTo, ROUTES } from '../routes';
import { useReveal } from '../hooks/useGsap';

const LABEL_STYLE = {
  fontFamily: "'DM Sans', sans-serif",
  fontSize: '10px',
  fontWeight: 700,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: 'var(--text-primary)',
  marginBottom: '4px',
};

const TEXT_STYLE = {
  fontFamily: "'DM Sans', sans-serif",
  fontSize: '16px',
  lineHeight: 1.6,
  color: 'var(--text-secondary)',
  fontWeight: 400,
};

function WorkCard({ w }) {
  return (
    <div
      data-reveal
      className="h-full flex flex-col p-7"
      style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderTop: '2px solid var(--border-gold)' }}
    >
      <h3
        className="mb-4"
        style={{ color: 'var(--text-primary)', fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.6rem', letterSpacing: '.03em', lineHeight: 1.05 }}
      >
        {w.title}
      </h3>

      {w.summary && (
        <div className="mb-5 flex-1">
          <p style={TEXT_STYLE}>{w.summary}</p>
        </div>
      )}

      {w.problem && (
        <div className="mb-4">
          <p style={LABEL_STYLE}>Problem</p>
          <p style={TEXT_STYLE}>{w.problem}</p>
        </div>
      )}

      {w.approach && (
        <div className="mb-4">
          <p style={LABEL_STYLE}>Approach</p>
          <p style={TEXT_STYLE}>{w.approach}</p>
        </div>
      )}

      {w.outcome && (
        <div className="mb-5 flex-1">
          <p style={LABEL_STYLE}>Outcome</p>
          <p className="font-body" style={{ ...TEXT_STYLE, color: 'var(--text-primary)', fontWeight: 500 }}>{w.outcome}</p>
        </div>
      )}

      <button
        type="button"
        onClick={() => navigateTo(`${ROUTES.CASE_STUDIES}/${w.slug}`)}
        className="font-body text-xs tracking-widest uppercase self-start flex items-center"
        style={{ color: 'var(--text-primary)', background: 'transparent', border: 'none', cursor: 'pointer', minHeight: '44px', borderTop: '1px solid var(--border-subtle)', width: '100%', textAlign: 'left' }}
      >
        Read full case study →
      </button>
    </div>
  );
}

export default function SelectedWork() {
  const scope = useRef(null);
  useReveal(scope);

  return (
    <section ref={scope} id="selected-work" className="py-20 md:py-28 px-6 md:px-14" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-7xl mx-auto">
        <p className="section-label">01 / Case Studies</p>
        <h2 className="section-title mb-6" style={{ color: 'var(--text-primary)' }}>Case Studies</h2>
        <p
          className="font-body text-base leading-relaxed mb-14"
          style={{ color: 'var(--text-secondary)', fontWeight: 400, maxWidth: '640px' }}
        >
          Three case studies, each broken down by problem, approach and outcome.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {selectedWork.map(w => (
            <WorkCard key={w.slug} w={w} />
          ))}
        </div>
      </div>
    </section>
  );
}
