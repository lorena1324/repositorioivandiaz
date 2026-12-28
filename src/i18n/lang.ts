import type { Lang } from "./translations";

export const STORAGE_KEY = "lang";

/** Reads the language from the first path segment ("/en/..." → "en"). */
export const parseLangFromPath = (pathname: string): Lang =>
  pathname.split("/")[1] === "en" ? "en" : "es";

/** Stored preference, otherwise the browser language, defaulting to Spanish. */
export const getPreferredLang = (): Lang => {
  if (typeof window === "undefined") return "es";

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "es" || stored === "en") return stored;

  return window.navigator.language.toLowerCase().startsWith("en") ? "en" : "es";
};
