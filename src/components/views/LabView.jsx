import { AILab, Process, ImpactMarquee } from '../sections';

function LabHero() {
  return (
    <section className="relative min-h-[60vh] lg:min-h-[80vh] flex items-center bg-charcoal bg-grid overflow-hidden pt-20 lg:pt-32 pb-16 lg:pb-20 px-6 lg:px-20 border-b border-white/10">
      <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-acid/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <p className="text-acid uppercase font-bold tracking-widest text-sm mb-6 animate-pulse">
          // R&D // Future Systems
        </p>
        <h1 className="text-[clamp(3.5rem,10vw,12rem)] font-bold uppercase leading-[0.8] tracking-tighter mb-12">
          INNOVATION
          <br />
          <span className="text-outline-acid">LAB</span>
        </h1>
        <p className="text-xl lg:text-2xl uppercase font-medium text-white/50 max-w-2xl leading-relaxed">
          We research, prototype, and deploy emerging technologies before they become
          mainstream. Our lab is where the impossible becomes production-ready.
        </p>
      </div>
    </section>
  );
}

function TechStack() {
  const TECH = [
    { name: 'WebGL / Three.js', desc: 'GPU-accelerated 3D experiences in the browser' },
    { name: 'Large Language Models', desc: 'Fine-tuned agents for autonomous content operations' },
    { name: 'Computer Vision', desc: 'Real-time visual recognition and augmented reality pipelines' },
    { name: 'Edge Computing', desc: 'Sub-50ms response times via global edge network deployment' },
    { name: 'Generative AI', desc: 'Dynamic asset creation at infinite scale and variation' },
    { name: 'Spatial Computing', desc: 'Immersive AR/VR interfaces for next-gen interaction design' },
  ];

  return (
    <section className="py-20 lg:py-32 px-6 lg:px-20 bg-black text-smoke">
      <div className="max-w-7xl mx-auto">
        <p className="text-acid uppercase font-bold tracking-widest text-sm mb-4">
          // Stack
        </p>
        <h2 className="text-[clamp(2rem,5vw,5rem)] font-bold uppercase leading-[0.85] tracking-tighter mb-16">
          TECHNOLOGIES WE
          <br />
          <span className="text-outline-acid">WEAPONIZE</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECH.map((t) => (
            <div
              key={t.name}
              className="border border-white/10 p-6 hover:border-acid/50 transition-colors duration-300 group cursor-hover-trigger"
            >
              <div className="text-xs uppercase tracking-widest text-acid font-bold mb-4 group-hover:animate-pulse">
                SYS
              </div>
              <h3 className="text-xl lg:text-2xl font-bold uppercase tracking-tighter mb-3">
                {t.name}
              </h3>
              <p className="text-sm text-white/50 uppercase font-medium leading-relaxed">
                {t.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function LabView() {
  return (
    <>
      <LabHero />
      <AILab />
      <TechStack />
      <Process />
      <ImpactMarquee />
    </>
  );
}
