import { createContext, useContext, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const LocaleContext = createContext(null);

const TR_PREFIX = "/tr";

function normalizePath(pathname = "/") {
  if (!pathname.startsWith("/")) {
    return `/${pathname}`;
  }
  return pathname;
}

function toLocalizedPath(pathname, targetLocale) {
  const normalized = normalizePath(pathname);

  if (targetLocale === "tr") {
    if (normalized === TR_PREFIX) return TR_PREFIX;
    if (normalized.startsWith(`${TR_PREFIX}/`)) return normalized;
    if (normalized === "/") return TR_PREFIX;
    return `${TR_PREFIX}${normalized}`;
  }

  if (normalized === TR_PREFIX) return "/";
  if (normalized.startsWith(`${TR_PREFIX}/`)) {
    const stripped = normalized.slice(TR_PREFIX.length);
    return stripped.length ? stripped : "/";
  }

  return normalized;
}

export function LocaleProvider({ locale, children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const value = useMemo(() => {
    return {
      locale,
      isTurkish: locale === "tr",
      pathname: location.pathname,
      toLocalizedPath: (relativePath) => toLocalizedPath(relativePath, locale),
      makePath: (relativePath, forcedLocale = locale) =>
        toLocalizedPath(relativePath, forcedLocale),
      switchLocale: (targetLocale, options = {}) =>
        navigate(toLocalizedPath(location.pathname, targetLocale), {
          replace: options.replace ?? false,
        }),
      getPathForLocale: (targetLocale, sourcePath = location.pathname) =>
        toLocalizedPath(sourcePath, targetLocale),
    };
  }, [locale, location.pathname, navigate]);

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return ctx;
}
