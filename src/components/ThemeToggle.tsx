"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-8 h-8"></div>;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors flex items-center gap-1.5 p-1.5 md:p-0"
      title="Сменить тему"
    >
      <span className="text-lg md:text-base">{theme === "dark" ? "☀️" : "🌙"}</span>
      <span className="hidden md:block text-sm font-medium">
        {theme === "dark" ? "Светлая" : "Темная"}
      </span>
    </button>
  );
}