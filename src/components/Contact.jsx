import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader2, CheckCircle2, Calculator } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

export default function Contact() {
  const titleRef = useScrollReveal();
  const formRef = useScrollReveal();
  const [form, setForm] = useState({ name: '', email: '', project: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.project) return;

    setStatus('loading');

    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', project: '' });
      setTimeout(() => setStatus('idle'), 4000);
    }, 1500);
  };

  const isDisabled = status === 'loading' || status === 'success';

  return (
    <section id="contact" className="py-28 px-6 max-w-3xl mx-auto">
      {/* Section title */}
      <div ref={titleRef} className="reveal mb-16 text-center">
        <span className="text-[#0052FF] text-xs tracking-[0.2em] font-medium">
          03 / START A PROJECT
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 tracking-tight">
          Обсудить ваш проект
          <br />
          и получить бесплатный расчет
        </h2>
        <p className="text-[#A3A3A3] mt-3 max-w-lg mx-auto">
          Заполните форму — мы свяжемся с вами в течение 24 часов и предложим
          оптимальное решение с фиксированной ценой.
        </p>
      </div>

      {/* Trust guarantee strip */}
      <div className="flex flex-wrap justify-center gap-6 mb-12">
        <div className="flex items-center gap-2 text-xs text-[#A3A3A3]">
          <Calculator size={14} className="text-[#0052FF]" />
          <span>Бесплатный расчет стоимости</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-[#A3A3A3]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0052FF]/50" />
          <span>Ответ за 24 часа</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-[#A3A3A3]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0052FF]/50" />
          <span>Цена фиксируется в договоре</span>
        </div>
      </div>

      {/* Form */}
      <div ref={formRef} className="reveal">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Name */}
          <div className="relative">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              disabled={isDisabled}
              className="w-full bg-transparent text-white text-lg py-3 border-b border-[#262626] focus:border-[#0052FF] outline-none transition-all duration-300 placeholder:text-[#A3A3A3]/40 font-light tracking-wide input-glow disabled:opacity-50"
              aria-label="Your name"
            />
          </div>

          {/* Email */}
          <div className="relative">
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
              disabled={isDisabled}
              className="w-full bg-transparent text-white text-lg py-3 border-b border-[#262626] focus:border-[#0052FF] outline-none transition-all duration-300 placeholder:text-[#A3A3A3]/40 font-light tracking-wide input-glow disabled:opacity-50"
              aria-label="Your email"
            />
          </div>

          {/* Project description */}
          <div className="relative">
            <textarea
              name="project"
              value={form.project}
              onChange={handleChange}
              placeholder="Расскажите о вашем проекте: тип работ, сроки, бюджет, особые пожелания..."
              rows={4}
              required
              disabled={isDisabled}
              className="w-full bg-transparent text-white text-lg py-3 border-b border-[#262626] focus:border-[#0052FF] outline-none transition-all duration-300 placeholder:text-[#A3A3A3]/40 font-light tracking-wide resize-none input-glow disabled:opacity-50"
              aria-label="Project description"
            />
          </div>

          {/* Submit button */}
          <motion.button
            type="submit"
            disabled={isDisabled}
            className="relative w-full py-4 rounded-full font-semibold text-sm tracking-wide flex items-center justify-center gap-2 overflow-hidden transition-all duration-300 cursor-pointer"
            whileHover={{ scale: isDisabled ? 1 : 1.02 }}
            whileTap={{ scale: isDisabled ? 1 : 0.98 }}
            aria-label="Send request"
            style={{
              backgroundColor:
                status === 'success' ? '#166534' : status === 'loading' ? '#1A1A1A' : '#FFFFFF',
              color:
                status === 'success' ? '#FFFFFF' : status === 'loading' ? '#FFFFFF' : '#0D0D0C',
              border: status === 'loading' ? '1px solid rgba(255,255,255,0.15)' : 'none',
            }}
          >
            <AnimatePresence mode="wait">
              {status === 'idle' && (
                <motion.span
                  key="idle"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="flex items-center gap-2"
                >
                  Получить расчет стоимости
                  <Send size={16} />
                </motion.span>
              )}

              {status === 'loading' && (
                <motion.span
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  Отправляем...
                  <Loader2 size={16} className="animate-spinner" />
                </motion.span>
              )}

              {status === 'success' && (
                <motion.span
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  Заявка отправлена!
                  <CheckCircle2 size={16} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Success banner */}
          <AnimatePresence>
            {status === 'success' && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-center text-sm text-green-400"
              >
                ✓ Спасибо! Мы свяжемся с вами в ближайшие 24 часа.
              </motion.p>
            )}
          </AnimatePresence>
        </form>
      </div>
    </section>
  );
}
