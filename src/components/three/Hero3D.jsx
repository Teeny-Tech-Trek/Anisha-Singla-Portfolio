import { lazy, Suspense, useEffect, useState } from 'react';

const HeroScene = lazy(() => import('./HeroScene'));

// Loads the scene after the text, and never on phones or with reduced motion.
// The still image sits in the same box, so the layout never shifts.
export default function Hero3D({ poster = '/hero-poster.webp' }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.matchMedia('(max-width: 767px)').matches;
    if (reduce || small) return undefined;
    const id = setTimeout(() => setShow(true), 300);
    return () => clearTimeout(id);
  }, []);

  const still = <img src={poster} alt="" width="800" height="800" className="h-full w-full object-contain" />;

  return (
    <div className="aspect-square w-full" aria-hidden="true">
      {show ? <Suspense fallback={still}><HeroScene /></Suspense> : still}
    </div>
  );
}
