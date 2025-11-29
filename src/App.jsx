// src/App.jsx
import React, { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:8000/api/v1/digits/count-unique";

function App() {
  const [number, setNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null); // { unique_digits_count, unique_digits }
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    if (!number.trim()) {
      setError("Введите натуральное число.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.post(API_URL, { number });
      setResult(response.data);
    } catch (err) {
      if (err.response) {
        // ответ от сервера с ошибкой
        setError(err.response.data?.detail || "Ошибка на сервере.");
      } else {
        // проблема с сетью / CORS и т.п.
        setError("Не удалось связаться с сервером. Проверьте, что backend запущен.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Поиск различных цифр
          </h1>
          <p className="mt-2 text-slate-500 text-sm">
            Введите натуральное десятичное число, чтобы узнать,
            сколько разных цифр в его записи.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block text-sm font-medium text-slate-700">
              Число
              <input
                type="text"
                inputMode="numeric"
                placeholder="Например: 120305"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </label>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full inline-flex items-center justify-center rounded-xl bg-blue-600 text-white font-medium py-2.5 hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed transition"
            >
              {isLoading ? "Считаем..." : "Посчитать"}
            </button>
          </form>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </div>
          )}

          {result && !error && (
            <div className="space-y-3">
              <div>
                <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
                  Результат
                </h2>
                <p className="mt-1 text-base text-slate-900">
                  Количество различных цифр:{" "}
                  <span className="font-semibold">
                    {result.unique_digits_count}
                  </span>
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-700 mb-2">Список цифр:</p>
                <div className="flex flex-wrap gap-2">
                  {result.unique_digits.map((d) => (
                    <span
                      key={d}
                      className="inline-flex items-center justify-center rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-800"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {!result && !error && (
            <p className="text-xs text-slate-400">
              Подсказка: сервис вернёт ошибку, если число не натуральное
              или содержит нецифровые символы.
            </p>
          )}
        </div>

        <p className="mt-4 text-center text-xs text-slate-400">
          Digit Counter Service · React + FastAPI
        </p>
      </div>
    </div>
  );
}

export default App;
