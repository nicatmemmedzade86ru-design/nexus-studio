import { Video, Sparkles, Code } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const SERVICES = [
  {
    icon: Video,
    title: 'Video Production & Editing',
    description:
      'Профессиональный монтаж Reels, YouTube-роликов, экспертного контента. Цветокоррекция, работа со звуком, финальная обработка.',
    details: ['Reels & Shorts', 'YouTube Production', 'Color Grading', 'Sound Design'],
  },
  {
    icon: Sparkles,
    title: 'Motion Design',
    description:
      'Сложная графика, динамические титры, интро для брендов, 2D/3D-элементы, анимация логотипов.',
    details: ['Title Sequences', 'Brand Animation', '2D/3D Graphics', 'Kinetic Typography'],
  },
  {
    icon: Code,
    title: 'Web Development',
    description:
      'Разработка высокоскоростных сайтов, интеграция CMS, адаптивная верстка, анимации, премиальный UI/UX.',
    details: ['React / Next.js', 'CMS Integration', 'Animations', 'Performance'],
  },
];

export default function Services() {
  const titleRef = useScrollReveal();
  const card1Ref = useScrollReveal();
  const card2Ref = useScrollReveal();
  const card3Ref = useScrollReveal();

  return (
    <section id="services" className="py-28 px-6 max-w-7xl mx-auto">
      {/* Section title */}
      <div ref={titleRef} className="reveal mb-16">
        <span className="text-[#0052FF] text-xs tracking-[0.2em] font-medium">01 / SERVICES</span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 tracking-tight">
          What We Do
        </h2>
        <p className="text-[#A3A3A3] mt-3 max-w-xl">
          От идеи до готового продукта — полный цикл производства цифрового контента.
        </p>
      </div>

      {/* Glassmorphism cards grid */}
      <div className="grid md:grid-cols-3 gap-5">
        {SERVICES.map((service, i) => {
          const CardIcon = service.icon;
          const refs = [card1Ref, card2Ref, card3Ref];
          return (
            <div
              key={service.title}
              ref={refs[i]}
              className="reveal group relative glass-card rounded-2xl p-8 card-glow transition-all duration-500"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#0052FF]/5 to-transparent pointer-events-none" />

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-[#262626]/80 flex items-center justify-center mb-6 group-hover:bg-[#0052FF]/10 transition-colors duration-300">
                <CardIcon size={22} className="text-[#A3A3A3] group-hover:text-[#0052FF] transition-colors duration-300" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-white transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#A3A3A3] leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Detail tags */}
              <div className="flex flex-wrap gap-2">
                {service.details.map((d) => (
                  <span
                    key={d}
                    className="text-[11px] uppercase tracking-wider px-3 py-1 rounded-full border border-[#262626]/80 text-[#A3A3A3]/70 group-hover:border-[#0052FF]/30 group-hover:text-[#0052FF]/70 transition-all duration-300"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
