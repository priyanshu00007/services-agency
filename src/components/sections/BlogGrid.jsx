const POSTS = [
  {
    title: 'The Death of the Funnel',
    category: 'Strategy',
    date: 'MAY 12, 2026',
    excerpt:
      'Linear funnels are dead. The future belongs to fractal growth loops that compound attention across every touchpoint.',
  },
  {
    title: 'Designing for Zero UI',
    category: 'Design',
    date: 'APR 28, 2026',
    excerpt:
      'Voice, gesture, and ambient interfaces are redefining what it means to design digital experiences. Are you ready for the screenless web?',
  },
  {
    title: 'WebGL at Scale',
    category: 'Engineering',
    date: 'APR 14, 2026',
    excerpt:
      'How we built a 60fps WebGL experience that shipped to 2M users without a single dropped frame.',
  },
  {
    title: 'AI Agents in Production',
    category: 'AI',
    date: 'MAR 30, 2026',
    excerpt:
      'Lessons learned deploying autonomous AI agents for enterprise clients and the infrastructure required to keep them honest.',
  },
  {
    title: 'The Psychology of Motion',
    category: 'Design',
    date: 'MAR 15, 2026',
    excerpt:
      'Motion is not decoration. It is cognition. How strategic animation can guide attention and increase conversion by 340%.',
  },
  {
    title: 'Building Brand Gravity',
    category: 'Strategy',
    date: 'FEB 28, 2026',
    excerpt:
      'In a world of infinite scroll, brand gravity is the only force that matters. A framework for building magnetic brands.',
  },
];

function BlogCard({ title, category, date, excerpt }) {
  return (
    <article className="group border border-white/10 hover:border-acid/50 transition-all duration-300 p-6 lg:p-8 flex flex-col justify-between cursor-hover-trigger bg-black">
      <div>
        <div className="flex justify-between items-center mb-6 text-xs uppercase tracking-widest">
          <span className="text-acid font-bold">{category}</span>
          <span className="text-white/30">{date}</span>
        </div>
        <h3 className="text-2xl lg:text-3xl font-bold uppercase tracking-tighter mb-4 group-hover:text-acid transition-colors duration-300">
          {title}
        </h3>
        <p className="text-sm lg:text-base text-white/50 leading-relaxed font-medium">
          {excerpt}
        </p>
      </div>
      <div className="mt-8 pt-6 border-t border-white/10 group-hover:border-acid/30 transition-colors">
        <span className="text-xs uppercase tracking-widest text-white/30 group-hover:text-acid transition-colors">
          Read More &rarr;
        </span>
      </div>
    </article>
  );
}

export default function BlogGrid() {
  return (
    <section id="insights" className="py-20 lg:py-32 px-6 lg:px-20 bg-deep text-smoke scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-acid uppercase font-bold tracking-widest text-sm mb-4">
            // Thinking
          </p>
          <h2 className="text-[clamp(2.5rem,6vw,7rem)] font-bold uppercase leading-[0.85] tracking-tighter">
            INSIGHTS &
            <br />
            <span className="text-outline-acid">OPINIONS</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {POSTS.map((post) => (
            <BlogCard key={post.title} {...post} />
          ))}
        </div>
      </div>
    </section>
  );
}
