import { useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import useScrollReveal from '../hooks/useScrollReveal';

const STATS = [
  { value: 50, suffix: '+', label: 'Выполненных проектов', detail: 'в срок и в рамках бюджета' },
  { value: 30, suffix: '%', label: 'Средний рост конверсии', detail: 'после редизайна наших клиентов' },
  { value: 3, suffix: 'M+', label: 'Суммарных просмотров', detail: 'на смонтированных Reels / YouTube' },
  { value: 100, suffix: '%', label: 'Гарантия дедлайнов', detail: 'соблюдаем сроки по договору' },
];

function AnimatedNumber({ target, suffix }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { stiffness: 60, damping: 25, restDelta: 0.5 });
  const rounded = useTransform(springValue, (v) => Math.round(v));

  if (isInView) {
    motionValue.set(target);
  }

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>{suffix}
    </span>
  );
}

export default function StatsCounter() {
  const ref = useScrollReveal();

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div
        ref={ref}
        className="reveal glass-panel rounded-3xl px-8 py-12 md:py-10"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                <AnimatedNumber target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-2 text-sm font-medium text-white/80">{stat.label}</div>
              <div className="text-xs text-[#A3A3A3] mt-0.5">{stat.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
