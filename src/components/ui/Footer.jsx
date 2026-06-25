const SOCIALS = [
  { label: 'TWITTER / X', href: '#' },
  { label: 'INSTAGRAM', href: '#' },
  { label: 'LINKEDIN', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white/50 border-t border-white/10 py-10 px-6 lg:px-20 flex flex-col md:flex-row justify-between items-center text-xs uppercase font-bold tracking-widest gap-4">
      <div>&copy; 2026 CREATIVE OPS. ALL RIGHTS RESERVED.</div>
      <div className="flex gap-8 cursor-hover-trigger">
        {SOCIALS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="hover:text-acid transition-colors"
          >
            {label}
          </a>
        ))}
      </div>
    </footer>
  );
}
