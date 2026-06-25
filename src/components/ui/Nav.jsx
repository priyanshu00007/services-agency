import { useState, useEffect, useRef } from 'react';
import { useRouter } from '../../context';

const LINKS = [
  { label: 'Work', section: 'showcase' },
  { label: 'Services', section: 'services' },
  { label: 'Studio', section: 'studio' },
  { label: 'Lab', section: 'lab' },
  { label: 'Insights', section: 'insights' },
  { label: 'Careers', section: 'careers' },
  { label: 'Contact', section: 'contact' },
];

function Hamburger({ open }) {
  return (
    <div className="relative w-6 h-5 flex flex-col justify-between cursor-hover-trigger">
      <span
        className={`block h-[2px] bg-current transition-all duration-300 origin-center ${
          open ? 'rotate-45 translate-y-[9px]' : ''
        }`}
      />
      <span
        className={`block h-[2px] bg-current transition-all duration-300 ${
          open ? 'opacity-0 scale-x-0' : ''
        }`}
      />
      <span
        className={`block h-[2px] bg-current transition-all duration-300 origin-center ${
          open ? '-rotate-45 -translate-y-[9px]' : ''
        }`}
      />
    </div>
  );
}

export default function Nav() {
  const { navigate } = useRouter();
  const [activeSection, setActiveSection] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    const ids = new Set(LINKS.map((l) => l.section));
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => { if (ids.has(s.id)) observer.observe(s); });
    return () => observer.disconnect();
  }, []);

  const handleNav = (section) => {
    const el = document.getElementById(section);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 px-4 lg:px-6 py-5 lg:py-6 flex justify-between items-center z-50 mix-blend-difference" style={{ background: menuOpen ? '#050505' : 'transparent' }}>
        <button
          id="nav-logo-target"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-xl lg:text-2xl font-bold uppercase tracking-tighter shrink-0"
        >
          CREATIVE OPS<span className="text-acid">&reg;</span>
        </button>

        <div className="hidden lg:flex gap-6 text-sm uppercase tracking-widest font-semibold cursor-hover-trigger">
          {LINKS.map(({ label, section }) => (
            <button
              key={section}
              onClick={() => handleNav(section)}
              className={`hover:text-acid transition-colors uppercase tracking-widest whitespace-nowrap ${
                activeSection === section ? 'text-acid' : ''
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-smoke cursor-hover-trigger z-[60]"
          aria-label="Toggle menu"
        >
          <Hamburger open={menuOpen} />
        </button>
      </nav>

      <div
        ref={overlayRef}
        className={`fixed inset-0 z-[45] bg-deep/95 backdrop-blur-xl transition-opacity duration-500 lg:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          ref={menuRef}
          className="h-full flex flex-col items-center justify-center gap-8 pt-20"
        >
          {LINKS.map(({ label, section }, i) => (
            <button
              key={section}
              onClick={() => handleNav(section)}
              className={`text-4xl sm:text-5xl font-bold uppercase tracking-tighter transition-all duration-300 cursor-hover-trigger ${
                activeSection === section
                  ? 'text-acid scale-110'
                  : 'text-smoke/60 hover:text-smoke hover:scale-105'
              }`}
              style={{
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateY(0)' : 'translateY(30px)',
                transitionDelay: menuOpen ? `${i * 60}ms` : '0ms',
                transitionDuration: '400ms',
                transitionProperty: 'opacity, transform',
              }}
            >
              {label}
            </button>
          ))}

          <div
            className="mt-12 text-center"
            style={{
              opacity: menuOpen ? 1 : 0,
              transitionDelay: menuOpen ? '450ms' : '0ms',
              transitionDuration: '500ms',
              transitionProperty: 'opacity',
            }}
          >
            <p className="text-acid text-xs uppercase tracking-[0.3em] font-bold mb-3">
              Get in touch
            </p>
            <a
              href="#"
              className="text-smoke/40 text-sm uppercase tracking-widest hover:text-acid transition-colors"
              onClick={(e) => { e.preventDefault(); handleNav('contact'); }}
            >
              HELLO@CREATIVEOPS.COM
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
