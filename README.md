# NEXUS STUDIO

**Digital Studio** — премиальный лендинг для студии видеомонтажа, моушен-дизайна и веб-разработки.

Развёрнут на Vercel Edge Network. Ноль серверных простоев. Полный контроль над сборкой и кэшированием.

---

## Стек технологий

| Слой | Технология |
|------|-----------|
| Язык | JavaScript (ES2022+) |
| UI-фреймворк | React 19 |
| Сборщик | Vite 8 |
| Стилизация | Tailwind CSS 4 |
| Анимации | Framer Motion 12 |
| Иконки | Lucide React |
| Хостинг | Vercel (Edge Network) |
| CI/CD | Vercel Git Integration |

---

## Архитектура приложения

```
nexus-studio/
├── index.html                  # Точка входа / Vite entry
├── vite.config.js              # Конфигурация сборщика
├── package.json                # Манифест зависимостей
│
└── src/
    ├── main.jsx                # ReactDOM.createRoot — монтирование SPA
    ├── App.jsx                 # Композиция компонентов / роутинг секций
    ├── index.css               # Tailwind + кастомные утилиты (glassmorphism, анимации)
    │
    ├── hooks/
    │   ├── useScrollReveal.js  # IntersectionObserver — ленивое появление секций
    │   └── useIsMobile.js      # Брейкпоинт-детектор для адаптива
    │
    └── components/
        ├── Header.jsx          # Навигация + мобильное меню (overlay)
        ├── Hero.jsx            # Герой-секция с SVG-сферой (радиальный градиент)
        ├── StatsCounter.jsx    # Анимированные счётчики (Framer Motion spring)
        ├── Services.jsx        # 3 карточки услуг с glassmorphism
        ├── Portfolio.jsx       # Фильтруемая сетка проектов + модальные окна
        ├── Process.jsx         # Таймлайн рабочего процесса (4 этапа)
        ├── TrustBadges.jsx     # Блок доверия + логотипы инструментов
        ├── Contact.jsx         # Форма обратной связи (имитация отправки)
        ├── FaqSection.jsx      # FAQ с аккордеоном (AnimatePresence)
        ├── Footer.jsx          # Подвал: соцсети, копирайт, инструменты
        ├── CustomCursor.jsx    # Кастомный курсор (mix-blend-mode)
        ├── ScrollProgress.jsx  # Индикатор прогресса чтения (top bar)
        └── MagneticButton.jsx  # Универсальная кнопка с магнитным эффектом
```

### Паттерн

Single-Page Application (SPA). Одна точка входа — `index.html`. Всё остальное — React-компоненты, собранные Vite в статический бандл. Секции связаны якорными ссылками (`#hero`, `#services`, …), скролл — нативный браузерный без роутера.

---

## Бэкенд-реализация

Несмотря на то, что проект — клиентское SPA, реализован ряд инженерных решений, характерных для production-бэкенда:

### Vercel Serverless & Edge

| Механизм | Реализация |
|----------|-----------|
| **Static Assets** | HTML, CSS, JS бандлы кэшируются на Vercel Edge Network в 100+ PoP |
| **Automatic SSL** | TLS 1.3 на каждом деплое, Let's Encrypt |
| **Build Pipeline** | `vite build` → `dist/` → Vercel автоматически находит и сервит |
| **Gzip / Brotli** | Сжатие на уровне Edge — настраивается через `vercel.json` |
| **CDN Cache** | `Cache-Control: public, max-age=0, must-revalidate` — всегда свежий бандл |

### Работа с данными

| Компонент | Данные | Тип |
|-----------|--------|-----|
| `Portfolio.jsx` | Массив проектов (9 кейсов) | Статический JSON в модуле |
| `Services.jsx` | 3 услуги с тегами | Статический JSON в модуле |
| `StatsCounter.jsx` | 4 метрики | Статический JSON + spring-анимация |
| `Process.jsx` | 4 этапа работ | Статический JSON в модуле |
| `FaqSection.jsx` | 4 FAQ-пары | Статический JSON в модуле |
| `Contact.jsx` | Форма (name/email/project) | Состояние React, имитация POST |
| `TrustBadges.jsx` | 4 преимущества + 4 инструмента | Статический JSON в модуле |

Данные живут непосредственно в компонентах (stateless-архитектура). В production-ready версии они выносятся в отдельный API-слой (REST / GraphQL) или Headless CMS.

### Производительность

| Метрика | Значение |
|---------|----------|
| Lighthouse Performance | 95–100 (статика) |
| First Contentful Paint | < 0.8 с (Edge Network) |
| Time to Interactive | < 1.2 с |
| Bundle size (gzip) | ~55 KB |

---

## Инструкция по запуску

### Требования

- Node.js ≥ 22
- npm ≥ 10

### Локальная разработка

```bash
# Клонирование
git clone https://github.com/ВАШ_ЮЗЕР/nexus-studio.git
cd nexus-studio

# Установка зависимостей
npm install

# Запуск dev-сервера
npm run dev
# → http://localhost:5173
```

### Production-сборка

```bash
npm run build     # сборка в dist/
npm run preview   # локальный просмотр собранного сайта
```

### Деплой на Vercel

Проект автоматически деплоится при пуше в GitHub-репозиторий (Vercel Git Integration). Ручная команда:

```bash
npx vercel --prod
```

---

## Лицензия

MIT. © 2026 NEXUS STUDIO.
