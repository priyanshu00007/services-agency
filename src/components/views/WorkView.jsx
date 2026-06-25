import { Showcase, ImpactMarquee } from '../sections';

export default function WorkView() {
  return (
    <div className="min-h-screen pt-20 lg:pt-40 flex flex-col justify-between">
      <section className="px-6 lg:px-20 mb-20 relative z-10">
        <p className="text-acid uppercase font-bold tracking-widest text-sm mb-8 animate-pulse">
          // Archive // 2026
        </p>
        <h1 className="text-[clamp(4rem,10vw,12rem)] font-bold uppercase leading-[0.8] tracking-tighter">
          OUR
          <br />
          <span className="text-outline hover-fill transition-all duration-300">
            WORK
          </span>
        </h1>
      </section>
      <Showcase />
      <ImpactMarquee />
    </div>
  );
}
