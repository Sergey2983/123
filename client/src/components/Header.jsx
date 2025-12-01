// src/components/Header.jsx
import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

const navItems = [
  { id: "periods", label: "Периоды", to: "/periods" },
  { id: "tests", label: "Тесты", to: "/tests" },
  { id: "about", label: "О проекте", to: "/about" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleProfileClick = () => {
    navigate("/profile");
    setMobileOpen(false);
  };

  return (
    <header className="bg-slate-900 text-white shadow-md">
      {/* Верхняя панель */}
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Логотип / название — ведёт на главную */}
        <Link
          to="/"
          className="flex items-center gap-2 group focus:outline-none focus:ring-2 focus:ring-slate-500 rounded-xl"
          onClick={() => setMobileOpen(false)}
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-sm font-bold group-hover:scale-105 transition-transform">
            H
          </span>
          <div className="leading-tight text-left">
            <div className="text-xs uppercase tracking-wide text-slate-400 group-hover:text-slate-200 transition-colors">
              История
            </div>
            <div className="text-lg font-semibold group-hover:text-white transition-colors">
              Учебное веб-приложение
            </div>
          </div>
        </Link>

        {/* Навигация (desktop) */}
        <nav className="hidden md:flex items-center gap-3 text-sm">
          {navItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.to}
              className={({ isActive }) =>
                `relative px-3 py-1.5 rounded-full transition-all duration-150 ${
                  isActive
                    ? "bg-slate-100 text-slate-900 shadow-sm"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/70"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Профиль / вход (desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={handleProfileClick}
            className="text-xs uppercase tracking-wide text-slate-300 hover:text-white transition-colors"
          >
            Войти и зарегистрироваться
          </button>
          <button
            type="button"
            onClick={handleProfileClick}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-slate-900 text-sm font-medium hover:bg-white hover:shadow transition-all"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-slate-100">
              П
            </span>
            <span>Профиль</span>
          </button>
        </div>

        {/* Бургер (mobile) */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 hover:bg-slate-800/60 focus:outline-none focus:ring-2 focus:ring-slate-500"
          aria-label="Открыть меню"
        >
          <div className="space-y-1.5">
            <span
              className={`block h-0.5 w-5 bg-white transition-transform ${
                mobileOpen ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-white transition-opacity ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-white transition-transform ${
                mobileOpen ? "-translate-y-1.5 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Выпадающее меню (mobile) */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-900/95">
          <div className="max-w-5xl mx-auto px-4 py-3 space-y-3">
            <nav className="flex flex-col gap-2 text-sm">
              {navItems.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      isActive
                        ? "bg-slate-100 text-slate-900"
                        : "text-slate-300 hover:text-white hover:bg-slate-800/70"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center justify-between pt-3 border-t border-slate-800 mt-2">
              <button
                type="button"
                onClick={handleProfileClick}
                className="text-xs uppercase tracking-wide text-slate-300 hover:text-white transition-colors"
              >
                Войти и зарегистрироваться
              </button>
              <button
                type="button"
                onClick={handleProfileClick}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-slate-900 text-sm font-medium hover:bg-white hover:shadow transition-all"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-slate-100">
                  П
                </span>
                <span>Профиль</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
