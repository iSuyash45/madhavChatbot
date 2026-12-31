"use client";

import { useEffect, useState } from "react";

export default function useTheme() {
  const [darkMode, setDarkMode] = useState(false);
  const [themeReady, setThemeReady] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("madhav-theme");
    setDarkMode(savedTheme === "dark");
    setThemeReady(true);
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    localStorage.setItem("madhav-theme", darkMode ? "dark" : "light");
  }, [darkMode, themeReady]);

  return { darkMode, setDarkMode, themeReady };
}
