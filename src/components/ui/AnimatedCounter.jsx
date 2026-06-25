import { useState, useEffect, useRef } from 'react';

function easeOutExpo(t) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export default function AnimatedCounter({ target, label }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const startTime = performance.now();

          const animate = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            setCount(Math.floor(easeOutExpo(progress) * target));

            if (progress < 1) requestAnimationFrame(animate);
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [target]);

  const display = count + (target > 50 ? '+' : '');

  return (
    <div
      ref={ref}
      className="p-10 lg:p-20 flex flex-col justify-center items-center text-center"
    >
      <div className="text-7xl lg:text-[10vw] font-bold tracking-tighter leading-none">
        {display}
      </div>
      <div className="text-sm lg:text-lg uppercase font-bold tracking-widest mt-4">
        {label}
      </div>
    </div>
  );
}
