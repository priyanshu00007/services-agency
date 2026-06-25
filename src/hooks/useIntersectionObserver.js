import { useState, useEffect, useRef } from 'react';

export function useIntersectionObserver(options = { threshold: 0.1 }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, options);

    observer.observe(element);
    return () => observer.disconnect();
  }, [options.threshold]);

  return [ref, isVisible];
}
