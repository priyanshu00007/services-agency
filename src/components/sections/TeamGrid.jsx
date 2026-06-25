const TEAM = [
  { name: 'Alex Rivera', role: 'Creative Director', initials: 'AR' },
  { name: 'Maya Chen', role: 'Lead Developer', initials: 'MC' },
  { name: 'Jordan Wells', role: 'Brand Strategist', initials: 'JW' },
  { name: 'Priya Sharma', role: 'UX Architect', initials: 'PS' },
  { name: 'Marcus Thorne', role: 'Growth Engineer', initials: 'MT' },
  { name: 'Sofia Laurent', role: 'AI Researcher', initials: 'SL' },
];

function TeamCard({ name, role, initials }) {
  return (
    <div className="group relative border border-white/10 hover:border-acid/50 transition-colors duration-300 cursor-hover-trigger overflow-hidden">
      <div className="aspect-[4/5] bg-charcoal flex items-center justify-center relative">
        <div className="text-6xl lg:text-8xl font-bold text-white/5 group-hover:text-acid/10 transition-colors duration-500 select-none">
          {initials}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
          <div className="text-2xl font-bold tracking-tighter">{name}</div>
          <div className="text-sm uppercase tracking-widest text-acid mt-1">{role}</div>
        </div>
      </div>
    </div>
  );
}

export default function TeamGrid() {
  return (
    <section id="studio" className="py-20 lg:py-32 px-6 lg:px-20 bg-black text-smoke scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-acid uppercase font-bold tracking-widest text-sm mb-4">
            // The Team
          </p>
          <h2 className="text-[clamp(2.5rem,6vw,7rem)] font-bold uppercase leading-[0.85] tracking-tighter">
            THE MINDS BEHIND
            <br />
            <span className="text-outline-acid">THE MACHINE</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {TEAM.map((m) => (
            <TeamCard key={m.name} {...m} />
          ))}
        </div>
      </div>
    </section>
  );
}
