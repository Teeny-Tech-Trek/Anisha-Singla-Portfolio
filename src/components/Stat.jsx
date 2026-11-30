import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// The real number is in the HTML. The count-up is decoration, so a crawler, a
// link preview or a visitor without JavaScript never sees zero.
export default function Stat({ value, label, className = '', valueClassName = '', labelClassName = '', valueStyle, labelStyle, style, children }) {
  const el = useRef();

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const n = { v: 0 };
    gsap.to(n, {
      v: value,
      duration: 1.2,
      ease: 'power2.out',
      scrollTrigger: { trigger: el.current, start: 'top 85%', once: true },
      onUpdate: () => {
        if (el.current) el.current.textContent = Math.round(n.v);
      },
    });
  }, [value]);

  return (
    <div className={className} style={style}>
      <span ref={el} className={valueClassName} style={valueStyle}>{value}</span>
      {children ? (
        <div>
          <p className={labelClassName} style={labelStyle}>{label}</p>
          {children}
        </div>
      ) : (
        <p className={labelClassName} style={labelStyle}>{label}</p>
      )}
    </div>
  );
}
