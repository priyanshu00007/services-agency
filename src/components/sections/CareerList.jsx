import { useToast } from '../../context';

const ROLES = [
  {
    title: 'Senior Creative Developer',
    type: 'Full-time',
    location: 'Los Angeles',
    dept: 'Engineering',
    desc: 'Build high-performance WebGL experiences and interactive narratives that push the boundaries of what the browser can do.',
  },
  {
    title: 'Brand Strategist',
    type: 'Full-time',
    location: 'London',
    dept: 'Strategy',
    desc: 'Architect brand narratives that cut through the noise. You will define positioning for category-defining companies.',
  },
  {
    title: 'AI Research Engineer',
    type: 'Full-time',
    location: 'Remote',
    dept: 'AI Lab',
    desc: 'Design and deploy autonomous agents, generative systems, and predictive models that power the next generation of digital experiences.',
  },
  {
    title: 'UX Designer',
    type: 'Contract',
    location: 'Tokyo',
    dept: 'Design',
    desc: 'Craft frictionless, immersive interfaces that turn complex systems into intuitive, delightful user journeys.',
  },
  {
    title: 'Growth Engineer',
    type: 'Full-time',
    location: 'Los Angeles',
    dept: 'Growth',
    desc: 'Engineer data-driven acquisition loops, optimize conversion architectures, and automate marketing systems at scale.',
  },
];

function RoleRow({ title, type, location, dept, desc }) {
  const showToast = useToast();

  return (
    <div className="group border-b border-white/10 hover:border-acid/50 transition-colors duration-300">
      <div className="py-8 lg:py-10 px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 items-start cursor-hover-trigger">
        <div>
          <div className="flex flex-wrap gap-3 mb-3">
            <span className="text-[10px] lg:text-xs uppercase tracking-widest text-acid font-bold px-3 py-1 border border-acid/30">
              {dept}
            </span>
            <span className="text-[10px] lg:text-xs uppercase tracking-widest text-white/40 px-3 py-1 border border-white/10">
              {type}
            </span>
            <span className="text-[10px] lg:text-xs uppercase tracking-widest text-white/40 px-3 py-1 border border-white/10">
              {location}
            </span>
          </div>
          <h3 className="text-2xl lg:text-4xl font-bold uppercase tracking-tighter mb-3 group-hover:text-acid transition-colors">
            {title}
          </h3>
          <p className="text-sm lg:text-base text-white/50 max-w-xl leading-relaxed">
            {desc}
          </p>
        </div>
        <div className="flex items-start lg:pt-6">
          <button
            onClick={() => showToast(`Application received for ${title}. We will be in touch.`)}
            className="px-6 py-3 bg-acid text-deep font-bold uppercase tracking-wider text-xs whitespace-nowrap hover:bg-smoke transition-colors"
          >
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CareerList() {
  return (
    <section id="careers" className="py-20 lg:py-32 px-6 lg:px-20 bg-black text-smoke scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-acid uppercase font-bold tracking-widest text-sm mb-4">
            // Open Roles
          </p>
          <h2 className="text-[clamp(2.5rem,6vw,7rem)] font-bold uppercase leading-[0.85] tracking-tighter">
            JOIN THE
            <br />
            <span className="text-outline-acid">CREW</span>
          </h2>
          <p className="text-lg lg:text-xl uppercase text-white/40 max-w-xl mt-8 font-medium">
            We are looking for obsessive builders who refuse to settle for ordinary.
          </p>
        </div>
        <div className="border-t border-white/10">
          {ROLES.map((role) => (
            <RoleRow key={role.title} {...role} />
          ))}
        </div>
      </div>
    </section>
  );
}
