import { useRef, useState, useEffect } from 'react';

function ShowcasePanel({ num, tag, year, title, metrics }) {
  return (
    <div className="w-screen h-screen flex flex-col justify-center relative p-6 lg:p-20 bg-charcoal group cursor-hover-trigger">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40vw] font-bold text-white/5 pointer-events-none z-0">
        {num}
      </div>
      <div className="relative z-10 w-full flex flex-col h-full justify-between pb-20">
        <div className="flex justify-between uppercase font-bold text-sm tracking-widest text-acid mt-20">
          <span>{tag}</span>
          <span>{year}</span>
        </div>
        <div>
          <h2 className="text-[clamp(4rem,10vw,12rem)] font-bold uppercase leading-[0.8] tracking-tighter mb-8 group-hover:text-transparent group-hover:[-webkit-text-stroke:2px_#E3FF00] transition-all duration-500">
            {title}
          </h2>
          <div className="flex gap-8 lg:gap-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
            {metrics.map((m, i) => (
              <div key={i}>
                <div className="text-acid font-bold text-2xl lg:text-4xl">
                  {m.value}
                </div>
                <div className="text-xs uppercase tracking-widest mt-1 text-white/60">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CtaPanel() {
  return (
    <div className="w-screen h-screen flex flex-col justify-center items-center relative p-6 lg:p-20 bg-acid text-black group cursor-hover-trigger">
      <h2 className="text-[clamp(4rem,10vw,12rem)] font-bold uppercase leading-[0.8] tracking-tighter text-center hover:scale-110 transition-transform duration-700">
        VIEW
        <br />
        ARCHIVE
      </h2>
    </div>
  );
}

const PANELS = [
  {
    num: '001',
    tag: 'Fintech / Web3',
    year: '2024',
    title: 'NEXUS\nPROTOCOL',
    metrics: [
      { value: '+340%', label: 'Conversion Lift' },
      { value: '$12M', label: 'Revenue Impact' },
    ],
  },
  {
    num: '002',
    tag: 'E-Commerce / Fashion',
    year: '2024',
    title: 'AURA\nAESTHETICS',
    metrics: [
      { value: '2M+', label: 'Users Reached' },
      { value: '-60%', label: 'Bounce Rate' },
    ],
  },
  {
    num: '003',
    tag: 'SaaS / Enterprise',
    year: '2025',
    title: 'SYNC\nENGINE',
    metrics: [
      { value: '100ms', label: 'Load Time' },
      { value: '99%', label: 'Retention' },
    ],
  },
];

export default function Showcase() {
  const containerRef = useRef(null);
  const [translateX, setTranslateX] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = containerRef.current;
      if (!el) return;

      const { top, height } = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const maxScroll = height - vh;
      const scrolled = -top;

      if (scrolled >= 0 && scrolled <= maxScroll) {
        setTranslateX((scrolled / maxScroll) * -75);
      } else if (scrolled < 0) {
        setTranslateX(0);
      } else if (scrolled > maxScroll) {
        setTranslateX(-75);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="showcase"
      ref={containerRef}
      className="relative bg-deep text-smoke"
      style={{ height: '400vh' }}
    >
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        <div className="absolute top-10 left-6 lg:left-20 z-20 pointer-events-none mix-blend-difference">
          <p className="text-acid uppercase font-bold tracking-widest text-sm">
            // Selected Works
          </p>
        </div>

        <div
          className="flex w-[400vw] h-screen will-change-transform ease-out"
          style={{ transform: `translateX(${translateX}%)` }}
        >
          {PANELS.map((p) => (
            <ShowcasePanel key={p.num} {...p} title={p.title.replace('\\n', '\n')} />
          ))}
          <CtaPanel />
        </div>
      </div>
    </section>
  );
}
