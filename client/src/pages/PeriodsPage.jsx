import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const periodsData = [
  {
    id: "ancient",
    name: "Древний мир",
    range: [-3000, 476],
    accent: "from-amber-500 to-orange-500",
    description:
      "Рождение первых цивилизаций, Древний Египет, Месопотамия, Греция и Рим — фундамент будущих культур.",
    events: [
      {
        id: "ancient-1",
        year: -3000,
        title: "Возникновение первых городов-государств",
        description:
          "В Месопотамии и Египте появляются первые крупные города и сложные общества.",
      },
      {
        id: "ancient-2",
        year: -776,
        title: "Первые Олимпийские игры",
        description:
          "Традиционная дата первых Олимпийских игр в Древней Греции.",
      },
      {
        id: "ancient-3",
        year: -753,
        title: "Основание Рима",
        description:
          "Легендарная дата основания Рима, который позже станет центром огромной империи.",
      },
      {
        id: "ancient-4",
        year: 476,
        title: "Падение Западной Римской империи",
        description:
          "Одна из ключевых дат, которой принято завершать историю Древнего мира.",
      },
    ],
    materials: [
      {
        id: "ancient-m1",
        title: "Введение в древние цивилизации",
        level: "Базовый",
        readingTime: "7 мин",
        description:
          "Общий обзор того, как возникли первые государства и чем они отличались от племенных союзов.",
      },
      {
        id: "ancient-m2",
        title: "Египет и Месопотамия",
        level: "Средний",
        readingTime: "10 мин",
        description:
          "Сравнение двух древнейших цивилизаций и их вклада в культуру, религию и науку.",
      },
      {
        id: "ancient-m3",
        title: "Греческие полисы и демократия",
        level: "Средний",
        readingTime: "8 мин",
        description:
          "Как устроены полисы, почему Афины стали символом демократии и чем отличались от Спарты.",
      },
      {
        id: "ancient-m4",
        title: "Рим от республики к империи",
        level: "Продвинутый",
        readingTime: "12 мин",
        description:
          "Краткая история превращения маленького города в огромную империю, изменившую Европу.",
      },
    ],
  },
  {
    id: "middle-ages",
    name: "Средневековье",
    range: [476, 1492],
    accent: "from-emerald-500 to-teal-500",
    description:
      "Рыцари, замки, крестовые походы, чума и зарождение будущих национальных государств.",
    events: [
      {
        id: "ma-1",
        year: 800,
        title: "Империя Карла Великого",
        description:
          "Коронация Карла Великого как императора Запада — попытка возродить идею Римской империи.",
      },
      {
        id: "ma-2",
        year: 1095,
        title: "Начало крестовых походов",
        description:
          "Призыв Папы Урбана II, положивший начало целой эпохе религиозных походов.",
      },
      {
        id: "ma-3",
        year: 1347,
        title: "Чёрная смерть в Европе",
        description:
          "Эпидемия чумы унесла жизни значительной части населения Европы.",
      },
      {
        id: "ma-4",
        year: 1492,
        title: "Открытие Америки",
        description:
          "Экспедиция Христофора Колумба, традиционная дата окончания Средневековья.",
      },
    ],
    materials: [
      {
        id: "ma-m1",
        title: "Феодальная система и сословия",
        level: "Базовый",
        readingTime: "7 мин",
        description:
          "Как была устроена средневековая Европа: короли, вассалы, рыцари и крестьяне.",
      },
      {
        id: "ma-m2",
        title: "Крестовые походы: причины и последствия",
        level: "Средний",
        readingTime: "10 мин",
        description:
          "Зачем начинались крестовые походы и как они повлияли на Европу и Восток.",
      },
      {
        id: "ma-m3",
        title: "Повседневная жизнь в Средневековье",
        level: "Средний",
        readingTime: "8 мин",
        description:
          "Чем занимались горожане и крестьяне, как одевались, что ели и во что верили.",
      },
      {
        id: "ma-m4",
        title: "Рождение университетов и науки",
        level: "Продвинутый",
        readingTime: "12 мин",
        description:
          "Как появились первые университеты и почему Средневековье не такое уж «тёмное».",
      },
    ],
  },
  {
    id: "modern",
    name: "Новейшее время",
    range: [1914, 2024],
    accent: "from-sky-500 to-indigo-500",
    description:
      "Мировые войны, холодная война, космос, компьютерная эпоха и интернет — события, формирующие наш мир.",
    events: [
      {
        id: "mod-1",
        year: 1914,
        title: "Начало Первой мировой войны",
        description:
          "Глобальный конфликт, который радикально изменил политическую карту мира.",
      },
      {
        id: "mod-2",
        year: 1939,
        title: "Начало Второй мировой войны",
        description:
          "Самый масштабный вооружённый конфликт в истории человечества.",
      },
      {
        id: "mod-3",
        year: 1961,
        title: "Полет Гагарина в космос",
        description:
          "Первый полёт человека в космос — новый этап в истории науки и технологий.",
      },
      {
        id: "mod-4",
        year: 1991,
        title: "Распад СССР",
        description:
          "Завершение холодной войны и начало нового этапа мировой политики.",
      },
    ],
    materials: [
      {
        id: "mod-m1",
        title: "Первая мировая: причины и итоги",
        level: "Базовый",
        readingTime: "8 мин",
        description:
          "Почему Европа пришла к мировой войне и как она изменила государства и общества.",
      },
      {
        id: "mod-m2",
        title: "Вторая мировая война в датах",
        level: "Средний",
        readingTime: "12 мин",
        description:
          "Ключевые этапы Второй мировой: от 1939 до 1945 года в удобной структуре.",
      },
      {
        id: "mod-m3",
        title: "Холодная война и гонка вооружений",
        level: "Средний",
        readingTime: "10 мин",
        description:
          "Противостояние двух систем, ядерное оружие и постоянная борьба за влияние.",
      },
      {
        id: "mod-m4",
        title: "Цифровая революция и интернет",
        level: "Продвинутый",
        readingTime: "9 мин",
        description:
          "Как компьютеры и интернет изменили экономику, политику и повседневную жизнь.",
      },
    ],
  },
];

const formatYear = (year) => {
  if (year < 0) return `${Math.abs(year)} до н.э.`;
  return `${year} г.`;
};

const PeriodsPage = () => {
  const navigate = useNavigate();

  // общий диапазон шкалы (по всем периодам)
  const minYear = useMemo(
    () => Math.min(...periodsData.map((p) => p.range[0])),
    []
  );
  const maxYear = useMemo(
    () => Math.max(...periodsData.map((p) => p.range[1])),
    []
  );
  const totalYears = maxYear - minYear || 1;

  // положение шарика (выбранный год)
  const [currentYear, setCurrentYear] = useState(periodsData[0].range[0]);
  const [isDragging, setIsDragging] = useState(false);
  const trackRef = useRef(null);

  // Определяем, какой период сейчас "ближе всего" к выбранному году
  const selectedPeriod = useMemo(() => {
    let best = periodsData[0];
    let bestDist = Infinity;

    periodsData.forEach((p) => {
      const [start, end] = p.range;
      let dist;
      if (currentYear < start) dist = start - currentYear;
      else if (currentYear > end) dist = currentYear - end;
      else dist = 0; // внутри периода

      if (dist < bestDist) {
        bestDist = dist;
        best = p;
      }
    });

    return best;
  }, [currentYear]);

  // Ближайшее событие внутри выбранного периода (для подсветки)
  const nearestEvent = useMemo(() => {
    if (!selectedPeriod || !selectedPeriod.events?.length) return null;
    let best = selectedPeriod.events[0];
    let bestDiff = Math.abs(currentYear - best.year);

    selectedPeriod.events.forEach((e) => {
      const diff = Math.abs(currentYear - e.year);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = e;
      }
    });

    return best;
  }, [selectedPeriod, currentYear]);

  const highlightedEventId = nearestEvent?.id ?? null;

  // Рекомендуемый лекционный материал в зависимости от положения шарика внутри периода
  const recommendedMaterial = useMemo(() => {
    if (!selectedPeriod || !selectedPeriod.materials?.length) return null;
    const { range, materials } = selectedPeriod;
    const [start, end] = range;
    const periodSpan = end - start || 1;

    // год для расчёта внутри конкретного периода
    const clampedYear = Math.min(Math.max(currentYear, start), end);
    const fraction = (clampedYear - start) / periodSpan; // 0..1

    let idx = Math.floor(fraction * materials.length);
    if (idx < 0) idx = 0;
    if (idx >= materials.length) idx = materials.length - 1;

    return materials[idx];
  }, [selectedPeriod, currentYear]);

  // перевод года в позицию по шкале (0..100%)
  const percentForYear = (year) => {
    return ((year - minYear) / totalYears) * 100;
  };

  // обновление currentYear по координате мыши/тача
  const updateYearFromClientX = (clientX) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    if (!rect.width) return;

    let x = clientX - rect.left;
    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;

    const ratio = x / rect.width;
    const newYear = Math.round(minYear + ratio * totalYears);
    setCurrentYear(newYear);
  };

  const handleTrackPointerDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    updateYearFromClientX(e.clientX);
  };

  const handleKnobPointerDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMove = (e) => {
      e.preventDefault();
      updateYearFromClientX(e.clientX);
    };

    const handleUp = () => {
      setIsDragging(false);
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
    };
  }, [isDragging, minYear, maxYear]);

  // клик по кнопке "Пройти тест" (общий или по материалу)
  const handleGoToTests = (material) => {
    navigate("/tests", {
      state: {
        periodId: selectedPeriod.id,
        periodName: selectedPeriod.name,
        materialId: material?.id ?? null,
        materialTitle: material?.title ?? null,
      },
    });
  };

  const sortedEvents = useMemo(
    () => [...selectedPeriod.events].sort((a, b) => a.year - b.year),
    [selectedPeriod]
  );

  return (
    <section className="space-y-6">
      {/* Заголовок */}
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">Исторические периоды</h1>
        <p className="text-slate-700 text-sm">
          Перетаскивай шарик по временной шкале, чтобы «путешествовать» по
          истории. В зависимости от выбранного года меняются активный период,
          ключевое событие и рекомендуемый лекционный материал.
        </p>
      </div>

      {/* Быстрый выбор периода (кнопки просто двигают шарик в середину периода) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-slate-800">
            Выбор исторического периода
          </h2>
          <span className="text-[11px] px-2 py-1 rounded-full bg-slate-100 text-slate-500">
            Нажми на период или перетаскивай шарик по ленте
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {periodsData.map((period) => {
            const isActive = period.id === selectedPeriod.id;
            const [start, end] = period.range;
            const midYear = Math.round((start + end) / 2);

            return (
              <button
                key={period.id}
                type="button"
                onClick={() => setCurrentYear(midYear)}
                className={`px-3 py-1.5 rounded-full text-xs md:text-sm border transition-all ${
                  isActive
                    ? "border-slate-900 bg-slate-900 text-slate-50 shadow-sm"
                    : "border-slate-300 text-slate-700 hover:border-slate-500 hover:text-slate-900"
                }`}
              >
                {period.name}{" "}
                <span className="text-[11px] text-slate-300 md:text-xs">
                  ({formatYear(start)} – {formatYear(end)})
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs md:text-sm text-slate-600 mt-2">
          {selectedPeriod.description}
        </p>
      </div>

      {/* Временная шкала с перетаскиваемым шариком */}
      <div className="bg-slate-900 rounded-2xl p-4 text-slate-100 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold">Интерактивная временная лента</h2>
          <div className="text-[11px] text-slate-300 flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-900">
              {formatYear(currentYear)}
            </span>
            <span className="hidden sm:inline">
              Текущий год на шкале — приблизи его к интересующим событиям.
            </span>
          </div>
        </div>

        <div
          ref={trackRef}
          className="relative mt-4 mb-2 h-4 rounded-full bg-slate-800 cursor-pointer select-none"
          onPointerDown={handleTrackPointerDown}
        >
          {/* Подсветка диапазона выбранного периода */}
          <div
            className={`absolute inset-y-1 rounded-full bg-gradient-to-r ${
              selectedPeriod.accent
            }`}
            style={{
              left: `${percentForYear(selectedPeriod.range[0])}%`,
              right: `${100 - percentForYear(selectedPeriod.range[1])}%`,
            }}
          />

          {/* Метки событий (маленькие столбики) */}
          {periodsData.map((period) =>
            period.events.map((event) => {
              const left = percentForYear(event.year);
              const isInSelectedPeriod = period.id === selectedPeriod.id;
              return (
                <div
                  key={event.id}
                  className="absolute top-1/2 -translate-y-1/2"
                  style={{ left: `${left}%` }}
                >
                  <div
                    className={`w-0.5 h-4 rounded-full ${
                      isInSelectedPeriod
                        ? "bg-slate-100"
                        : "bg-slate-500/70"
                    }`}
                  />
                </div>
              );
            })
          )}

          {/* Шарик (ползунок) */}
          <button
            type="button"
            onPointerDown={handleKnobPointerDown}
            className="absolute top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-white border-2 border-slate-900 shadow-lg ring-2 ring-slate-900/30 active:scale-105 transition-transform"
            style={{
              left: `calc(${percentForYear(currentYear)}% - 12px)`,
            }}
            aria-label="Перемещайте, чтобы выбрать год"
          />
        </div>

        <div className="flex justify-between text-[11px] text-slate-400">
          <span>{formatYear(minYear)}</span>
          <span>{formatYear(maxYear)}</span>
        </div>
      </div>

      {/* Текущий период + ближайшее событие */}
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border bg-white p-4 space-y-2">
          <h2 className="text-sm font-semibold text-slate-800">
            Активный период
          </h2>
          <p className="text-xs text-slate-500">
            На основе выбранного года определяется ближайшая эпоха.
          </p>
          <div className="mt-1 inline-flex items-center rounded-full bg-slate-900 px-3 py-1 text-[11px] font-medium text-slate-50">
            {selectedPeriod.name} ({formatYear(selectedPeriod.range[0])} –{" "}
            {formatYear(selectedPeriod.range[1])})
          </div>
          <p className="text-xs text-slate-700 mt-2">
            {selectedPeriod.description}
          </p>
        </div>

        <div className="rounded-2xl border bg-white p-4 space-y-2">
          <h2 className="text-sm font-semibold text-slate-800">
            Ближайшее событие
          </h2>
          <p className="text-xs text-slate-500">
            Шарик автоматически подсвечивает событие, которое ближе всего по
            дате к выбранному году.
          </p>
          {nearestEvent ? (
            <div className="mt-2 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-slate-900 px-2 py-0.5 text-[11px] font-medium text-slate-50">
                  {formatYear(nearestEvent.year)}
                </span>
                <span className="text-[11px] text-slate-500">
                  {selectedPeriod.name}
                </span>
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {nearestEvent.title}
              </div>
              <div className="text-xs text-slate-700">
                {nearestEvent.description}
              </div>
            </div>
          ) : (
            <div className="mt-2 text-xs text-slate-500">
              Для этого периода пока нет событий.
            </div>
          )}
        </div>
      </div>

      {/* Материалы: рекомендованный + список всех 4 по эпохе */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-slate-800">
            Лекционные материалы по выбранной эпохе
          </h2>
          <span className="text-[11px] text-slate-500">
            Рекомендация зависит от положения шарика по времени
          </span>
        </div>

        {/* Рекомендованный материал */}
        {recommendedMaterial && (
          <div className="rounded-2xl bg-slate-900 text-slate-50 p-4 flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-wide text-slate-300">
                Рекомендуемый материал для{" "}
                {formatYear(currentYear)} ({selectedPeriod.name})
              </div>
              <div className="flex items-center gap-2 mt-1 mb-1.5">
                <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-900">
                  {recommendedMaterial.level}
                </span>
                <span className="text-[11px] text-slate-300">
                  ⏱ {recommendedMaterial.readingTime}
                </span>
              </div>
              <div className="text-sm font-semibold mb-1.5">
                {recommendedMaterial.title}
              </div>
              <div className="text-xs text-slate-200">
                {recommendedMaterial.description}
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleGoToTests(recommendedMaterial)}
              className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-slate-100 text-slate-900 text-xs font-medium hover:bg-white hover:shadow transition-all"
            >
              Пройти мини-тест по теме
            </button>
          </div>
        )}

        {/* Все материалы эпохи */}
        <div className="grid gap-3 md:grid-cols-2">
          {selectedPeriod.materials.map((material) => {
            const isRecommended =
              recommendedMaterial && recommendedMaterial.id === material.id;

            return (
              <div
                key={material.id}
                className={`rounded-2xl border bg-white p-4 flex flex-col justify-between gap-2 transition-all ${
                  isRecommended
                    ? "border-slate-900 shadow-md shadow-slate-300/40"
                    : "border-slate-200 hover:border-slate-400 hover:shadow-sm"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="inline-flex items-center rounded-full bg-slate-900 px-2 py-0.5 text-[11px] font-medium text-slate-50">
                      {material.level}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      ⏱ {material.readingTime}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
                    {material.title}
                  </h3>
                  <p className="text-xs text-slate-700">
                    {material.description}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2">
                  <span className="text-[11px] text-slate-500">
                    После прочтения можно пройти мини-тест.
                  </span>
                  <button
                    type="button"
                    onClick={() => handleGoToTests(material)}
                    className="inline-flex items-center justify-center px-3 py-1.5 rounded-full bg-slate-900 text-slate-50 text-[11px] font-medium hover:bg-slate-800 transition-colors"
                  >
                    Пройти мини-тест
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Общий тест по периоду */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-slate-900 rounded-2xl px-4 py-3 text-slate-50">
        <div>
          <div className="text-sm font-semibold">
            Хочешь проверить себя по периоду «{selectedPeriod.name}» целиком?
          </div>
          <div className="text-xs text-slate-300">
            Нажми на кнопку — перейдёшь к разделу тестов. Позже здесь появятся
            отдельные варианты для сложных и базовых уровней.
          </div>
        </div>
        <button
          type="button"
          onClick={() => handleGoToTests(null)}
          className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-slate-100 text-slate-900 text-sm font-medium hover:bg-white hover:shadow transition-all"
        >
          Пройти общий тест по периоду
        </button>
      </div>
    </section>
  );
};

export default PeriodsPage;
