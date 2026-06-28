import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileEdit, Palette, Code, Rocket } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const STEPS = [
  {
    icon: FileEdit,
    num: '01',
    title: 'Брифинг и Аналитика',
    desc: 'Обсуждаем цели, анализируем конкурентов, утверждаем ТЗ. Вы получаете четкое понимание сроков, бюджета и результата.',
    items: ['CEO-брифинг', 'Анализ конкурентов', 'Смета и сроки'],
  },
  {
    icon: Palette,
    num: '02',
    title: 'Концепт и Дизайн',
    desc: 'Создаем интерактивный прототип и утверждаем визуальный стиль в Figma. Никакого кода — только дизайн и согласование.',
    items: ['Мудборд', 'Дизайн-концепция', 'Утверждение'],
  },
  {
    icon: Code,
    num: '03',
    title: 'Разработка и Монтаж',
    desc: 'Пишем чистый код, собираем динамичный видеоряд, добавляем графику и анимацию. Каждый этап вы видите в процессе.',
    items: ['Верстка / Монтаж', 'Анимация', 'Промежуточные сдачи'],
  },
  {
    icon: Rocket,
    num: '04',
    title: 'Тестирование и Запуск',
    desc: 'Проверяем скорость на Lighthouse, сдаем проект в срок и передаем все исходники. Вы получаете готовый продукт.',
    items: ['QA и оптимизация', 'Финал', 'Передача исходников'],
  },
];

export default function Process() {
  const titleRef = useScrollReveal();
  const [hovered, setHovered] = useState(null);

  return (
    <section id="process" className="py-28 px-6 max-w-7xl mx-auto">
      <div ref={titleRef} className="reveal mb-16">
        <span className="text-[#0052FF] text-xs tracking-[0.2em] font-medium">
          04 / PROCESS
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 tracking-tight">
          How We Work
        </h2>
        <p className="text-[#A3A3A3] mt-3 max-w-xl">
          Прозрачный процесс от брифа до запуска. Вы на каждом этапе знаете, что происходит.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line — desktop */}
        <div className="hidden lg:block absolute left-[44px] top-8 bottom-8 w-px bg-[#262626]" />

        {/* Steps */}
        <div className="space-y-6 lg:space-y-0">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            const isHovered = hovered === i;

            return (
              <div
                key={step.num}
                className={`relative lg:flex items-start gap-8 group cursor-default transition-all duration-500 ${
                  i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{ paddingTop: i > 0 ? 'lg: 2rem' : '0' }}
              >
                {/* Step circle + line */}
                <div className="hidden lg:flex flex-col items-center shrink-0 pt-2">
                  <motion.div
                    className="relative z-10 w-[88px] h-[88px] rounded-full flex items-center justify-center bg-[#1A1A1A] border border-[#262626] transition-all duration-500"
                    animate={{
                      borderColor: isHovered ? '#0052FF' : '#262626',
                      boxShadow: isHovered
                        ? '0 0 30px rgba(0, 82, 255, 0.15), 0 0 60px rgba(0, 82, 255, 0.05)'
                        : '0 0 0px transparent',
                    }}
                  >
                    <Icon
                      size={28}
                      className={`transition-colors duration-300 ${
                        isHovered ? 'text-[#0052FF]' : 'text-[#A3A3A3]'
                      }`}
                    />
                  </motion.div>
                </div>

                {/* Content card */}
                <motion.div
                  className={`flex-1 glass-card rounded-2xl p-6 lg:p-8 transition-all duration-500 ${
                    isHovered ? 'border-[#0052FF]/30' : ''
                  }`}
                  animate={{
                    borderColor: isHovered ? 'rgba(0, 82, 255, 0.3)' : 'rgba(255, 255, 255, 0.05)',
                    boxShadow: isHovered
                      ? '0 0 30px rgba(0, 82, 255, 0.08)'
                      : '0 0 0px transparent',
                  }}
                >
                  {/* Mobile icon */}
                  <div className="flex lg:hidden items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-[#262626] flex items-center justify-center">
                      <Icon size={18} className="text-[#0052FF]" />
                    </div>
                    <span className="text-[#0052FF] text-xs font-mono">{step.num}</span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      {/* Step number — desktop */}
                      <span className="hidden lg:inline text-[#0052FF] text-xs font-mono tracking-wider mb-2 block">
                        {step.num}
                      </span>
                      <h3
                        className={`text-xl font-semibold transition-colors duration-300 ${
                          isHovered ? 'text-white' : 'text-white/90'
                        }`}
                      >
                        {step.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-[#A3A3A3] mt-3 leading-relaxed max-w-xl">
                    {step.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {step.items.map((item) => (
                      <span
                        key={item}
                        className={`text-[11px] uppercase tracking-wider px-3 py-1 rounded-full border transition-all duration-300 ${
                          isHovered
                            ? 'border-[#0052FF]/30 text-[#0052FF]/70'
                            : 'border-[#262626] text-[#A3A3A3]/70'
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Spacer for alternating layout */}
                <div className="hidden lg:block flex-1" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
