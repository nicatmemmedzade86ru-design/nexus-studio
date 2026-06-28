import { ShieldCheck, MessageCircle, BarChart3, Lock } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const BADGES = [
  {
    icon: Lock,
    title: 'Фиксированная цена',
    desc: 'Стоимость проекта закрепляется в договоре и не изменится в процессе, даже если потребуются дополнительные правки.',
  },
  {
    icon: MessageCircle,
    title: 'Всегда на связи',
    desc: 'Поддержка проекта и правки в течение 14 дней после сдачи — бесплатно. Отвечаем в Telegram в течение 2 часов.',
  },
  {
    icon: ShieldCheck,
    title: 'Гарантия качества',
    desc: 'На веб-проекты — 3 месяца технической гарантии. На видео — бесплатная пересборка, если что-то пошло не так.',
  },
  {
    icon: BarChart3,
    title: 'Прозрачная отчетность',
    desc: 'Вы видите прогресс в реальном времени. Мы не исчезаем на недели — каждый этап согласовывается с вами.',
  },
];

const TOOLS = [
  { name: 'DaVinci Resolve', src: 'https://img.icons8.com/color/48/davinci-resolve.png' },
  { name: 'Figma', src: 'https://img.icons8.com/color/48/figma--v1.png' },
  { name: 'VS Code', src: 'https://img.icons8.com/color/48/visual-studio-code-2019.png' },
  { name: 'Framer', src: 'https://cdn.simpleicons.org/framer/666666' },
];

export default function TrustBadges() {
  const ref = useScrollReveal();

  return (
    <section className="py-20 px-6 max-w-5xl mx-auto">
      <div ref={ref} className="reveal text-center mb-14">
        <span className="text-[#0052FF] text-xs tracking-[0.2em] font-medium">ПОЧЕМУ НАМ ДОВЕРЯЮТ</span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 tracking-tight">
          Работаем честно и на результат
        </h2>
      </div>

      {/* Badges grid */}
      <div className="grid sm:grid-cols-2 gap-4 mb-16">
        {BADGES.map((badge) => {
          const Icon = badge.icon;
          return (
            <div
              key={badge.title}
              className="glass-card rounded-2xl p-6 flex items-start gap-4 hover:border-[#0052FF]/20 transition-all duration-300 card-glow"
            >
              <div className="w-11 h-11 rounded-xl bg-[#0052FF]/10 flex items-center justify-center shrink-0">
                <Icon size={20} className="text-[#0052FF]" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white mb-1">{badge.title}</h3>
                <p className="text-xs text-[#A3A3A3] leading-relaxed">{badge.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tools */}
      <div className="text-center">
        <p className="text-[10px] uppercase tracking-[0.2em] text-[#A3A3A3]/50 mb-5">
          Работаем в лучших инструментах
        </p>
        <div className="flex items-center justify-center gap-8 flex-wrap">
          {TOOLS.map((tool) => (
            <div
              key={tool.name}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1A1A1A]/50 border border-[#262626]"
            >
              <img
                src={tool.src}
                alt={tool.name}
                className="w-6 h-6"
                loading="lazy"
              />
              <span className="text-xs text-[#A3A3A3]/70 tracking-wide">{tool.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
