// src/pages/ProfilePage.jsx
import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { API_URL } from "../config";

const ProfilePage = () => {
  const {
    user,
    isAuthenticated,
    loading: authLoading,
    authError,
    register,
    login,
    logout,
    setAuthError,
  } = useAuth();

  const [mode, setMode] = useState("login"); // 'login' | 'register'
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const [leaderboard, setLeaderboard] = useState([]);
  const [myProfile, setMyProfile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(false);

  // Подгружаем доску почёта и профиль (если залогинен)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const lbRes = await fetch(`${API_URL}/api/leaderboard`);
        const lbData = await lbRes.json();
        setLeaderboard(lbData.users || []);
      } catch (e) {
        console.error("Ошибка загрузки доски почёта", e);
      }

      if (isAuthenticated && user?.id) {
        setLoadingProfile(true);
        try {
          const profRes = await fetch(`${API_URL}/api/profile/${user.id}`);
          const profData = await profRes.json();
          if (profRes.ok) {
            setMyProfile(profData.user);
          }
        } catch (e) {
          console.error("Ошибка загрузки профиля", e);
        } finally {
          setLoadingProfile(false);
        }
      } else {
        setMyProfile(null);
      }
    };

    fetchData();
  }, [isAuthenticated, user]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (authError) setAuthError(null);
  };

  const handleSubmitLogin = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await login({ email: form.email, password: form.password });
    } catch (err) {
      // ошибка уже в authError
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitRegister = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return;

    if (form.password !== form.confirmPassword) {
      setAuthError("Пароли не совпадают");
      return;
    }

    setSubmitting(true);
    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password,
      });
      setMode("login"); // можно оставить в register, но логичнее — сразу логин
    } catch (err) {
      // ошибка уже в authError
    } finally {
      setSubmitting(false);
    }
  };

  const myTests = myProfile?.tests || [];

  // 👇 UI

  if (authLoading) {
    return (
      <section>
        <p className="text-slate-700 text-sm">Загрузка профиля...</p>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Профиль пользователя</h1>
          <p className="text-slate-700 text-sm">
            Здесь ты можешь зарегистрироваться, входить в систему, смотреть свои
            результаты тестов и сравнивать себя с другими на доске почёта.
          </p>
        </div>
        {isAuthenticated && (
          <button
            type="button"
            onClick={logout}
            className="self-start md:self-auto inline-flex items-center justify-center px-3 py-1.5 rounded-full bg-slate-900 text-slate-50 text-xs font-medium hover:bg-slate-800 transition-colors"
          >
            Выйти из профиля
          </button>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,320px)_1fr]">
        {/* Левая колонка: вход / регистрация или карточка профиля */}
        <div className="space-y-4">
          {!isAuthenticated ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">
                    Вход или регистрация
                  </h2>
                  <p className="text-xs text-slate-600">
                    Регистрация по email и паролю. Без неё тесты будут недоступны.
                  </p>
                </div>
              </div>

              <div className="inline-flex rounded-full bg-slate-100 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className={`px-3 py-1.5 rounded-full transition-all ${
                    mode === "login"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500"
                  }`}
                >
                  Вход
                </button>
                <button
                  type="button"
                  onClick={() => setMode("register")}
                  className={`px-3 py-1.5 rounded-full transition-all ${
                    mode === "register"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500"
                  }`}
                >
                  Регистрация
                </button>
              </div>

              {authError && (
                <div className="text-[11px] text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {authError}
                </div>
              )}

              {mode === "login" ? (
                <form
                  onSubmit={handleSubmitLogin}
                  className="space-y-3 text-sm"
                >
                  <div className="space-y-1">
                    <label className="block text-xs text-slate-600">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
                      value={form.email}
                      onChange={(e) =>
                        handleChange("email", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs text-slate-600">
                      Пароль
                    </label>
                    <input
                      type="password"
                      className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
                      value={form.password}
                      onChange={(e) =>
                        handleChange("password", e.target.value)
                      }
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center rounded-full bg-slate-900 text-slate-50 text-sm font-medium px-4 py-2 mt-1 hover:bg-slate-800 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all"
                  >
                    {submitting ? "Вход..." : "Войти"}
                  </button>
                </form>
              ) : (
                <form
                  onSubmit={handleSubmitRegister}
                  className="space-y-3 text-sm"
                >
                  <div className="space-y-1">
                    <label className="block text-xs text-slate-600">
                      Имя (по желанию)
                    </label>
                    <input
                      type="text"
                      className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
                      value={form.name}
                      onChange={(e) =>
                        handleChange("name", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs text-slate-600">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
                      value={form.email}
                      onChange={(e) =>
                        handleChange("email", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs text-slate-600">
                      Пароль
                    </label>
                    <input
                      type="password"
                      className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
                      value={form.password}
                      onChange={(e) =>
                        handleChange("password", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs text-slate-600">
                      Повтор пароля
                    </label>
                    <input
                      type="password"
                      className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
                      value={form.confirmPassword}
                      onChange={(e) =>
                        handleChange("confirmPassword", e.target.value)
                      }
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center rounded-full bg-slate-900 text-slate-50 text-sm font-medium px-4 py-2 mt-1 hover:bg-slate-800 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all"
                  >
                    {submitting ? "Регистрация..." : "Зарегистрироваться"}
                  </button>
                </form>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
              <h2 className="text-sm font-semibold text-slate-900">
                Привет, {user.name || user.email}!
              </h2>
              <p className="text-xs text-slate-600">
                Ниже ты увидишь свой прогресс по тестам и место в доске почёта.
              </p>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex flex-col">
                  <span className="text-[11px] text-slate-500">
                    Набрано баллов
                  </span>
                  <span className="text-lg font-semibold text-slate-900">
                    {myProfile?.totalPoints ?? user.totalPoints ?? 0}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-slate-500">
                    Пройдено тестов
                  </span>
                  <span className="text-lg font-semibold text-slate-900">
                    {myProfile?.tests?.length ??
                      myProfile?.testsCount ??
                      user.testsCount ??
                      0}
                  </span>
                </div>
              </div>
              {loadingProfile && (
                <p className="text-[11px] text-slate-500">
                  Обновляем данные профиля...
                </p>
              )}
            </div>
          )}
        </div>

        {/* Правая колонка: доска почёта и последние тесты */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-900">
                Доска почёта
              </h2>
              <span className="text-[11px] text-slate-500">
                Баллы суммируются за все тесты по всем темам
              </span>
            </div>

            {leaderboard.length === 0 ? (
              <p className="text-xs text-slate-500">
                Пока ещё никто не прошёл тесты. Будь первым!
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-[11px] text-left">
                  <thead>
                    <tr className="text-slate-500">
                      <th className="py-1 pr-3">Место</th>
                      <th className="py-1 pr-3">Пользователь</th>
                      <th className="py-1 pr-3">Баллы</th>
                      <th className="py-1">Тестов</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderboard.map((u) => {
                      const isMe =
                        isAuthenticated && u.id === user?.id;
                      return (
                        <tr
                          key={u.id}
                          className={`border-t border-slate-100 ${
                            isMe ? "bg-slate-50" : ""
                          }`}
                        >
                          <td className="py-1.5 pr-3 font-semibold">
                            {u.place}
                          </td>
                          <td className="py-1.5 pr-3">
                            {u.name || u.email}
                            {isMe && (
                              <span className="ml-1 text-[10px] text-emerald-600">
                                (это ты)
                              </span>
                            )}
                          </td>
                          <td className="py-1.5 pr-3 font-semibold">
                            {u.totalPoints}
                          </td>
                          <td className="py-1.5">{u.testsCount}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {isAuthenticated && myTests.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-slate-900">
                  Последние попытки тестов
                </h2>
                <span className="text-[11px] text-slate-500">
                  Храним только внутри текущего запуска сервера
                </span>
              </div>
              <div className="space-y-2 max-h-64 overflow-auto pr-1 text-xs">
                {myTests
                  .slice()
                  .reverse()
                  .slice(0, 10)
                  .map((t) => (
                    <div
                      key={t.id}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="font-semibold text-slate-900">
                          {t.title || "Тест"}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {t.kind === "big" ? "Большой тест" : "Мини-тест"}
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-2 mt-1">
                        <div className="text-[11px] text-slate-600">
                          Период: {t.periodName || t.periodId}
                        </div>
                        <div className="text-[11px] text-slate-800">
                          {t.correct} / {t.total} (
                          {Math.round(t.percent)}%)
                        </div>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        {new Date(t.createdAt).toLocaleString()}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProfilePage;
