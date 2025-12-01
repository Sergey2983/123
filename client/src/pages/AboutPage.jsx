import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const funFacts = [
  "Если бы ты читал(а) эту страницу в Древнем Риме, тебе бы пришлось делать это на восковой табличке. Прогресс, да?",
  "В Средневековье хорошие рассказчики истории были как Netflix: собирали вокруг себя толпы и держали всех в напряжении.",
  "Первый прототип «интерактивного учебника» — это учитель, который задаёт вопросы. Мы просто обновили интерфейс.",
  "Историки шутят: чем дальше эпоха, тем легче быть уверенным, что ты прав. Свидетелей всё меньше.",
  "Некоторые современные государства до сих пор опираются на конституции и правовые нормы, выросшие из римского права.",
];

const faqItems = [
  {
    id: "goal",
    question: "Зачем вообще нужен этот проект?",
    answer:
      "Проект создан как учебная платформа для изучения истории через сочетание коротких лекций, визуальной ленты времени и тестов с системой баллов. " +
      "Это не сухой учебник, а скорее тренажёр — ты читаешь, пробуешь себя в вопросах и сразу видишь результат. И всё это в формате, привычном для веб-приложений.",
  },
  {
    id: "for-whom",
    question: "Для кого он задуман?",
    answer:
      "Для школьников, студентов, преподавателей и всех, кто хочет освежить знания по истории без ощущения, что его заставляют учить параграф. " +
      "Отдельный акцент делается на коротких, понятных лекциях — это удобно и для самостоятельного обучения, и для использования на занятиях.",
  },
  {
    id: "tech",
    question: "На чём всё это работает изнутри?",
    answer:
      "Фронтенд написан на React + Vite + Tailwind CSS. Маршрутизация — через react-router-dom. " +
      "Бэкенд — на Node.js + Express, в качестве хранилища пока используется память процесса (без отдельной БД). " +
      "Это отлично подходит для учебного проекта: можно показать логику регистрации, профиля, тестов и доски почёта, не усложняя инфраструктуру.",
  },
];

const AboutPage = () => {
  const { user, isAuthenticated } = useAuth();
  const [activeFactIndex, setActiveFactIndex] = useState(0);
  const [learningMood, setLearningMood] = useState("normal"); // "tired" | "normal" | "pro"
  const [openFaq, setOpenFaq] = useState("goal");
  const [devClickCount, setDevClickCount] = useState(0);
  const [devModeUnlocked, setDevModeUnlocked] = useState(false);

  const handleNextFact = () => {
    setActiveFactIndex((prev) => (prev + 1) % funFacts.length);
  };

  const handleDevClick = () => {
    setDevClickCount((prev) => {
      const next = prev + 1;
      if (next >= 5 && !devModeUnlocked) {
        setDevModeUnlocked(true);
      }
      return next;
    });
  };

  let moodText = "";
  if (learningMood === "tired") {
    moodText =
      "Кажется, ты немного устал(а). Начни с самого интересного периода или мини-теста — короткий успех часто возвращает мотивацию.";
  } else if (learningMood === "normal") {
    moodText =
      "Нормальный рабочий режим. Можно выбрать одну эпоху, прочитать одну-две лекции и пройти пару мини-тестов — этого уже достаточно, чтобы продвинуться.";
  } else {
    moodText =
      "Боевой режим! Попробуй пройти большой тест по эпохе, а затем сравни себя с другими в доске почёта. Главное — не забывай делать паузы.";
  }

  return (
    <main className="space-y-8">
      {/* HERO: О проекте */}
      <section className="bg-white rounded-3xl border border-slate-200 p-5 md:p-6 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-2">
            <h1 className="text-2xl md:text-3xl font-semibold text-slate-900">
              О проекте «История с интерактивом»
            </h1>
            <p className="text-sm text-slate-700 max-w-2xl">
              Этот проект — учебное веб-приложение, в котором история подаётся
              как путешествие: от Древнего мира до цифровой эпохи. Лента
              времени, лекции и тесты помогают не просто запоминать даты, а
              понимать, как события связаны между собой.
            </p>
            <p className="text-xs text-slate-500 max-w-xl">
              Технически это ещё и демонстрация полного стека: фронтенд
              (React + Tailwind), бэкенд (Node + Express) и простая система
              учётa баллов в памяти сервера.
            </p>
          </div>
          <div className="shrink-0">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-700 max-w-xs">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-semibold text-slate-900">
                  Текущий статус
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 px-2 py-0.5 border border-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  активно
                </span>
              </div>
              <p className="text-[11px] leading-relaxed">
                {isAuthenticated
                  ? `Ты вошёл(ла) как ${user.name || user.email}. Все твои тесты и баллы сохраняются в профиле, пока сервер запущен.`
                  : "Сейчас ты как гость. Зарегистрируйся в профиле, чтобы твои результаты тестов превращались в баллы и попадали в доску почёта."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Блок: идея и принципы */}
      <section className="grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">
            Зачем всё это придумано?
          </h2>
          <div className="space-y-2 text-sm text-slate-700">
            <p>
              Классическая проблема изучения истории — ощущение, что тебя
              заставляют читать длинные параграфы ради пары дат в тесте. В этом
              проекте идея обратная: история подаётся маленькими, понятными
              блоками, каждый из которых тут же закрепляется вопросами.
            </p>
            <p>
              Ты выбираешь эпоху, видишь её на ленте времени, открываешь
              лекционный материал и уже через несколько минут можешь проверить
              себя. При этом не нужно листать учебник или искать конспекты —
              всё находится в одном интерфейсе, который ведёт тебя шаг за
              шагом.
            </p>
            <p>
              Ещё одна задача проекта — показать, как можно превратить сухой
              школьный курс в небольшое интерактивное приложение. Это полезно и
              как учебный пример для программистов, и как инструмент для
              преподавателей.
            </p>
          </div>
        </div>

        {/* Интерактив: настроение обучения */}
        <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-slate-900">
              Какое у тебя сегодня «историческое» настроение?
            </h2>
          </div>
          <div className="inline-flex rounded-full bg-slate-100 p-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => setLearningMood("tired")}
              className={`px-3 py-1.5 rounded-full transition-all ${
                learningMood === "tired"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500"
              }`}
            >
              Устал(а)
            </button>
            <button
              type="button"
              onClick={() => setLearningMood("normal")}
              className={`px-3 py-1.5 rounded-full transition-all ${
                learningMood === "normal"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500"
              }`}
            >
              Нормально
            </button>
            <button
              type="button"
              onClick={() => setLearningMood("pro")}
              className={`px-3 py-1.5 rounded-full transition-all ${
                learningMood === "pro"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500"
              }`}
            >
              В боевом режиме
            </button>
          </div>
          <p className="text-[11px] text-slate-600 bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2 min-h-[72px]">
            {moodText}
          </p>
          <p className="text-[11px] text-slate-400">
            Этот блок ничего не «сохраняет» — это просто мягкий навигатор по
            тому, с чего лучше начать прямо сейчас.
          </p>
        </div>
      </section>

      {/* Блок: как всё устроено внутри + FAQ */}
      <section className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-start">
        <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">
            Как устроен проект внутри
          </h2>
          <div className="grid gap-3 md:grid-cols-2 text-xs text-slate-700">
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3">
              <div className="text-[11px] font-semibold text-slate-900 mb-1">
                Фронтенд
              </div>
              <ul className="space-y-1 list-disc list-inside">
                <li>React + Vite — быстрый и современный фронтенд-стек.</li>
                <li>Tailwind CSS — для аккуратного, гибкого дизайна.</li>
                <li>
                  react-router-dom — навигация между главной, периодами,
                  тестами и профилем.
                </li>
                <li>
                  Контекст авторизации — единый источник информации о текущем
                  пользователе.
                </li>
              </ul>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3">
              <div className="text-[11px] font-semibold text-slate-900 mb-1">
                Бэкенд
              </div>
              <ul className="space-y-1 list-disc list-inside">
                <li>Node.js + Express — простой, но наглядный сервер.</li>
                <li>
                  В памяти процесса хранится список пользователей и результаты
                  тестов.
                </li>
                <li>
                  Маршруты: регистрация, вход, профиль, доска почёта,
                  сохранение результатов.
                </li>
                <li>
                  Для продакшена нужна БД, но для демонстрации логики этого
                  достаточно.
                </li>
              </ul>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 md:col-span-2">
              <div className="text-[11px] font-semibold text-slate-900 mb-1">
                Педагогическая логика
              </div>
              <ul className="space-y-1 list-disc list-inside">
                <li>Перед каждым тестом идёт краткий лекционный материал.</li>
                <li>
                  Мини-тесты помогают закрепить отдельные темы: Египет,
                  полисы, феодализм, мировые войны и т.д.
                </li>
                <li>
                  Большой тест по эпохе проверяет, как темы связались между
                  собой в голове.
                </li>
                <li>
                  Система баллов и доска почёта добавляют элемент игры: хочется
                  чуть-чуть улучшить результат.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">
            Частые вопросы
          </h2>
          <div className="space-y-2 text-xs">
            {faqItems.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaq((prev) => (prev === item.id ? null : item.id))
                    }
                    className="w-full flex items-center justify-between text-left px-3 py-2"
                  >
                    <span className="font-medium text-slate-900">
                      {item.question}
                    </span>
                    <span className="text-slate-400 text-base leading-none">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-3 pb-3 text-slate-700">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Блок: рандомный факт + пасхалки */}
      <section className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-start">
        {/* Случайные факты */}
        <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-slate-900">
              Исторические факты для вдохновения
            </h2>
            <span className="text-[11px] text-slate-500">
              Нажимай, пока не встретишь любимый факт
            </span>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 min-h-[90px] flex items-center">
            {funFacts[activeFactIndex]}
          </div>
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleNextFact}
              className="inline-flex items-center justify-center px-3 py-1.5 rounded-full bg-slate-900 text-slate-50 text-[11px] font-medium hover:bg-slate-800 transition-all"
            >
              Показать ещё факт
            </button>
            <span className="text-[11px] text-slate-400">
              Факт {activeFactIndex + 1} / {funFacts.length}
            </span>
          </div>
        </div>

        {/* Пасхалки */}
        <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">
            Пасхалки и «режим разработчика»
          </h2>
          <p className="text-xs text-slate-700">
            В любом проекте, сделанном с любовью, есть немного скрытых штук.
            Здесь — тоже. Некоторые из них просто украшают интерфейс, а какие-то
            помогают понять, как всё устроено внутри.
          </p>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 space-y-2 text-xs text-slate-700">
            <button
              type="button"
              onClick={handleDevClick}
              className="w-full text-left rounded-xl px-3 py-2 bg-white border border-dashed border-slate-300 hover:border-slate-500 transition-all"
            >
              🌌 Нажми сюда несколько раз, если хочешь узнать секреты проекта
            </button>

            {devModeUnlocked ? (
              <div className="rounded-xl bg-slate-900 text-slate-50 px-3 py-2 space-y-1">
                <div className="text-[11px] font-semibold">
                  Режим разработчика разблокирован
                </div>
                <p className="text-[11px] text-slate-200">
                  Весь контент тестов и лекций хранится на фронтенде в виде
                  структурированных объектов. Это значит, что добавление новых
                  эпох и тем — вопрос изменения одного файла с данными.
                </p>
                <p className="text-[11px] text-slate-300">
                  Учёт баллов и доска почёта реализованы на сервере в виде
                  массивов в памяти. Если сервер перезапустить, всё начнётся
                  «с чистого листа». Для курсовой это наглядно показывает
                  логику работы, а для реального продакшена легко заменяется на
                  полноценную БД.
                </p>
                <p className="text-[11px] text-emerald-300">
                  Маленький инсайд: если ты читаешь это — ты точно из тех, кто
                  заглядывает глубже интерфейса. Значит, этот режим сделан
                  именно для тебя.
                </p>
              </div>
            ) : (
              <p className="text-[11px] text-slate-500">
                Подсказка: после нескольких нажатий появится кое-что интересное
                о внутреннем устройстве проекта.
              </p>
            )}

            <p className="text-[11px] text-slate-400">
              Ещё одна пасхалка: попробуй пройти все большие тесты по эпохам и
              посмотреть, как изменится твоя позиция в доске почёта. Иногда
              самый сильный «секрет» — это прогресс, который виден глазами.
            </p>
          </div>
        </div>
      </section>

      {/* Заключение + навигация */}
      <section className="bg-white rounded-3xl border border-slate-200 p-4 md:p-5 space-y-3">
        <h2 className="text-sm font-semibold text-slate-900">
          Что делать дальше?
        </h2>
        <p className="text-sm text-slate-700 max-w-2xl">
          Если ты дочитал(а) до этого места, ты уже знаешь главное: проект
          создан для того, чтобы историю можно было изучать спокойно, по шагам и
          с ощущением прогресса. Дальше всё просто — выбирай направление и
          продолжай путешествие.
        </p>
        <div className="flex flex-wrap gap-2 text-[11px]">
          <Link
            to="/periods"
            className="inline-flex items-center justify-center rounded-full bg-slate-900 text-slate-50 px-4 py-1.5 font-medium hover:bg-slate-800 transition-all"
          >
            Открыть ленту времени
          </Link>
          <Link
            to="/tests"
            className="inline-flex items-center justify-center rounded-full border border-slate-300 text-slate-800 px-4 py-1.5 font-medium hover:border-slate-500 hover:text-slate-900 transition-all"
          >
            Перейти к тестам
          </Link>
          <Link
            to="/profile"
            className="inline-flex items-center justify-center rounded-full border border-slate-300 text-slate-800 px-4 py-1.5 font-medium hover:border-slate-500 hover:text-slate-900 transition-all"
          >
            Настроить профиль и посмотреть доску почёта
          </Link>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
