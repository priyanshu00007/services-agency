import BlogGrid from '../sections/BlogGrid';
import { ImpactMarquee, Contact } from '../sections';

function InsightsHero() {
  return (
    <section className="relative min-h-[50vh] lg:min-h-[70vh] flex items-center bg-deep bg-grid overflow-hidden pt-20 lg:pt-32 pb-16 lg:pb-20 px-6 lg:px-20 border-b border-white/10">
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <p className="text-acid uppercase font-bold tracking-widest text-sm mb-6 animate-pulse">
          // Library // Thinking
        </p>
        <h1 className="text-[clamp(3.5rem,10vw,12rem)] font-bold uppercase leading-[0.8] tracking-tighter mb-12">
          THE
          <br />
          <span className="text-outline-acid">ARCHIVE</span>
        </h1>
        <p className="text-xl lg:text-2xl uppercase font-medium text-white/50 max-w-xl leading-relaxed">
          Essays, case studies, and manifestos on design, technology, and brand strategy.
        </p>
      </div>
    </section>
  );
}

export default function InsightsView() {
  return (
    <>
      <InsightsHero />
      <BlogGrid />
      <ImpactMarquee />
      <Contact />
    </>
  );
}
