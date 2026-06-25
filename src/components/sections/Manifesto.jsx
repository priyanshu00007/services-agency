import { useIntersectionObserver } from '../../hooks';

function ManifestoLine({ children, delay }) {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.5 });

  return (
    <div className="overflow-hidden" ref={ref}>
      <div
        className="will-change-transform transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          transform: isVisible ? 'translateY(0%)' : 'translateY(100%)',
          transitionDelay: `${delay}ms`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

const LINES = [
  { text: 'We challenge ordinary.', highlight: false },
  { text: 'We build category leaders.', highlight: true },
  { text: 'We design for attention.', highlight: false },
  { text: 'We engineer experiences.', highlight: false },
  { text: 'We obsess over details.', highlight: true, color: 'text-acid' },
];

export default function Manifesto() {
  return (
    <section className="py-32 lg:py-64 px-6 lg:px-20 bg-black text-smoke relative">
      <div className="max-w-7xl mx-auto">
        <p className="text-acid uppercase font-bold tracking-widest mb-12 text-sm">
          // Our Manifesto
        </p>
        <h2 className="text-[clamp(2.5rem,7vw,8rem)] font-bold uppercase leading-none tracking-tighter mb-20">
          WE ARE NOT
          <br />
          <span className="text-outline-acid">AN AGENCY.</span>
        </h2>

        <div className="flex flex-col gap-8 lg:gap-12 text-[clamp(1.5rem,4vw,4rem)] uppercase font-semibold leading-none text-smoke/40">
          {LINES.map(({ text, highlight, color }, i) => (
            <ManifestoLine key={i} delay={i * 100}>
              {highlight ? (
                <span className={color || 'text-smoke'}>{text}</span>
              ) : (
                text
              )}
            </ManifestoLine>
          ))}
        </div>
      </div>
    </section>
  );
}
