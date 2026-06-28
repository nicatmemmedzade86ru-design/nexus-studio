import { ArrowUpRight } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';
import MagneticButton from './MagneticButton';

export default function Hero() {
  const revealRef = useScrollReveal();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-20"
    >
      {/* Animated background sphere */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="animate-rotate-slow">
          <div className="animate-float">
            <svg width="600" height="600" viewBox="0 0 600 600" className="opacity-[0.04]">
              <defs>
                <radialGradient id="sphereGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#0052FF" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#0052FF" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#0052FF" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="300" cy="300" r="280" fill="url(#sphereGrad)" />
              <circle
                cx="300" cy="300" r="280"
                fill="none"
                stroke="#0052FF"
                strokeWidth="0.5"
                strokeOpacity="0.15"
              />
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
                <line
                  key={angle}
                  x1="300" y1="300"
                  x2={300 + 280 * Math.cos((angle * Math.PI) / 180)}
                  y2={300 + 280 * Math.sin((angle * Math.PI) / 180)}
                  stroke="#0052FF"
                  strokeWidth="0.3"
                  strokeOpacity="0.1"
                />
              ))}
              {[60, 120, 180, 240, 300].map((r) => (
                <circle
                  key={r}
                  cx="300" cy="300"
                  r={r}
                  fill="none"
                  stroke="#0052FF"
                  strokeWidth="0.3"
                  strokeOpacity="0.08"
                />
              ))}
              <path
                d="M 100 300 A 200 200 0 0 1 500 300"
                fill="none"
                stroke="#0052FF"
                strokeWidth="0.5"
                strokeOpacity="0.12"
              />
              <path
                d="M 120 300 A 180 180 0 0 0 480 300"
                fill="none"
                stroke="#0052FF"
                strokeWidth="0.5"
                strokeOpacity="0.12"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-[#0052FF]/20 rounded-full animate-float" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-[#0052FF]/15 rounded-full animate-float" style={{ animationDelay: '1.5s' }} />
        <div className="absolute bottom-1/3 left-1/3 w-1 h-1 bg-[#0052FF]/10 rounded-full animate-float" style={{ animationDelay: '2.5s' }} />
      </div>

      {/* Content */}
      <div ref={revealRef} className="relative z-10 max-w-4xl mx-auto text-center reveal">
        {/* Small tag */}
        <div className="inline-flex items-center gap-2 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0052FF]" />
          <span className="text-xs uppercase tracking-[0.2em] text-[#A3A3A3] font-medium">
            Digital Studio Est. 2020
          </span>
        </div>

        {/* Gradient heading: white → silver */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-[0.92] tracking-[-0.04em] text-gradient-hero mb-6">
          WE CRAFT
          <br />
          DIGITAL
          <br />
          EXPERIENCE
        </h1>

        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#A3A3A3] leading-relaxed mb-10">
          High-end видеомонтаж, моушен-дизайн и веб-разработка
          для брендов, которые хотят выделяться.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <MagneticButton as="a" href="#portfolio" strength={0.25}>
            <span className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#0052FF] text-white font-medium text-sm tracking-wide hover:scale-105 transition-all duration-300 cursor-pointer">
              View Work
              <ArrowUpRight size={18} className="group-hover:rotate-45 transition-transform duration-300" />
            </span>
          </MagneticButton>
          <MagneticButton as="a" href="#services" strength={0.25}>
            <span className="inline-flex items-center px-8 py-3.5 rounded-full border border-white/20 text-white/80 font-medium text-sm tracking-wide hover:border-[#0052FF] hover:text-white transition-all duration-300 cursor-pointer">
              Our Services
            </span>
          </MagneticButton>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#A3A3A3]/50">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#0052FF]/50 to-transparent" />
      </div>
    </section>
  );
}
