import { AnimatedCounter } from '../ui';

const METRICS = [
  { target: 50, label: 'Projects' },
  { target: 20, label: 'Brands' },
  { target: 5, label: 'Countries' },
  { target: 3, label: 'Years' },
];

export default function Metrics() {
  return (
    <section className="py-32 bg-acid text-black border-y-2 border-black">
      <div className="grid grid-cols-2 lg:grid-cols-4 w-full h-full divide-x divide-y lg:divide-y-0 divide-black/20 border-x border-black/20">
        {METRICS.map((m) => (
          <AnimatedCounter key={m.label} {...m} />
        ))}
      </div>
    </section>
  );
}
