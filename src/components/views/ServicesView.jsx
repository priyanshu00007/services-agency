import { Services, Process, AILab, Metrics } from '../sections';

export default function ServicesView() {
  return (
    <div className="min-h-screen pt-20 lg:pt-40">
      <section className="px-6 lg:px-20 mb-10 relative z-10">
        <p className="text-acid uppercase font-bold tracking-widest text-sm mb-8 animate-pulse">
          // Architecture // Capabilities
        </p>
        <h1 className="text-[clamp(4rem,10vw,12rem)] font-bold uppercase leading-[0.8] tracking-tighter">
          DIGITAL
          <br />
          <span className="text-outline hover-fill transition-all duration-300">
            SYSTEMS
          </span>
        </h1>
      </section>
      <Services />
      <Process />
      <AILab />
      <Metrics />
    </div>
  );
}
