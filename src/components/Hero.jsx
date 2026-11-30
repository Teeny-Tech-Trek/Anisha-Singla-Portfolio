import { scrollToSection } from '../routes';
import { facts } from '../data/facts';
import { ACCENT } from '../data/theme';
import Stat from './Stat';
import Hero3D from './three/Hero3D';

// The hero keeps the site's navy in both themes, so the transparent navbar on
// top of it always has the same contrast.
const BG = '#072450';

const CSS = `
  .hero-shell {
    position: relative;
    min-height: 100vh;
    min-height: 100svh;
    width: 100%;
    max-width: 100%;
    overflow: hidden;
    display: flex;
    align-items: center;
    background: ${BG};
    color: #FFFFFF;
  }
  .hero-shell::before {
    content: '';
    position: absolute; inset: 0; pointer-events: none;
    background:
      radial-gradient(60% 55% at 78% 45%, rgba(59,130,246,0.20) 0%, transparent 70%),
      radial-gradient(45% 40% at 8% 90%, rgba(255,255,255,0.05) 0%, transparent 70%);
  }
  .hero-inner {
    position: relative; z-index: 1;
    width: 100%; max-width: 80rem; margin: 0 auto;
    padding: 6.5rem 3.5rem 3rem;
    display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    align-items: center; gap: 3rem;
  }
  .hero-copy { min-width: 0; }
  .hero-eyebrow {
    margin: 0;
    font-family: 'DM Sans', sans-serif;
    font-size: clamp(0.7rem, 0.95vw, 0.82rem);
    font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase;
    color: rgba(255,255,255,0.88);
  }
  .hero-title {
    margin: 0.9rem 0 0;
    font-family: 'Bebas Neue', sans-serif;
    font-weight: 400;
    font-size: clamp(2.6rem, 5.2vw, 4.9rem);
    line-height: 0.98; letter-spacing: 0.02em;
    color: #FFFFFF;
    text-wrap: balance;
  }
  .hero-lede {
    margin: 1.2rem 0 0; max-width: 38rem;
    font-family: 'DM Sans', sans-serif;
    font-size: clamp(1rem, 1.25vw, 1.12rem);
    line-height: 1.65; font-weight: 400;
    color: rgba(255,255,255,0.86);
  }
  .hero-stats {
    display: flex; flex-wrap: wrap; gap: 1.2rem 2.2rem;
    margin-top: 1.6rem; padding-top: 1.3rem;
    border-top: 1px solid rgba(255,255,255,0.28);
  }
  .hero-stat { min-width: 4.5rem; }
  .hero-stat-value {
    display: block;
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(2rem, 2.8vw, 2.8rem);
    line-height: 1; color: #FFFFFF;
    font-variant-numeric: tabular-nums;
  }
  .hero-stat-label {
    margin: 0.35rem 0 0; max-width: 7.5rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.78rem; line-height: 1.3; font-weight: 500;
    color: rgba(255,255,255,0.8);
  }
  .hero-actions { display: flex; flex-wrap: wrap; gap: 0.8rem; margin-top: 1.7rem; }
  .hero-button {
    display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
    min-height: 48px; padding: 0.8rem 1.6rem; box-sizing: border-box;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.74rem; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase;
    border-radius: 10px; cursor: pointer; text-decoration: none;
    transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease, border-color 0.25s ease;
  }
  .hero-button:hover { transform: translateY(-3px); }
  .hero-button:focus-visible { outline: 2px solid #FFFFFF; outline-offset: 3px; }
  .hero-button.primary { background: ${ACCENT}; color: #FFFFFF; border: 1px solid ${ACCENT}; }
  .hero-button.primary:hover { background: #FFFFFF; color: ${BG}; border-color: #FFFFFF; }
  .hero-button.ghost { background: rgba(255,255,255,0.1); color: #FFFFFF; border: 1.5px solid rgba(255,255,255,0.85); }
  .hero-button.ghost:hover { background: #FFFFFF; color: ${BG}; }
  .hero-badge {
    display: inline-flex; align-items: center; gap: 0.6rem;
    margin: 1.4rem 0 0; padding: 0.5rem 0.95rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.8rem; font-weight: 500; line-height: 1.4;
    color: rgba(255,255,255,0.92);
    background: rgba(255,255,255,0.1);
    border: 1px solid rgba(255,255,255,0.28);
    border-radius: 999px;
  }
  .hero-badge-dot { flex: none; width: 8px; height: 8px; border-radius: 50%; background: ${ACCENT}; }
  .hero-visual { width: 100%; max-width: 34rem; justify-self: end; }
  /* The scene can be dragged to spin it; vertical swipes still scroll the page. */
  .hero-visual canvas { cursor: grab; touch-action: pan-y; }
  .hero-visual canvas.is-dragging { cursor: grabbing; }

  @media (prefers-reduced-motion: reduce) {
    .hero-button { transition: none; }
    .hero-button:hover { transform: none; }
  }
  @media (max-width: 1023px) {
    .hero-inner { padding: 6rem 2rem 2.5rem; gap: 2rem; }
  }
  @media (max-width: 767px) {
    .hero-shell { align-items: flex-start; }
    .hero-inner { grid-template-columns: minmax(0, 1fr); padding: 5.75rem 1.25rem 2.5rem; gap: 1.5rem; }
    .hero-title { font-size: clamp(2.35rem, 11.5vw, 3.1rem); }
    .hero-stats { gap: 1rem 1.1rem; justify-content: space-between; }
    .hero-stat { min-width: 0; flex: 1 1 0; }
    .hero-stat-label { font-size: 0.7rem; }
    .hero-actions { flex-direction: column; }
    .hero-button { width: 100%; }
    .hero-badge { border-radius: 14px; align-items: flex-start; }
    .hero-badge-dot { margin-top: 0.4rem; }
    .hero-visual { max-width: 20rem; justify-self: center; }
  }
`;

export default function Hero() {
  return (
    <>
      <style>{CSS}</style>
      <section id="home" className="hero-shell">
        <div className="hero-inner">
          {/* Text first in the DOM, so it renders before the 3D scene loads. */}
          <div className="hero-copy">
            <p className="hero-eyebrow">{facts.headline} · Toronto</p>
            <h1 className="hero-title">{facts.valueLine}</h1>
            <p className="hero-lede">{facts.heroParagraph}</p>

            <div className="hero-stats">
              {facts.stats.map((s) => (
                <Stat
                  key={s.label}
                  value={s.value}
                  label={s.label}
                  className="hero-stat"
                  valueClassName="hero-stat-value"
                  labelClassName="hero-stat-label"
                />
              ))}
            </div>

            <div className="hero-actions">
              <a
                className="hero-button primary"
                href="/#selected-work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('selected-work');
                }}
              >
                See the work
              </a>
              <a className="hero-button ghost" href={facts.resumeFile} download>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download resume
              </a>
            </div>

            <p className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true" />
              <span>{facts.availability} · {facts.workAuth}</span>
            </p>
          </div>

          <div className="hero-visual">
            <Hero3D />
          </div>
        </div>
      </section>
    </>
  );
}
