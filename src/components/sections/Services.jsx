const ROWS = [
  {
    num: '01',
    title: 'Brand Strategy',
    description:
      'We position brands to dominate categories through radical differentiation and psychological alignment.',
    img: 'https://picsum.photos/seed/strategy/800/600',
  },
  {
    num: '02',
    title: 'UI/UX Design',
    description:
      'Frictionless, immersive, and wildly aesthetic interfaces that turn visitors into loyal users.',
    img: 'https://picsum.photos/seed/uxdesign/800/600',
  },
  {
    num: '03',
    title: 'Web Dev',
    description:
      'High-performance, WebGL-powered architectures. We build the fastest digital machines on the internet.',
    img: 'https://picsum.photos/seed/webdev/800/600',
  },
  {
    num: '04',
    title: 'Growth Systems',
    description:
      'Engineering attention and scale through data-driven performance and automated marketing loops.',
    img: 'https://picsum.photos/seed/growth/800/600',
  },
];

function ServiceRow({ num, title, description, img }) {
  return (
    <div className="group relative w-full border-b border-smoke/10 py-12 lg:py-20 px-6 lg:px-20 hover:bg-acid hover:text-deep transition-colors duration-500 cursor-hover-trigger flex flex-col lg:flex-row justify-between items-start lg:items-center overflow-hidden">
      <div className="relative z-10 flex flex-col">
        <span className="text-sm lg:text-lg font-bold tracking-widest mb-4 opacity-50 group-hover:opacity-100 transition-opacity">
          {num}
        </span>
        <h3 className="text-[clamp(3rem,8vw,9rem)] font-bold uppercase leading-[0.8] tracking-tighter">
          {title}
        </h3>
      </div>
      <div className="relative z-10 mt-8 lg:mt-0 w-full lg:w-1/3 text-lg lg:text-2xl font-medium opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
        {description}
      </div>
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-[30vw] font-bold text-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none select-none">
        {num}
      </div>

      <div className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 w-28 h-28 sm:w-36 sm:h-36 lg:w-48 lg:h-48 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-700 ease-out pointer-events-none z-[5] hidden md:block">
        <div className="w-full h-full overflow-hidden">
          <img
            src={img}
            alt=""
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            loading="lazy"
          />
        </div>
        <div className="absolute inset-0 ring-1 ring-white/20 group-hover:ring-black/20 transition-colors duration-500" />
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="bg-deep text-smoke py-20 border-t border-smoke/10">
      <div className="px-6 lg:px-20 mb-20">
        <p className="text-acid uppercase font-bold tracking-widest text-sm">
          // Capabilities
        </p>
      </div>
      <div className="flex flex-col w-full">
        {ROWS.map((row) => (
          <ServiceRow key={row.num} {...row} />
        ))}
      </div>
    </section>
  );
}
