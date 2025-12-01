// server/server.js
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// "Мини-БД" в памяти
// В реальном проекте так делать нельзя, но для учебного — норм
// Формат пользователя:
// { id, email, password, name, totalPoints, tests: [ { ...результат теста... } ] }
let users = [];

// Генератор простых id
const createId = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

// Утилиты
const publicUser = (user) => ({
  id: user.id,
  email: user.email,
  name: user.name,
  totalPoints: user.totalPoints,
  testsCount: user.tests.length,
});

const findUserByEmail = (email) =>
  users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());

const findUserById = (id) => users.find((u) => u.id === id);

// ---------- AUTH ----------

// Регистрация
app.post("/api/auth/register", (req, res) => {
  const { email, password, name } = req.body || {};

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Нужны email и пароль для регистрации" });
  }

  if (findUserByEmail(email)) {
    return res
      .status(409)
      .json({ message: "Пользователь с таким email уже существует" });
  }

  const user = {
    id: createId(),
    email,
    password, // ВНИМАНИЕ: для учебы храним в открытую. В реале — всегда хеш!
    name: name || "",
    totalPoints: 0,
    tests: [],
  };

  users.push(user);

  return res.json({
    token: user.id, // используем id как "токен" (упрощённо)
    user: publicUser(user),
  });
});

// Вход
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Нужны email и пароль для входа" });
  }

  const user = findUserByEmail(email);
  if (!user || user.password !== password) {
    return res.status(401).json({ message: "Неверный email или пароль" });
  }

  return res.json({
    token: user.id,
    user: publicUser(user),
  });
});

// ---------- ПРОФИЛЬ И ДОСКА ПОЧЁТА ----------

// Профиль конкретного пользователя
app.get("/api/profile/:userId", (req, res) => {
  const { userId } = req.params;
  const user = findUserById(userId);

  if (!user) {
    return res.status(404).json({ message: "Пользователь не найден" });
  }

  // tests здесь содержат все попытки тестов
  return res.json({
    user: {
      ...publicUser(user),
      tests: user.tests,
    },
  });
});

// Доска почёта
app.get("/api/leaderboard", (req, res) => {
  const top = [...users]
    .sort((a, b) => b.totalPoints - a.totalPoints)
    .slice(0, 20)
    .map((u, index) => ({
      place: index + 1,
      ...publicUser(u),
    }));

  res.json({ users: top });
});

// ---------- СОХРАНЕНИЕ РЕЗУЛЬТАТОВ ТЕСТА (используем позже) ----------

app.post("/api/tests/submit", (req, res) => {
  const { userId, periodId, periodName, testId, kind, title, correct, total } =
    req.body || {};

  if (!userId || !periodId || !testId || typeof correct !== "number" || typeof total !== "number") {
    return res.status(400).json({ message: "Неверные данные теста" });
  }

  const user = findUserById(userId);
  if (!user) {
    return res.status(404).json({ message: "Пользователь не найден" });
  }

  const percent = total > 0 ? (correct / total) * 100 : 0;
  const points = correct; // можно поменять формулу, если захочешь

  const result = {
    id: createId(),
    periodId,
    periodName: periodName || "",
    testId,
    kind: kind || "mini",
    title: title || "",
    correct,
    total,
    percent,
    points,
    createdAt: new Date().toISOString(),
  };

  user.tests.push(result);
  user.totalPoints += points;

  return res.json({
    message: "Результат теста сохранён",
    user: publicUser(user),
    result,
  });
});

app.listen(PORT, () => {
  console.log(`✅ API сервер запущен: http://localhost:${PORT}`);
});
