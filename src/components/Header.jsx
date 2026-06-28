import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import MagneticButton from './MagneticButton';

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const linkRefs = useRef([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[rgba(13,13,12,0.7)] backdrop-blur-2xl border-b border-[rgba(255,255,255,0.05)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            className="flex items-center gap-3 group"
            aria-label="NEXUS Home"
          >
            <span className="text-white font-extrabold text-xl tracking-[0.15em]">
              NEXUS
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-blink" />
              <span className="hidden sm:inline text-xs text-[#A3A3A3] tracking-wide">
                Available for projects
              </span>
            </span>
          </a>

          {/* Desktop nav — slide-out underline */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.href}
                ref={(el) => (linkRefs.current[i] = el)}
                href={link.href}
                className={`nav-slide text-sm text-[#A3A3A3] hover:text-white transition-colors duration-200 tracking-wide ${hoveredLink === i ? 'hovered' : ''}`}
                onMouseEnter={() => setHoveredLink(i)}
                onMouseLeave={() => setHoveredLink(null)}
                aria-label={`Navigate to ${link.label}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA — magnetic */}
          <MagneticButton as="a" href="#contact" strength={0.3}>
            <span className="hidden md:inline-flex items-center px-5 py-2.5 rounded-full border border-white/20 text-sm text-white bg-transparent hover:bg-white hover:text-black transition-all duration-300 tracking-wide cursor-pointer">
              Let&rsquo;s Talk
            </span>
          </MagneticButton>

          {/* Mobile burger */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Fullscreen mobile overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] mobile-menu-overlay bg-[#0D0D0C]/95 flex flex-col items-center justify-center">
          <button
            className="absolute top-6 right-6 text-white p-2"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={28} />
          </button>

          <nav className="flex flex-col items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="text-3xl text-[#A3A3A3] hover:text-white transition-colors duration-200 tracking-wider font-light"
                aria-label={`Navigate to ${link.label}`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleNavClick}
              className="mt-6 px-8 py-3 rounded-full bg-[#0052FF] text-white text-lg font-medium hover:bg-white hover:text-black transition-all duration-300"
              aria-label="Contact us"
            >
              Let’s Talk
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
