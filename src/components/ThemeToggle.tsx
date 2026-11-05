"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-20"></div>;

  const isDark = theme === "dark" || theme === "system";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="text-gray-400 hover:text-white transition-colors text-sm font-medium"
    >
      <span className="text-lg md:text-base">{theme === "dark" ? "☀️" : "🌙"}</span>
      <span className="hidden md:block text-sm font-medium">
        {theme === "dark" ? "Светлая" : "Темная"}
      </span>
    </button>
  );
}