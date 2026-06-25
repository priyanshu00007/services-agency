const CARDS = [
  {
    sysNum: '01',
    title: 'AI Agents',
    desc: 'Autonomous task execution and customer logic systems.',
    stat: '99.9%',
    statLabel: 'Accuracy Rate',
    delay: '0s',
  },
  {
    sysNum: '02',
    title: 'Automation',
    desc: 'Connecting internal architectures for zero-friction operations.',
    stat: '10x',
    statLabel: 'Velocity Multiplier',
    delay: '0.5s',
  },
  {
    sysNum: '03',
    title: 'Generative',
    desc: 'Dynamic asset creation and predictive design systems.',
    stat: '\u221e',
    statLabel: 'Variations',
    delay: '1s',
  },
];

function AICard({ sysNum, title, desc, stat, statLabel, delay }) {
  return (
    <div className="border border-white/20 p-8 hover:bg-smoke hover:text-black transition-all duration-300 group cursor-hover-trigger">
      <div className="flex justify-between items-center border-b border-white/20 group-hover:border-black/20 pb-4 mb-16">
        <span className="uppercase tracking-widest font-bold text-xs">
          SYS_{sysNum}
        </span>
        <div
          className="w-3 h-3 bg-acid animate-pulse rounded-full"
          style={{ animationDelay: delay }}
        />
      </div>
      <h3 className="text-3xl font-bold uppercase tracking-tighter mb-4">
        {title}
      </h3>
      <p className="text-sm uppercase font-medium opacity-60">{desc}</p>
      <div className="mt-12 text-5xl font-bold tracking-tighter group-hover:text-acid transition-colors">
        {stat}
      </div>
      <div className="text-xs uppercase tracking-widest mt-1 opacity-50">
        {statLabel}
      </div>
    </div>
  );
}

export default function AILab() {
  return (
    <section id="lab" className="py-32 bg-charcoal text-white px-6 lg:px-20 border-b border-white/10 bg-grid relative overflow-hidden scroll-mt-20">
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-acid/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="flex flex-col lg:flex-row justify-between items-end mb-20 relative z-10">
        <div>
          <p className="text-acid uppercase font-bold tracking-widest text-sm mb-4">
            // Future Ready
          </p>
          <h2 className="text-[clamp(3rem,7vw,8rem)] font-bold uppercase leading-[0.8] tracking-tighter">
            AI LAB
          </h2>
        </div>
        <p className="text-lg uppercase text-white/50 max-w-sm mt-8 lg:mt-0 font-medium">
          Deploying intelligent agents and generative systems to automate the
          impossible.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {CARDS.map((card) => (
          <AICard key={card.sysNum} {...card} />
        ))}
      </div>
    </section>
  );
}
