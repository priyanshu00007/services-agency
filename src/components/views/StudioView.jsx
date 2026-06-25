import { useParallax } from '../../hooks';
import { Metrics } from '../sections';
import TeamGrid from '../sections/TeamGrid';

function StudioHero() {
  const y1 = useParallax(0.15);

  return (
    <section className="relative min-h-[70vh] lg:min-h-screen flex items-center bg-deep bg-grid overflow-hidden pt-20 lg:pt-32 pb-16 lg:pb-20 px-6 lg:px-20">
      <div className="absolute inset-0 pointer-events-none select-none">
        <div
          className="absolute top-[20%] right-[5%] text-[25vw] font-bold leading-none text-smoke/5 will-change-transform"
          style={{ transform: `translateY(${y1}px)` }}
        >
          WHO
        </div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <p className="text-acid uppercase font-bold tracking-widest text-sm mb-6 animate-pulse">
          // About // Studio
        </p>
        <h1 className="text-[clamp(3.5rem,10vw,12rem)] font-bold uppercase leading-[0.8] tracking-tighter mb-12">
          WE ARE NOT
          <br />
          <span className="text-outline-acid">AN AGENCY.</span>
          <br />
          WE ARE A
          <br />
          MOVEMENT.
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-4xl">
          <p className="text-lg lg:text-xl uppercase font-medium text-white/60 leading-relaxed">
            Founded in 2019, Creative Ops exists to build category-defining brands and
            digital experiences for companies that refuse to blend in.
          </p>
          <p className="text-lg lg:text-xl uppercase font-medium text-white/40 leading-relaxed">
            We are a lean team of strategists, designers, engineers, and AI researchers
            operating across Los Angeles, London, and Tokyo.
          </p>
        </div>
      </div>
    </section>
  );
}

function StudioValues() {
  const VALUES = [
    {
      num: '01',
      title: 'Radical Craft',
      desc: 'Every pixel, every line of code, every word matters. We do not ship mediocre work.',
    },
    {
      num: '02',
      title: 'Obsessive Speed',
      desc: 'Speed of thought, speed of execution, speed of load. Latency is the enemy of attention.',
    },
    {
      num: '03',
      title: 'Intelligent Systems',
      desc: 'We build with AI at the core. Not as a gimmick, but as an engine for exponential output.',
    },
    {
      num: '04',
      title: 'Uncompromising Edge',
      desc: 'Safe is dangerous. We take calculated risks to create work that stops the scroll.',
    },
  ];

  return (
    <section className="py-20 lg:py-32 px-6 lg:px-20 bg-charcoal text-smoke border-y border-white/10">
      <div className="max-w-7xl mx-auto">
        <p className="text-acid uppercase font-bold tracking-widest text-sm mb-4">
          // Operating Principles
        </p>
        <h2 className="text-[clamp(2.5rem,5vw,6rem)] font-bold uppercase leading-[0.85] tracking-tighter mb-20">
          WHAT WE
          <br />
          <span className="text-outline-acid">STAND FOR</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-20">
          {VALUES.map((v) => (
            <div key={v.num}>
              <span className="text-6xl lg:text-8xl font-bold text-white/5 block mb-4 leading-none select-none">
                {v.num}
              </span>
              <h3 className="text-2xl lg:text-4xl font-bold uppercase tracking-tighter mb-4">
                {v.title}
              </h3>
              <p className="text-base lg:text-lg text-white/50 uppercase font-medium leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function StudioView() {
  return (
    <>
      <StudioHero />
      <TeamGrid />
      <StudioValues />
      <Metrics />
    </>
  );
}
