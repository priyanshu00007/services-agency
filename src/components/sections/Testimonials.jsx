const ROW1 = [
  {
    quote: 'THEY REWROTE THE RULES OF OUR INDUSTRY.',
    author: 'CEO, NEXUS',
    color: 'text-acid',
  },
  {
    quote: 'AN ABSOLUTE DIGITAL FORCE.',
    author: 'CMO, AURA',
    color: 'text-acid',
  },
];

const ROW2 = [
  {
    quote: '10X ROI IN THE FIRST QUARTER.',
    author: 'FOUNDER, SYNC',
    color: 'text-white',
  },
  {
    quote: 'NOT AN AGENCY. A GROWTH ENGINE.',
    author: 'VP, VORTEX',
    color: 'text-white',
  },
];

function TestimonialQuote({ quote, author, color }) {
  return (
    <span className="w-1/4 flex-shrink-0 flex items-center justify-center text-xl md:text-2xl lg:text-3xl font-bold uppercase tracking-tighter px-4 lg:px-8 text-center leading-snug">
      <span>
        &ldquo;{quote}&rdquo;{' '}
        <span className={`${color} text-base md:text-lg align-middle ml-2 block md:inline`}>
          &mdash; {author}
        </span>
      </span>
    </span>
  );
}

function MarqueeRow({ quotes, direction }) {
  const animClass =
    direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right';

  return (
    <div className="overflow-hidden">
      <div className={`flex w-[400%] ${animClass} items-center`}>
        {[quotes[0], quotes[1], quotes[0], quotes[1]].map((q, i) => (
          <TestimonialQuote key={i} {...q} />
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-10 lg:py-14 bg-black text-smoke overflow-hidden relative">
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none select-none">
        <h2 className="text-[30vw] font-bold tracking-tighter">CLIENTS</h2>
      </div>

      <MarqueeRow quotes={ROW1} direction="left" />

      <div className="text-white/50 mt-1 lg:mt-2">
        <MarqueeRow quotes={ROW2} direction="right" />
      </div>
    </section>
  );
}
