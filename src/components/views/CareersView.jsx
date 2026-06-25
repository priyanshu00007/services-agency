import CareerList from '../sections/CareerList';
import { Metrics } from '../sections';

function CareersHero() {
  return (
    <section className="relative min-h-[50vh] lg:min-h-[70vh] flex items-center bg-deep bg-grid overflow-hidden pt-20 lg:pt-32 pb-16 lg:pb-20 px-6 lg:px-20 border-b border-white/10">
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute top-1/2 right-[10%] text-[35vw] font-bold leading-none text-white/[0.02]">
          HIRING
        </div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <p className="text-acid uppercase font-bold tracking-widest text-sm mb-6 animate-pulse">
          // Careers // Join Us
        </p>
        <h1 className="text-[clamp(3.5rem,10vw,12rem)] font-bold uppercase leading-[0.8] tracking-tighter mb-12">
          BUILD THE
          <br />
          <span className="text-outline-acid">FUTURE</span>
        </h1>
        <p className="text-xl lg:text-2xl uppercase font-medium text-white/50 max-w-xl leading-relaxed">
          We are looking for relentless builders, unconventional thinkers, and
          uncompromising craftspeople.
        </p>
      </div>
    </section>
  );
}

function CultureSection() {
  const PILLARS = [
    {
      title: 'Radical Ownership',
      desc: 'From day one, you own outcomes. No bureaucracy, no approval chains. Just impact.',
    },
    {
      title: 'Async First',
      desc: 'We document everything. Work when you are most effective. Results over hours.',
    },
    {
      title: 'Continuous Learning',
      desc: 'Annual learning budget, weekly internal masterclasses, and access to our AI research library.',
    },
    {
      title: 'Global Collaboration',
      desc: 'Work from Los Angeles, London, Tokyo, or anywhere in between. Your output defines you.',
    },
  ];

  return (
    <section className="py-20 lg:py-32 px-6 lg:px-20 bg-charcoal text-smoke border-b border-white/10">
      <div className="max-w-7xl mx-auto">
        <p className="text-acid uppercase font-bold tracking-widest text-sm mb-4">
          // How We Operate
        </p>
        <h2 className="text-[clamp(2rem,5vw,5rem)] font-bold uppercase leading-[0.85] tracking-tighter mb-16">
          LIFE AT
          <br />
          <span className="text-outline-acid">CREATIVE OPS</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          {PILLARS.map((p) => (
            <div key={p.title}>
              <h3 className="text-xl lg:text-3xl font-bold uppercase tracking-tighter mb-3">
                {p.title}
              </h3>
              <p className="text-base lg:text-lg text-white/50 uppercase font-medium leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function CareersView() {
  return (
    <>
      <CareersHero />
      <CultureSection />
      <CareerList />
      <Metrics />
    </>
  );
}
