// src/pages/HomePage.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Иллюстрации из проекта (положи их в src/assets)
import heroImage from "../assets/history-hero.jpg";
import ancientImage from "../assets/history-ancient.jpg";
import medievalImage from "../assets/history-medieval.jpg";
import modernImage from "../assets/history-modern.jpg";

const timelinePreview = [
  {
    id: "ancient",
    label: "Древний мир",
    years: "до н.э. — V век",
    description:
      "Появление первых цивилизаций, Египет, Месопотамия, Греция и Рим. Формируются города, законы и письменность.",
    image: ancientImage,
    slug: "ancient",
  },
  {
    id: "middle-ages",
    label: "Средневековье",
    years: "V — XV века",
    description:
      "Рыцари, замки, крестовые походы, рождение университетов и городов. Формируется облик современной Европы.",
    image: medievalImage,
    slug: "middle-ages",
  },
  {
    id: "modern",
    label: "Новейшее время",
    years: "XX — XXI века",
    description:
      "Мировые войны, холодная война, распад империй и цифровая революция. Мир становится глобальным и связанным.",
    image: modernImage,
    slug: "modern",
  },
];

const funFacts = [
  "Первые письменные законы появились более 4 000 лет назад — задолго до интернета и смартфонов.",
  "В Средневековье университетские студенты уже устраивали забастовки и отстаивали свои права.",
  "Современный интернет вырос из военного проекта и сначала вообще не был рассчитан на обычных людей.",
  "В Древней Греции голосовать могли далеко не все — женщин, рабов и иностранцев просто не допускали.",
];

const HomePage = () => {
  const { user, isAuthenticated } = useAuth();
  const [activePeriodId, setActivePeriodId] = useState("ancient");
  const [factIndex, setFactIndex] = useState(0);

  const activePeriod =
    timelinePreview.find((p) => p.id === activePeriodId) || timelinePreview[0];

  const nextFact = () => {
    setFactIndex((prev) => (prev + 1) % funFacts.length);
  };

  return (
    <main className="space-y-8">
      {/* HERO-БЛОК */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 md:p-8 text-slate-50 relative overflow-hidden">
        {/* Лёгкое декоративное свечение */}
        <div className="pointer-events-none absolute inset-0 opacity-40 mix-blend-screen">
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-sky-500 blur-3xl" />
          <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-amber-400 blur-3xl" />
        </div>

        <div className="relative grid gap-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-center">
          <div className="space-y-4">
            <p className="inline-flex items-center gap-2 rounded-full bg-slate-800/70 border border-slate-700 px-3 py-1 text-[11px] uppercase tracking-wide">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Интерактивное изучение истории
            </p>
            <h1 className="text-3xl md:text-4xl font-semibold leading-tight">
              История, которую хочется{" "}
              <span className="text-amber-300">изучать</span>, а не зубрить
            </h1>
            <p className="text-sm md:text-base text-slate-200 max-w-xl">
              Лента времени, короткие лекции и тесты с системой баллов. 
              Исследуй эпохи, прокачивай знания и смотри своё место в доске почёта.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/periods"
                className="inline-flex items-center justify-center rounded-full bg-amber-300 text-slate-900 text-sm font-medium px-4 py-2 hover:bg-amber-200 hover:shadow transition-all"
              >
                Начать с ленты времени
              </Link>
              <Link
                to="/tests"
                className="inline-flex items-center justify-center rounded-full border border-slate-500 text-slate-50 text-sm px-4 py-2 hover:bg-slate-800/80 transition-all"
              >
                Перейти к тестам
              </Link>
            </div>

            <div className="flex flex-wrap gap-3 pt-2 text-[11px] text-slate-300">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-8 rounded-full bg-emerald-400" />
                <span>Короткие лекции перед каждым тестом</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-8 rounded-full bg-sky-400" />
                <span>Баллы и доска почёта в профиле</span>
              </div>
            </div>
          </div>

          {/* Правая часть: иллюстрация + мини-превью профиля/прогресса */}
          <div className="space-y-3">
            <div className="relative rounded-3xl overflow-hidden border border-slate-700 bg-slate-950/40 shadow-xl">
              <img
                src={heroImage}
                alt="Историческая иллюстрация"
                className="h-48 w-full object-cover opacity-90"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/70 to-transparent p-3">
                <p className="text-[11px] text-slate-200">
                  Перемещайся от Древнего мира до цифровой эпохи и проверяй себя
                  интерактивными тестами.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="rounded-2xl bg-slate-950/60 border border-slate-700 p-2">
                <div className="text-slate-300 mb-1">
                  {isAuthenticated
                    ? `Привет, ${user.name || user.email}!`
                    : "Гость"}
                </div>
                <p className="text-slate-400">
                  {isAuthenticated
                    ? "Все пройденные тесты и баллы сохраняются в твоём профиле."
                    : "Зарегистрируйся в профиле, чтобы сохранять баллы и попасть в доску почёта."}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-950/40 border border-slate-700 p-2">
                <div className="text-slate-300 mb-1 font-medium">
                  Быстрый старт
                </div>
                <ul className="space-y-0.5 text-slate-400">
                  <li>1. Выбери эпоху</li>
                  <li>2. Прочитай лекцию</li>
                  <li>3. Пройди тест → баллы</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* БЛОК: МИНИ-ЛЕНТА ВРЕМЕНИ */}
      <section className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-start">
        <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Интерактивная лента времени (превью)
              </h2>
              <p className="text-xs text-slate-600">
                Выбери эпоху: ниже появится краткое описание, картинка и ссылка
                на подробные материалы.
              </p>
            </div>
            <Link
              to="/periods"
              className="text-[11px] text-slate-500 hover:text-slate-900 underline-offset-2 hover:underline"
            >
              Открыть полную ленту →
            </Link>
          </div>

          {/* "шарики" по временной шкале */}
          <div className="relative mt-2 mb-3">
            <div className="h-0.5 w-full bg-slate-200 rounded-full" />
            <div className="flex justify-between -mt-1.5">
              {timelinePreview.map((period) => {
                const isActive = activePeriodId === period.id;
                return (
                  <button
                    key={period.id}
                    type="button"
                    onClick={() => setActivePeriodId(period.id)}
                    className="relative flex flex-col items-center gap-1 group"
                  >
                    <span
                      className={`h-4 w-4 rounded-full border-2 transition-all ${
                        isActive
                          ? "border-slate-900 bg-slate-900 scale-110"
                          : "border-slate-400 bg-white group-hover:border-slate-700"
                      }`}
                    />
                    <span
                      className={`text-[10px] font-medium ${
                        isActive
                          ? "text-slate-900"
                          : "text-slate-500 group-hover:text-slate-700"
                      }`}
                    >
                      {period.label}
                    </span>
                    <span className="text-[9px] text-slate-400">
                      {period.years}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Карточка активной эпохи */}
          <div className="grid gap-3 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)] items-stretch">
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-1">
                  {activePeriod.label}
                </h3>
                <p className="text-[11px] text-slate-500 mb-2">
                  {activePeriod.years}
                </p>
                <p className="text-xs text-slate-700">
                  {activePeriod.description}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link
                  to="/periods"
                  state={{ periodId: activePeriod.slug }}
                  className="inline-flex items-center justify-center px-3 py-1.5 rounded-full bg-slate-900 text-slate-50 text-[11px] font-medium hover:bg-slate-800 transition-all"
                >
                  Открыть материалы по эпохе
                </Link>
                <Link
                  to="/tests"
                  state={{ periodId: activePeriod.slug }}
                  className="inline-flex items-center justify-center px-3 py-1.5 rounded-full border border-slate-300 text-[11px] text-slate-700 hover:border-slate-500 hover:text-slate-900 transition-all"
                >
                  Перейти к тестам по эпохе
                </Link>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src={activePeriod.image}
                alt={activePeriod.label}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Блок: «Знаешь ли ты, что…» */}
        <div className="bg-white rounded-3xl border border-slate-200 p-4 flex flex-col justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Знаешь ли ты, что…
            </h2>
            <p className="text-xs text-slate-600 mb-2">
              Небольшие исторические факты, которые делают эпохи живыми.
            </p>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 min-h-[80px] flex items-center">
              {funFacts[factIndex]}
            </div>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] text-slate-500">
              Нажми, чтобы увидеть ещё один факт.
            </span>
            <button
              type="button"
              onClick={nextFact}
              className="inline-flex items-center justify-center px-3 py-1.5 rounded-full bg-slate-900 text-slate-50 text-[11px] font-medium hover:bg-slate-800 transition-all"
            >
              Следующий факт
            </button>
          </div>
        </div>
      </section>

      {/* БЛОК: КАК УСТРОЕНО ОБУЧЕНИЕ */}
      <section className="bg-white rounded-3xl border border-slate-200 p-4 md:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Как устроено обучение на сайте
            </h2>
            <p className="text-xs text-slate-600">
              Три шага, которые повторяются для каждой эпохи: лекция → тест →
              баллы в профиль.
            </p>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 flex flex-col gap-2">
            <div className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-slate-900 text-slate-50 text-xs font-semibold">
              1
            </div>
            <h3 className="text-sm font-semibold text-slate-900">
              Короткие лекции
            </h3>
            <p className="text-xs text-slate-700">
              Перед каждым тестом — компактный текст с ключевыми идеями. 
              Ничего лишнего, только то, что пригодится в вопросах.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 flex flex-col gap-2">
            <div className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-slate-900 text-slate-50 text-xs font-semibold">
              2
            </div>
            <h3 className="text-sm font-semibold text-slate-900">
              Тесты и мини-тесты
            </h3>
            <p className="text-xs text-slate-700">
              Для каждой темы — мини-тест, а для эпохи в целом — большой тест.
              После каждого виден процент и уровень: от «Новичка» до «Гуру».
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 flex flex-col gap-2">
            <div className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-slate-900 text-slate-50 text-xs font-semibold">
              3
            </div>
            <h3 className="text-sm font-semibold text-slate-900">
              Профиль и доска почёта
            </h3>
            <p className="text-xs text-slate-700">
              Зарегистрируйся по email, копи баллы за тесты и смотри своё место
              среди других. Всё хранится на сервере, пока он запущен.
            </p>
          </div>
        </div>
      </section>

      {/* БЛОК: СЛЕДУЮЩИЙ ШАГ */}
      <section className="grid gap-3 md:grid-cols-3">
        <Link
          to="/periods"
          className="group rounded-3xl border border-slate-200 bg-white p-4 hover:border-slate-400 hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-1">
              1. Открой ленту времени
            </h3>
            <p className="text-xs text-slate-600">
              Перейди по векам, посмотри ключевые события и выбери период,
              который хочешь изучить первым.
            </p>
          </div>
          <div className="mt-3 text-[11px] text-slate-500 group-hover:text-slate-900">
            Перейти к периодам →
          </div>
        </Link>

        <Link
          to="/tests"
          className="group rounded-3xl border border-slate-200 bg-white p-4 hover:border-slate-400 hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-1">
              2. Пройди тесты
            </h3>
            <p className="text-xs text-slate-600">
              Начни с мини-тестов по темам, затем попробуй большой тест по
              каждой эпохе и сравни результаты.
            </p>
          </div>
          <div className="mt-3 text-[11px] text-slate-500 group-hover:text-slate-900">
            Открыть страницу тестов →
          </div>
        </Link>

        <Link
          to="/profile"
          className="group rounded-3xl border border-slate-200 bg-white p-4 hover:border-slate-400 hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-1">
              3. Создай профиль
            </h3>
            <p className="text-xs text-slate-600">
              Зарегистрируйся по email и паролю, чтобы сохранять результаты
              тестов и попадать в доску почёта.
            </p>
          </div>
          <div className="mt-3 text-[11px] text-slate-500 group-hover:text-slate-900">
            Перейти в профиль →
          </div>
        </Link>
      </section>
    </main>
  );
};

export default HomePage;
