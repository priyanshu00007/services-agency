const ITEMS = [
  { stat: '+500%', label: 'CONVERSION GROWTH' },
  { stat: '12M+', label: 'USERS REACHED' },
  { stat: '250+', label: 'PROJECTS LAUNCHED' },
];

export default function ImpactMarquee() {
  return (
    <section className="bg-white text-black py-12 lg:py-16 overflow-hidden border-y-2 border-black">
      <div className="flex w-[200%] animate-marquee-left items-center">
        {[1, 2].map((i) => (
          <div
            key={i}
            className="w-1/2 flex-shrink-0 flex items-center justify-around gap-4 lg:gap-8 text-[clamp(1.2rem,3.5vw,3rem)] font-bold uppercase tracking-tighter px-4 lg:px-8"
          >
            {ITEMS.map((item, idx) => (
              <span key={idx} className="flex items-center gap-3 whitespace-nowrap">
                <span className="text-nowrap">{item.stat}</span>
                <span className="text-sm lg:text-base opacity-60 font-medium">
                  {item.label}
                </span>
                {idx < ITEMS.length - 1 && (
                  <span className="text-black/20 text-xl lg:text-3xl ml-3">&star;</span>
                )}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
