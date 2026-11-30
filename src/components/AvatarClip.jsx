import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../utils/motion';

// The short avatar clip that used to be the hero background.
//
// TODO(Anisha): this still plays the original hosted MP4. Export the clip as
// /public/avatar.webm and /public/avatar.mp4 (H.264), plus a still frame as
// /public/avatar-poster.webp, then replace the <source> below with:
//   <source src="/avatar.webm" type="video/webm" />
//   <source src="/avatar.mp4" type="video/mp4" />
// and add poster="/avatar-poster.webp" to the <video>. Until then there is no
// still image behind the clip.
const AVATAR_MP4 = 'https://arbgtqtruugewk5g.public.blob.vercel-storage.com/HeroPageVideo-ForLaptop.mp4';

export default function AvatarClip({ className = '' }) {
  const ref = useRef(null);

  // Nothing is downloaded until the clip scrolls into view (preload="none" and
  // no autoplay attribute). It plays muted while visible, pauses off screen,
  // and never plays with reduced motion.
  useEffect(() => {
    const video = ref.current;
    if (!video || typeof IntersectionObserver === 'undefined') return undefined;
    if (prefersReducedMotion()) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.muted = true;
          video.play()?.catch?.(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className={`w-full rounded-2xl ${className}`}
      style={{ aspectRatio: '16 / 9', objectFit: 'cover', background: '#0B2D62' }}
    >
      <source src={AVATAR_MP4} type="video/mp4" />
    </video>
  );
}
