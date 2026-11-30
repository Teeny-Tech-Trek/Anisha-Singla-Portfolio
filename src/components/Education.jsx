import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SECTION_SCROLL_EVENT } from '../routes';
import { useTheme } from '../context/ThemeContext';
import { facts } from '../data/facts';

gsap.registerPlugin(ScrollTrigger);

const DOT_SHADOW_REST =
  '0 0 18px rgba(255,255,255,0.75), 0 0 36px rgba(255,255,255,0.32)';
const DOT_SHADOW_FLASH =
  '0 0 34px rgba(255,255,255,0.95), 0 0 72px rgba(255,255,255,0.68), 0 0 120px rgba(255,255,255,0.38)';

const education = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Engineering',
    institution: 'CGC Jhanjeri',
    location: 'Mohali, India',
    year: '2017 – 2021',
    honours: null,
    index: '01',
  },
  {
    degree: 'Graduate Certificate',
    field: 'Applied AI Solutions Development',
    institution: facts.georgeBrownShort,
    location: 'Toronto, Canada',
    year: '2022 – 2023',
    honours: "Dean's Honour List",
    index: '02',
  },
  {
    degree: 'Graduate Certificate',
    field: 'Project Management',
    institution: facts.georgeBrownShort,
    location: 'Toronto, Canada',
    year: '2023 – 2024',
    honours: "Dean's Honour List",
    index: '03',
  },
  {
    degree: 'Executive Program',
    field: 'Generative & Agentic AI for Business',
    fullField: 'Generative and Agentic AI for Business: Driving Growth and Competitive Advantage',
    institution: 'Rotman School of Management, University of Toronto',
    location: 'Toronto, Canada',
    year: 'Oct 2026 – In progress',
    honours: 'Dec 2026 (expected)',
    index: '04',
  },
];

export default function Education() {
  const { isDark } = useTheme();
  const accent = isDark ? '#FFFFFF' : '#2563EB';
  const sectionRef = useRef(null);
  const headRef = useRef(null);
  const lineRef = useRef(null);
  const dotRefs = useRef([]);
  const burstRefs = useRef([]);
  const cardRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const dots = dotRefs.current.filter(Boolean);
      const bursts = burstRefs.current.filter(Boolean);
      const cards = cardRefs.current.filter(Boolean);
      const reveals = headRef.current?.querySelectorAll('.reveal') ?? [];

      let headingTween;
      let timeline;
      let replayDelayId;
      let hasPlayedHeading = false;
      let hasPlayedTimeline = false;
      let isReplayPending = false;

      const resetHeading = () => {
        if (reveals.length > 0) {
          gsap.set(reveals, { opacity: 0, y: 40 });
        }
      };

      const resetTimeline = () => {
        gsap.set(lineRef.current, { scaleX: 0, transformOrigin: 'left center' });
        gsap.set(dots, {
          scale: 0,
          opacity: 0,
          boxShadow: '0 0 0 rgba(255,255,255,0)',
          transformOrigin: 'center center',
        });
        gsap.set(bursts, {
          scale: 0.35,
          opacity: 0,
          transformOrigin: 'center center',
        });
        gsap.set(cards, { opacity: 0, y: 52 });
      };

      const playHeading = (force = false) => {
        if (reveals.length === 0 || (!force && hasPlayedHeading)) {
          return;
        }

        hasPlayedHeading = true;
        headingTween?.kill();

        if (force) {
          resetHeading();
        }

        headingTween = gsap.to(reveals, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          overwrite: 'auto',
        });
      };

      const playTimeline = (force = false) => {
        if (!lineRef.current || (!force && hasPlayedTimeline)) {
          return;
        }

        hasPlayedTimeline = true;
        timeline?.kill();

        if (force) {
          resetTimeline();
        }

        timeline = gsap.timeline();
        timeline.to(lineRef.current, {
          scaleX: 1,
          duration: 0.9,
          ease: 'power3.out',
        });

        education.forEach((_, index) => {
          const label = `milestone-${index}`;
          const startAt = 1 + index;

          timeline.addLabel(label, startAt);
          timeline.to(
            dots[index],
            {
              scale: 1,
              opacity: 1,
              duration: 0.38,
              ease: 'back.out(2.8)',
              boxShadow: DOT_SHADOW_FLASH,
            },
            label
          );
          timeline.to(
            bursts[index],
            {
              scale: 1.9,
              opacity: 0.95,
              duration: 0.2,
              ease: 'power2.out',
            },
            `${label}+=0.04`
          );
          timeline.to(
            bursts[index],
            {
              scale: 2.45,
              opacity: 0,
              duration: 0.42,
              ease: 'power2.in',
            },
            `${label}+=0.24`
          );
          timeline.to(
            dots[index],
            {
              boxShadow: DOT_SHADOW_REST,
              duration: 0.48,
              ease: 'power2.out',
            },
            `${label}+=0.18`
          );
          timeline.to(
            cards[index],
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              ease: 'power3.out',
            },
            `${label}+=0.16`
          );
        });
      };

      const isSectionReadyToReplay = () => {
        const section = sectionRef.current;

        if (!section) {
          return false;
        }

        const rect = section.getBoundingClientRect();
        return rect.top <= window.innerHeight * 0.72 && rect.bottom >= 0;
      };

      // rAF-throttled: coalesces to at most one layout read
      // (getBoundingClientRect via isSectionReadyToReplay) per frame instead
      // of one per native scroll event.
      let replayFrameId = 0;

      const checkReplay = () => {
        replayFrameId = 0;

        if (!isSectionReadyToReplay()) {
          return;
        }

        isReplayPending = false;
        window.removeEventListener('scroll', tryReplayOnScroll);
        window.removeEventListener('resize', tryReplayOnScroll);

        playHeading(true);
        replayDelayId = window.setTimeout(() => {
          playTimeline(true);
        }, 120);
      };

      const tryReplayOnScroll = () => {
        if (replayFrameId) return;
        replayFrameId = window.requestAnimationFrame(checkReplay);
      };

      const handleSectionScroll = (event) => {
        if (event.detail?.sectionId !== 'education') {
          return;
        }

        hasPlayedHeading = false;
        hasPlayedTimeline = false;
        isReplayPending = true;
        headingTween?.kill();
        timeline?.kill();

        if (replayDelayId) {
          window.clearTimeout(replayDelayId);
        }

        resetHeading();
        resetTimeline();
        tryReplayOnScroll();

        if (!isSectionReadyToReplay()) {
          window.addEventListener('scroll', tryReplayOnScroll, { passive: true });
          window.addEventListener('resize', tryReplayOnScroll);
        }
      };

      resetHeading();
      resetTimeline();

      const headingTrigger = ScrollTrigger.create({
        trigger: headRef.current,
        start: 'top 86%',
        onEnter: () => {
          if (!isReplayPending) {
            playHeading();
          }
        },
        onEnterBack: () => {
          if (!isReplayPending) {
            playHeading(true);
          }
        },
        onLeaveBack: () => {
          if (!isReplayPending) {
            hasPlayedHeading = false;
            headingTween?.kill();
            resetHeading();
          }
        },
      });

      const sectionTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 72%',
        onEnter: () => {
          if (!isReplayPending) {
            playTimeline();
          }
        },
        onEnterBack: () => {
          if (!isReplayPending) {
            playTimeline(true);
          }
        },
        onLeaveBack: () => {
          if (!isReplayPending) {
            hasPlayedTimeline = false;
            timeline?.kill();
            resetTimeline();
          }
        },
      });

      window.addEventListener(SECTION_SCROLL_EVENT, handleSectionScroll);

      return () => {
        if (replayDelayId) {
          window.clearTimeout(replayDelayId);
        }
        if (replayFrameId) {
          window.cancelAnimationFrame(replayFrameId);
        }
        window.removeEventListener(SECTION_SCROLL_EVENT, handleSectionScroll);
        window.removeEventListener('scroll', tryReplayOnScroll);
        window.removeEventListener('resize', tryReplayOnScroll);
        headingTrigger.kill();
        sectionTrigger.kill();
        headingTween?.kill();
        timeline?.kill();
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className=" px-6 md:px-14 relative overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div
        className="absolute left-1/2 bottom-0 -translate-x-1/2 pointer-events-none"
        style={{
          width: '700px',
          height: '300px',
          background: isDark
            ? 'radial-gradient(ellipse at center, rgba(255,255,255,0.05) 0%, transparent 70%)'
            : 'radial-gradient(ellipse at center, rgba(37,99,235,0.05) 0%, transparent 70%)',
          filter: 'blur(50px)', contain: 'paint',
        }}
      />

      <div ref={headRef} className="max-w-7xl mx-auto">
        <p className="reveal section-label">05 / Academics</p>
        <div className="reveal flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16">
          <h2 className="section-title text-white">Education</h2>
          <p
            className="font-body text-sm font-medium"
            style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}
          >
            Academic foundations that power my work.
          </p>
        </div>

        <div className="relative">
          <div style={{ position: 'relative', width: '100%', height: '2px' }}>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(255,255,255,0.1)',
              }}
            />
            <div
              ref={lineRef}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '2px',
                background: isDark
                  ? 'linear-gradient(to right, #FFFFFF, rgba(255,255,255,0.4))'
                  : 'linear-gradient(to right, #2563EB, rgba(37,99,235,0.4))',
              }}
            />
          </div>

          <div className="flex justify-between" style={{ marginTop: '-8px' }}>
            {education.map((_, index) => (
              <div key={index} className="flex justify-center" style={{ flex: 1 }}>
                <div
                  className="relative flex items-center justify-center"
                  style={{ width: '14px', height: '14px', flexShrink: 0 }}
                >
                  <span
                    ref={(element) => {
                      burstRefs.current[index] = element;
                    }}
                    className="absolute rounded-full pointer-events-none"
                    style={{
                      inset: '-14px',
                      border: isDark ? '1px solid rgba(255,255,255,0.65)' : '1px solid rgba(37,99,235,0.72)',
                      boxShadow: isDark ? '0 0 24px rgba(255,255,255,0.4)' : '0 0 24px rgba(37,99,235,0.45)',
                      opacity: 0,
                    }}
                  />
                  <div
                    ref={(element) => {
                      dotRefs.current[index] = element;
                    }}
                    className="rounded-full"
                    style={{
                      width: '14px',
                      height: '14px',
                      background: accent,
                      boxShadow: DOT_SHADOW_REST,
                      border: '2px solid rgba(255,255,255,0.25)',
                      opacity: 0,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 mt-12">
            {education.map((entry, index) => (
              <div
                key={entry.index}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
                className="group relative"
                style={{
                  paddingRight: index < education.length - 1 ? '2.5rem' : '0',
                  borderRight:
                    index < education.length - 1
                      ? '1px solid rgba(255,255,255,0.1)'
                      : 'none',
                  opacity: 0,
                }}
              >
                <span
                  className="font-body text-xs tracking-[.25em] block mb-5 font-semibold"
                  style={{ color: accent }}
                >
                  {entry.index}
                </span>

                <span
                  className="font-body text-xs tracking-widest uppercase font-bold px-3 py-1.5 mb-5 inline-block"
                  style={{
                    color: accent,
                    border: isDark ? '1px solid rgba(255,255,255,0.55)' : '1px solid rgba(37,99,235,0.55)',
                    background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(37,99,235,0.1)',
                  }}
                >
                  {entry.year}
                </span>

                <p
                  className="font-body text-xs tracking-widest uppercase mt-5 mb-1 font-semibold"
                  style={{ color: 'rgba(255,255,255,0.65)' }}
                >
                  {entry.degree}
                </p>

                {entry.honours && (
                  <span
                    className="font-body text-[11px] font-semibold block mb-2"
                    style={{ color: accent }}
                  >
                    ★ {entry.honours}
                  </span>
                )}

                <h3
                  className="font-title mb-5"
                  title={entry.fullField || entry.field}
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 'clamp(1.8rem, 2.8vw, 2.6rem)',
                    letterSpacing: '.04em',
                    lineHeight: 1,
                    color: '#ffffff',
                  }}
                >
                  {entry.field}
                </h3>
                {entry.fullField && (
                  <p
                    className="font-body text-xs mb-4 leading-relaxed"
                    style={{ color: 'rgba(255,255,255,0.6)' }}
                  >
                    {entry.fullField}
                  </p>
                )}

                <div className="flex items-center gap-2 mb-1.5">
                  <div
                    style={{
                      width: '24px',
                      height: '2px',
                      background: accent,
                      flexShrink: 0,
                    }}
                  />
                  <p className="font-body font-bold text-sm" style={{ color: accent }}>
                    {entry.institution}
                  </p>
                </div>

                <p
                  className="font-body text-sm ml-8"
                  style={{ color: 'rgba(255,255,255,0.65)', fontWeight: 400 }}
                >
                  {entry.location}
                </p>

                <div
                  className="mt-4 font-title select-none pointer-events-none"
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '4.5rem',
                    letterSpacing: '.12em',
                    color: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(37,99,235,0.1)',
                    lineHeight: 1,
                  }}
                >
                  {entry.short}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="mt-20"
          style={{
            height: '1px',
            background: isDark
              ? 'linear-gradient(to right, transparent, rgba(255,255,255,0.2), transparent)'
              : 'linear-gradient(to right, transparent, rgba(37,99,235,0.2), transparent)',
          }}
        />
      </div>
    </section>
  );
}
