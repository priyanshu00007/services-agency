import { useState, useEffect } from 'react';

const HOVER_SELECTOR = 'a, button, input, .cursor-hover-trigger';

export default function CustomCursor() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      setIsHovering(!!e.target.closest(HOVER_SELECTOR));
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <div
        className="fixed top-0 left-0 w-2 h-2 bg-acid rounded-full z-[9999] pointer-events-none transition-transform duration-75"
        style={{ transform: `translate(${mouse.x - 4}px, ${mouse.y - 4}px)` }}
      />
      <div
        className={`fixed top-0 left-0 rounded-full z-[9999] pointer-events-none transition-all duration-200 ease-out flex items-center justify-center ${
          isHovering
            ? 'w-20 h-20 bg-acid/10 border border-acid/20 backdrop-invert'
            : 'w-10 h-10 border border-acid/50'
        }`}
        style={{
          transform: `translate(${mouse.x - (isHovering ? 40 : 20)}px, ${mouse.y - (isHovering ? 40 : 20)}px)`,
        }}
      />
    </>
  );
}
