import { useIntersectionObserver } from '../../hooks';

function ProcessStep({ num, title, description }) {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.3 });

  return (
    <div
      ref={ref}
      className="process-step relative pl-10 lg:pl-20 pb-32 transition-all duration-1000 ease-out"
      style={{
        opacity: isVisible ? 1 : 0.2,
        transform: isVisible ? 'translateX(0)' : 'translateX(-50px)',
      }}
    >
      <div className="absolute left-[-6px] top-0 w-[11px] h-[11px] bg-acid rounded-none" />
      <div className="text-[10vw] font-bold text-white/5 absolute -top-10 left-10 pointer-events-none leading-none select-none">
        {num}
      </div>
      <h3 className="text-4xl lg:text-7xl font-bold uppercase tracking-tighter mb-6 relative z-10">
        {title}
      </h3>
      <p className="text-xl lg:text-3xl text-white/60 max-w-2xl uppercase font-medium relative z-10">
        {description}
      </p>
    </div>
  );
}

const STEPS = [
  {
    num: '01',
    title: 'Discover',
    description:
      'We strip your brand down to its core to find the brutal truth of what makes you different.',
  },
  {
    num: '02',
    title: 'Design',
    description:
      'Creating visual ecosystems that command attention and refuse to be ignored.',
  },
  {
    num: '03',
    title: 'Build',
    description:
      'Engineering frictionless, high-performance architecture using modern web technologies.',
  },
  {
    num: '04',
    title: 'Scale',
    description:
      'Injecting kinetic momentum to flood your platform with hyper-targeted traffic.',
  },
];

export default function Process() {
  return (
    <section className="py-32 bg-black text-smoke px-6 lg:px-20 border-b border-smoke/10">
      <div className="mb-32">
        <h2 className="text-[clamp(3rem,8vw,9rem)] font-bold uppercase leading-[0.8] tracking-tighter">
          HOW WE BUILD
          <br />
          <span className="text-acid">WINNERS</span>
        </h2>
      </div>
      <div className="relative w-full border-l border-smoke/20 ml-2 lg:ml-10">
        {STEPS.map((step) => (
          <ProcessStep key={step.num} {...step} />
        ))}
      </div>
    </section>
  );
}
