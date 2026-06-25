import { useParallax } from '../../hooks';
import { useRouter } from '../../context';

export default function Hero() {
  const y1 = useParallax(0.15);
  const y2 = useParallax(-0.1);
  const y3 = useParallax(0.2);
  const { navigate } = useRouter();

  const SERVICES = [
    'Branding', 'Design', 'Development', 'AI', 'Growth', 'Strategy',
  ];

  return (
    <section className="relative h-screen w-full flex flex-col justify-center overflow-hidden bg-deep bg-grid selection:bg-acid selection:text-deep mt-10">
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        <div
          className="absolute top-[10%] left-[5%] text-[30vw] font-bold leading-none text-smoke/5 will-change-transform"
          style={{ transform: `translateY(${y1}px)` }}
        >
          001
        </div>
        <div
          className="absolute top-[40%] right-[5%] text-[20vw] font-bold leading-none text-smoke/5 will-change-transform"
          style={{ transform: `translateY(${y2}px)` }}
        >
          002
        </div>
        <div
          className="absolute -bottom-[10%] left-[30%] text-[25vw] font-bold leading-none text-acid/5 will-change-transform"
          style={{ transform: `translateY(${y3}px)` }}
        >
          003
        </div>
      </div>

      <div className="relative z-10 px-6 flex flex-col items-center justify-center h-full">
        <p className="uppercase tracking-[0.5em] text-acid font-semibold mb-4 lg:mb-6 text-sm lg:text-base animate-pulse">
          System Online // v2.0
        </p>

        <h1 className="text-[clamp(3rem,12vw,14rem)] font-bold uppercase leading-[0.85] text-center tracking-tighter mix-blend-difference cursor-hover-trigger">
          WE BUILD
          <br />
          <span className="text-outline hover-fill transition-all duration-300">DIGITAL</span>
          <br />
          MOMENTUM
        </h1>

        <div className="mt-8 sm:mt-10 lg:mt-12 flex flex-col sm:flex-row gap-4 z-20 cursor-hover-trigger ">
          <button
            onClick={() => navigate('contact')}
            className="px-8 py-4 bg-acid text-deep font-bold uppercase tracking-wider text-sm hover:bg-smoke transition-colors"
          >
            Start a Project
          </button>
          <button
            onClick={() => navigate('work')}
            className="px-8 py-4 border border-smoke/20 text-smoke font-bold uppercase tracking-wider text-sm hover:border-acid hover:text-acid transition-colors"
          >
            View Our Work
          </button>
        </div>
      </div>

     
    </section>
  );
}
