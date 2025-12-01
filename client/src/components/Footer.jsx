// src/components/Footer.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

const eras = [
  {
    id: "ancient",
    label: "Древний мир",
    description:
      "Первые цивилизации, письменность, мифы и первые империи — отличное место, чтобы начать путешествие во времени.",
  },
  {
    id: "middle-ages",
    label: "Средневековье",
    description:
      "Рыцари, замки, крестовые походы и зарождение будущих государств Европы.",
  },
  {
    id: "new-time",
    label: "Новое время",
    description:
      "Открытие Америки, научные революции и первые глобальные империи.",
  },
  {
    id: "modern",
    label: "Новейшее время",
    description:
      "XX–XXI века: мировые войны, космос, компьютеры и интернет — история, которая продолжается прямо сейчас.",
  },
];

const facts = [
  "Самые первые известные письменные законы были созданы в Месопотамии за ~2000 лет до н.э.",
  "Средневековые студенты иногда учились латинскому по текстам комедий и сатир — не всё было таким уж мрачным.",
  "Во время Второй мировой войны союзники активно использовали надувные танки и самолёты для дезинформации врага.",
  "Первая в мире «компьютерная ошибка» была буквальной — мотылёк, застрявший в реле ЭВМ в 1947 году.",
  "Древние греки уже спорили, полезны ли молодёжи новые технологии и привычки — ничего нового под солнцем.",
];

const Footer = () => {
  const [selectedEraId, setSelectedEraId] = useState("modern");
  const [factIndex, setFactIndex] = useState(0);

  // пасхалка
  const [secretClicks, setSecretClicks] = useState(0);
  const [showSecret, setShowSecret] = useState(false);

  const selectedEra =
    eras.find((era) => era.id === selectedEraId) ?? eras[0];

  const handleNextFact = () => {
    setFactIndex((prev) => (prev + 1) % facts.length);
  };

  const handleRandomFact = () => {
    let next = Math.floor(Math.random() * facts.length);
    if (facts.length > 1 && next === factIndex) {
      next = (next + 1) % facts.length;
    }
    setFactIndex(next);
  };

  const handleSecretClick = () => {
    setSecretClicks((prev) => {
      const next = prev + 1;
      if (next >= 3 && !showSecret) {
        setShowSecret(true);
      }
      return next;
    });
  };

  return (
    <footer className="mt-8 bg-slate-950 text-slate-200 border-t border-slate-800">
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* Верхний блок-сообщение */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-300 text-slate-900 text-sm animate-pulse">
                H
              </span>
              История — это не только даты.
            </h2>
            <p className="text-slate-400 text-sm max-w-xl">
              Мы собираем эпохи, события и тесты в одном месте, чтобы ты мог(ла)
              учиться небольшими шагами и видеть свой прогресс как на карте
              путешествия.
            </p>
          </div>

          {/* Кнопка-навигация вместо console.log */}
          <Link
            to="/periods"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-900 text-sm font-medium hover:bg-white hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            📚 Начать изучение
          </Link>
        </div>

        {/* Основной контент футера */}
        <div className="grid gap-8 md:grid-cols-3">
          {/* Колонка 1 — навигация */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Навигация
            </h3>
            <div className="flex flex-col gap-2 text-sm">
              <Link
                to="/"
                className="group text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1"
              >
                <span className="transition-transform group-hover:translate-x-0.5">
                  • Главная
                </span>
              </Link>
              <Link
                to="/periods"
                className="group text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1"
              >
                <span className="transition-transform group-hover:translate-x-0.5">
                  • Периоды
                </span>
              </Link>
              <Link
                to="/tests"
                className="group text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1"
              >
                <span className="transition-transform group-hover:translate-x-0.5">
                  • Тесты
                </span>
              </Link>
              <Link
                to="/about"
                className="group text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1"
              >
                <span className="transition-transform group-hover:translate-x-0.5">
                  • О проекте
                </span>
              </Link>
              <Link
                to="/profile"
                className="group text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1"
              >
                <span className="transition-transform group-hover:translate-x-0.5">
                  • Доска почёта
                </span>
                <span className="text-[10px] text-emerald-300 group-hover:opacity-100 opacity-80 transition-opacity">
                  (в профиле)
                </span>
              </Link>
            </div>
          </div>

          {/* Колонка 2 — выбор эпохи */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Настрой своё путешествие во времени
            </h3>
            <p className="text-xs text-slate-400">
              Выбери эпоху, с которой ты хочешь начать. Потом можно перейти к
              ленте времени или тестам по ней.
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              {eras.map((era) => {
                const isActive = era.id === selectedEraId;
                return (
                  <button
                    key={era.id}
                    type="button"
                    onClick={() => setSelectedEraId(era.id)}
                    className={`px-3 py-1.5 rounded-full text-xs md:text-sm border transition-all flex items-center gap-1 ${
                      isActive
                        ? "border-slate-100 bg-slate-100 text-slate-900 shadow-sm scale-[1.03]"
                        : "border-slate-700 text-slate-300 hover:border-slate-400 hover:text-white hover:-translate-y-0.5"
                    }`}
                  >
                    <span>{era.label}</span>
                    {isActive && (
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-500 opacity-50" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-900" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 text-xs md:text-sm text-slate-300 bg-slate-900/60 border border-slate-700 rounded-lg p-3 transition-all">
              {selectedEra.description}
              <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
                <Link
                  to="/periods"
                  className="inline-flex items-center gap-1 text-amber-200 hover:text-amber-100 transition-colors"
                >
                  Перейти к периодам →
                </Link>
                <Link
                  to="/tests"
                  className="inline-flex items-center gap-1 text-sky-200 hover:text-sky-100 transition-colors"
                >
                  Тесты по эпохам →
                </Link>
              </div>
            </div>
          </div>

          {/* Колонка 3 — «Факт дня» */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Маленький факт из большой истории
            </h3>
            <p className="text-xs text-slate-400">
              Нажимай, чтобы переключить факт. Отличный формат «одна мысль —
              один день».
            </p>
            <div className="mt-2 bg-slate-900/70 border border-slate-700 rounded-lg p-3 text-xs md:text-sm text-slate-200 transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-lg">
              <p>💡 {facts[factIndex]}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleNextFact}
                className="px-3 py-1.5 rounded-full bg-slate-800 text-slate-100 text-xs hover:bg-slate-700 hover:-translate-y-0.5 transition-all"
              >
                Следующий факт
              </button>
              <button
                type="button"
                onClick={handleRandomFact}
                className="px-3 py-1.5 rounded-full border border-slate-600 text-slate-200 text-xs hover:border-slate-300 hover:text-white hover:-translate-y-0.5 transition-all"
              >
                Случайный факт
              </button>
            </div>
          </div>
        </div>

        {/* Пасхалка — скрытый знак */}
        {showSecret && (
          <div className="rounded-2xl border border-amber-400/60 bg-amber-50/5 px-4 py-3 text-[11px] text-amber-100 flex items-center gap-2 animate-pulse">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-300 text-slate-900 text-xs font-bold">
              ★
            </span>
            <span>
              Ты нашёл скрытый знак хрониста. Это значит, что ты относишься к
              тем, кто внимательно исследует интерфейсы — как настоящий
              исследователь истории.
            </span>
          </div>
        )}

        {/* Нижняя полоса */}
        <div className="pt-4 border-t border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-[11px] text-slate-500">
          <div className="flex-1">
            © {new Date().getFullYear()} Учебный проект «История».{" "}
            <span className="hidden sm:inline">
              Сделано для того, чтобы изучение истории было ближе к игре, чем к
              зубрёжке.
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="cursor-default">
              🏆 Доска почёта: смотри лучшие результаты в профиле.
            </span>

            {/* Секретный маленький знак */}
            <button
              type="button"
              onClick={handleSecretClick}
              className="relative inline-flex h-4 w-4 items-center justify-center rounded-full border border-slate-700/60 text-[9px] text-slate-500 opacity-40 hover:opacity-100 hover:text-amber-200 hover:border-amber-300 transition-all"
              title=" "
            >
              {/* Еле заметный символ, который можно «найти» */}
              <span className="relative z-10">⋆</span>
              <span className="pointer-events-none absolute inline-flex h-full w-full rounded-full border border-amber-300/40 animate-ping opacity-0 hover:opacity-60" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
