import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const LOGO_CHARS = 'CREATIVE OPS'.split('');

export default function LoadingScreen({ onComplete }) {
  const containerRef = useRef(null);
  const logoRef = useRef(null);
  const charsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: startExit });

      charsRef.current.forEach((c, i) => {
        tl.fromTo(c,
          { y: 60, opacity: 0, rotationX: -90 },
          { y: 0, opacity: 1, rotationX: 0, duration: 0.4, ease: 'back.out(1.7)' },
          i * 0.06,
        );
      });

      tl.to({}, { duration: 0.8 });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  function startExit() {
    const logoEl = logoRef.current;
    const container = containerRef.current;
    if (!logoEl || !container) { onComplete?.(); return; }

    const navTarget = document.getElementById('nav-logo-target');
    const exitTl = gsap.timeline({ onComplete: () => onComplete?.() });

    if (navTarget) {
      const lr = logoEl.getBoundingClientRect();
      const nr = navTarget.getBoundingClientRect();
      exitTl.to(logoEl, {
        x: nr.left - lr.left,
        y: nr.top - lr.top,
        scale: nr.width / lr.width,
        transformOrigin: 'top left',
        duration: 0.85,
        ease: 'power4.inOut',
      }, 0);
    } else {
      exitTl.to(container, { yPercent: -100, duration: 0.85, ease: 'power4.inOut' }, 0);
      return;
    }

    exitTl.to(container, { autoAlpha: 0, duration: 0.35 }, 0.55);
  }

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[10001] bg-deep flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-[0.12]" />
      <h1
        ref={logoRef}
        className="inline-flex items-center text-[clamp(3rem,8vw,6rem)] font-bold uppercase tracking-tighter text-white"
      >
        {LOGO_CHARS.map((char, i) => (
          <span
            key={i}
            ref={(el) => { charsRef.current[i] = el; }}
            className="inline-block"
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
        <span className="text-acid text-[clamp(1.5rem,4vw,3rem)] align-top ml-1">&reg;</span>
      </h1>
    </div>
  );
}
