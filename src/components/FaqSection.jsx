import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const FAQS = [
  {
    q: 'Какие сроки выполнения проектов?',
    a: 'Сроки зависят от сложности задачи. Видеоролик для соцсетей — от 3 до 7 дней. Полноценный сайт — от 2 до 6 недель. Моушен-проект — от 5 до 14 дней. Точные сроки обсуждаем после брифа.',
  },
  {
    q: 'Работаете ли вы с зарубежными заказчиками?',
    a: 'Да, мы работаем с клиентами по всему миру. Все коммуникации ведутся на английском или русском языке. Оплата принимается через Wise, Payoneer или криптовалюту.',
  },
  {
    q: 'Какие форматы и объемы вы принимаете?',
    a: 'Мы работаем с проектами любого масштаба — от коротких Reels до полноценных документальных фильмов, от лендингов до многостраничных платформ. Главное — качественная постановка задачи.',
  },
  {
    q: 'Предоставляете ли вы поддержку после сдачи проекта?',
    a: 'Да. После завершения проекта мы предоставляем 30 дней бесплатной поддержки для правок и доработок. На веб-проекты действует гарантия 3 месяца на техническую стабильность.',
  },
];

export default function FaqSection() {
  const titleRef = useScrollReveal();
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="faq" className="py-28 px-6 max-w-3xl mx-auto">
      <div ref={titleRef} className="reveal mb-14">
        <span className="text-[#0052FF] text-xs tracking-[0.2em] font-medium">
          05 / FAQ
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 tracking-tight">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="space-y-3">
        {FAQS.map((faq, i) => (
          <div
            key={i}
            className="group rounded-2xl border border-[#262626] bg-[#1A1A1A]/60 backdrop-blur-sm overflow-hidden transition-colors duration-300 hover:border-[#262626]/80"
          >
            <button
              onClick={() => toggle(i)}
              className="w-full flex items-center justify-between px-6 py-5 text-left"
              aria-expanded={openIndex === i}
              aria-controls={`faq-answer-${i}`}
            >
              <span className="text-sm sm:text-base font-medium text-white/90 group-hover:text-white transition-colors pr-4">
                {faq.q}
              </span>
              <motion.span
                animate={{ rotate: openIndex === i ? 45 : 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="shrink-0 w-6 h-6 flex items-center justify-center rounded-full border border-[#262626] text-[#A3A3A3]"
              >
                <Plus size={14} />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {openIndex === i && (
                <motion.div
                  key="answer"
                  id={`faq-answer-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-5 text-sm text-[#A3A3A3] leading-relaxed">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
