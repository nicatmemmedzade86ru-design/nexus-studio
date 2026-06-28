import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Eye, X, ExternalLink, TrendingUp, Target, Lightbulb } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const FILTERS = ['All', 'Video', 'Motion', 'Web'];

const PROJECTS = [
  {
    id: 1, category: 'Video',
    title: 'LUXE Brand Film',
    subtitle: 'Бренд-айдентика · 2025',
    result: '+250% вовлеченности в Instagram',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&q=80&auto=format&fit=crop',
    task: 'Создать имиджевый ролик для люксового бренда одежды, который передаст философию минимализма и премиального качества.',
    solution: 'Разработали визуальную концепцию в темных тонах с акцентным синим. Использовали slow-motion съемку, кинематографичный монтаж и атмосферный саунд-дизайн.',
    outcome: 'Ролик собрал 1.2M просмотров за первую неделю. Вовлеченность в Instagram выросла на 250%, бренд получил 40+ запросов от потенциальных партнеров.',
  },
  {
    id: 2, category: 'Video',
    title: 'Tech Summit Reel',
    subtitle: 'Конференция · 2025',
    result: '+180% охвата в LinkedIn',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80&auto=format&fit=crop',
    task: 'Осветить технологическую конференцию в формате динамичного ролика для соцсетей — передать энергетику мероприятия и ключевые моменты выступлений.',
    solution: 'Сняли с 5 точек параллельно, использовали динамичный монтаж с синхронизацией по битам музыки. Добавили титры ключевых цитат спикеров.',
    outcome: 'Видео набрало 500K просмотров. LinkedIn-охват вырос на 180%, конференция sold out на следующий год за 2 недели.',
  },
  {
    id: 3, category: 'Motion',
    title: 'ORBITAL Logo Reveal',
    subtitle: 'Анимация логотипа · 2025',
    result: '+60% запоминаемости бренда',
    image: 'https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=600&q=80&auto=format&fit=crop',
    task: 'Создать анимированный логотип для IT-стартапа в сфере космических технологий, который будет использоваться на сайте, презентациях и мерче.',
    solution: 'Спроектировали 3D-логотип с орбитальным движением частиц. Использовали реалистичные материалы и плавную цикличную анимацию.',
    outcome: 'Запоминаемость бренда выросла на 60% по данным A/B-тестирования. Стартап привлек $2M инвестиций, используя видео с анимацией в питч-деке.',
  },
  {
    id: 4, category: 'Motion',
    title: 'Kinetic Typography',
    subtitle: 'Explainer Series · 2024',
    result: '+120% удержания зрителей',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&q=80&auto=format&fit=crop',
    task: 'Оживить образовательный контент — сделать сложные темы понятными и визуально захватывающими с помощью тайпографики.',
    solution: 'Создали серию динамических видео с кинетической типографикой, которые синхронизируют текст с голосом диктора и ключевыми визуальными метафорами.',
    outcome: 'Удержание зрителей до конца видео выросло на 120%. Серию просмотрели 800K раз, курс, который он продвигал, продался на 300% больше плана.',
  },
  {
    id: 5, category: 'Web',
    title: 'MINIMAL Portfolio',
    subtitle: 'React / Tailwind · 2025',
    result: 'Lighthouse 98/100',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80&auto=format&fit=crop',
    task: 'Разработать портфолио для архитектурного бюро — минималистичный, быстрый сайт, который демонстрирует проекты без отвлечения на интерфейс.',
    solution: 'Собрали на Next.js с SSG. Реализовали masonry-сетку, ленивую загрузку изображений, плавные переходы между проектами и темный режим.',
    outcome: 'Сайт получил 98/100 в Lighthouse. Количество заявок с сайта выросло на 70%, а среднее время на странице увеличилось до 4:30 минут.',
  },
  {
    id: 6, category: 'Web',
    title: 'VELVET E-Commerce',
    subtitle: 'Next.js / Sanity · 2024',
    result: '+150% к конверсии',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80&auto=format&fit=crop',
    task: 'Переработать интернет-магазин премиальной косметики — старый сайт имел высокий показатель отказов и низкую конверсию на мобильных.',
    solution: 'Переписали фронтенд на Next.js с SSG/ISR. Внедрили микро-анимации, предзагрузку изображений, оптимизировали checkout до 2 кликов.',
    outcome: 'Конверсия выросла на 150%, показатель отказов снизился с 72% до 34%, скорость загрузки страниц уменьшилась с 5.2с до 0.8с.',
  },
  {
    id: 7, category: 'Motion',
    title: 'Abstract 3D Loop',
    subtitle: 'Экспериментальный · 2024',
    result: 'Featured on Behance',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80&auto=format&fit=crop',
    task: 'Создать цикличную 3D-анимацию для фона главного экрана технологического стартапа, которая будет работать в реальном времени в браузере.',
    solution: 'Разработали на WebGL с использованием Three.js. Абстрактные геометрические формы плавно трансформируются, создавая завораживающий фон без потери производительности.',
    outcome: 'Проект попал в топ Behance по разделу Motion Graphics. Стартап использовал анимацию в презентации для инвесторов и закрыл раунд на $5M.',
  },
  {
    id: 8, category: 'Video',
    title: 'NATURE Short Doc',
    subtitle: 'Документальный · 2024',
    result: 'Приз на кинофестивале',
    image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600&q=80&auto=format&fit=crop',
    task: 'Снять короткий документальный фильм о сохранении лесов для экологической NGO — нужен был эмоциональный, но не навязчивый тон повествования.',
    solution: 'Съемка в формате 6K с дронов и наземных камер. Цветокоррекция в DaVinci Resolve с природной палитрой. Минималистичное звуковое сопровождение.',
    outcome: 'Фильм получил приз зрительских симпатий на Eco Film Festival. NGO использовала видео в кампании и собрала $1.2M пожертвований.',
  },
  {
    id: 9, category: 'Web',
    title: 'AGENCY Dashboard',
    subtitle: 'Next.js / tRPC · 2025',
    result: '+40% продуктивности команды',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80&auto=format&fit=crop',
    task: 'Спроектировать и разработать внутреннюю CRM-панель для digital-агентства с десятками проектов и распределенной командой.',
    solution: 'Real-time дашборд на Next.js с tRPC и WebSockets. Drag-and-drop канбан, автоматическая генерация отчетов и интеграция с Telegram-уведомлениями.',
    outcome: 'Среднее время на управление проектами сократилось на 40%. Команда из 15 человек перестала терять задачи, просрочки снизились на 80%.',
  },
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const titleRef = useScrollReveal();

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio" className="py-28 px-6 max-w-7xl mx-auto">
      {/* Section title */}
      <div ref={titleRef} className="reveal mb-12">
        <span className="text-[#0052FF] text-xs tracking-[0.2em] font-medium">
          02 / SELECTED WORK
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 tracking-tight">
          Our Projects
        </h2>
        <p className="text-[#A3A3A3] mt-3 max-w-xl">
          Кейсы с реальными результатами. Нажмите на карточку, чтобы узнать детали.
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {FILTERS.map((f) => (
          <motion.button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`px-5 py-2 rounded-full text-sm tracking-wide transition-colors duration-300 cursor-pointer ${
              activeFilter === f
                ? 'bg-[#0052FF] text-white'
                : 'bg-transparent text-[#A3A3A3] border border-[#262626] hover:border-[#0052FF]/50 hover:text-white'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`Filter by ${f}`}
          >
            {f}
          </motion.button>
        ))}
      </div>

      {/* Animated project grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <PortfolioCard
              key={project.id}
              project={project}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Project modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function PortfolioCard({ project, onClick }) {
  const isVideo = project.category === 'Video' || project.category === 'Motion';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, y: -10 }}
      transition={{
        opacity: { duration: 0.35 },
        scale: { duration: 0.35 },
        y: { duration: 0.35 },
        layout: { type: 'spring', stiffness: 200, damping: 25 },
      }}
      onClick={onClick}
      className="group relative rounded-2xl overflow-hidden bg-[#1A1A1A] border border-[#262626] card-glow cursor-pointer"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
          loading="lazy"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-[#0D0D0C]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
          <motion.div
            className="w-14 h-14 rounded-full bg-[#0052FF]/90 flex items-center justify-center"
            initial={{ scale: 0.75 }}
            whileHover={{ scale: 1.1 }}
          >
            {isVideo ? (
              <Play size={22} className="text-white ml-0.5" />
            ) : (
              <Eye size={22} className="text-white" />
            )}
          </motion.div>
        </div>

        {/* Result badge */}
        <div className="absolute top-3 left-3 z-10">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0052FF]/20 backdrop-blur-sm border border-[#0052FF]/30 text-[10px] font-semibold text-[#0052FF] tracking-wide">
            <TrendingUp size={10} />
            {project.result}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#0052FF] font-medium">
          {project.category}
        </span>
        <h3 className="text-base font-semibold text-white mt-1 group-hover:text-[#0052FF] transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-xs text-[#A3A3A3] mt-0.5">{project.subtitle}</p>
        {/* Click hint on hover */}
        <p className="text-[10px] text-[#A3A3A3]/40 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Click to view case study →
        </p>
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[#0D0D0C]/80 backdrop-blur-xl" />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-panel rounded-3xl p-6 sm:p-10 border border-white/10"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#262626]/80 flex items-center justify-center hover:bg-[#0052FF]/20 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X size={16} className="text-white" />
        </button>

        {/* Category */}
        <span className="text-[#0052FF] text-[10px] uppercase tracking-[0.2em] font-medium">
          {project.category} · Case Study
        </span>

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 tracking-tight">
          {project.title}
        </h2>

        {/* Result badge */}
        <div className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0052FF]/10 border border-[#0052FF]/20 text-xs font-semibold text-[#0052FF]">
          <TrendingUp size={14} />
          {project.result}
        </div>

        {/* Image */}
        <div className="mt-6 rounded-xl overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full aspect-video object-cover"
            loading="lazy"
          />
        </div>

        {/* Task - Solution - Outcome */}
        <div className="mt-8 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-9 h-9 rounded-lg bg-[#0052FF]/10 flex items-center justify-center shrink-0 mt-0.5">
              <Target size={16} className="text-[#0052FF]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Задача</h3>
              <p className="text-sm text-[#A3A3A3] mt-1 leading-relaxed">{project.task}</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-9 h-9 rounded-lg bg-[#0052FF]/10 flex items-center justify-center shrink-0 mt-0.5">
              <Lightbulb size={16} className="text-[#0052FF]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Решение</h3>
              <p className="text-sm text-[#A3A3A3] mt-1 leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-9 h-9 rounded-lg bg-[#0052FF]/10 flex items-center justify-center shrink-0 mt-0.5">
              <ExternalLink size={16} className="text-[#0052FF]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Результат</h3>
              <p className="text-sm text-[#A3A3A3] mt-1 leading-relaxed">{project.outcome}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
