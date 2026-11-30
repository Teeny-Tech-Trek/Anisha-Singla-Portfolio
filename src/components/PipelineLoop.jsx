import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ACCENT } from '../data/theme';
import { prefersReducedMotion } from '../utils/motion';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_STAGES = ['Discover', 'Specify', 'Design', 'Evaluate', 'Sign off'];

// A looping diagram written in code: a token moves through five stages and each
// one lights up as it arrives. Pass `stages` to show a case study's own five.
// With reduced motion it is a plain, static diagram.
export default function PipelineLoop({ stages = DEFAULT_STAGES, className = '' }) {
  const root = useRef();

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const tl = gsap.timeline({
      repeat: -1,
      repeatDelay: 1,
      scrollTrigger: { trigger: root.current, start: 'top 80%', toggleActions: 'play pause resume pause' },
    });
    stages.forEach((_, i) => {
      tl.to('.token', { x: i * 150, duration: 0.7, ease: 'power2.inOut' })
        .to(`.stage-${i}`, { fillOpacity: 0.25, duration: 0.25 }, '<0.4');
    });
    tl.to('.stage', { fillOpacity: 0, duration: 0.4 }, '+=0.8').set('.token', { x: 0 });
  }, { scope: root, dependencies: [stages] });

  return (
    // Scrolls sideways on narrow phones instead of shrinking the labels.
    <div className={`overflow-x-auto ${className}`} style={{ color: 'var(--text-primary)' }}>
      <svg
        ref={root}
        viewBox="0 0 760 120"
        role="img"
        aria-label={`A requirement moving through five stages: ${stages.join(', ')}`}
        style={{ width: '100%', minWidth: '560px', maxWidth: '860px', display: 'block' }}
      >
        {stages.map((s, i) => (
          <g key={s} transform={`translate(${i * 150 + 10}, 20)`}>
            <rect className={`stage stage-${i}`} width="130" height="56" rx="10" fill={ACCENT} fillOpacity="0" stroke={ACCENT} />
            <text x="65" y="34" textAnchor="middle" fill="currentColor" fontSize="15" fontFamily="'DM Sans', sans-serif">{s}</text>
          </g>
        ))}
        <circle className="token" cx="75" cy="100" r="6" fill={ACCENT} />
      </svg>
    </div>
  );
}
