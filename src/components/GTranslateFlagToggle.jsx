import { useLocale } from "../i18n/LocaleContext.jsx";

export default function GTranslateFlagToggle() {
  const { locale, switchLocale } = useLocale();

  return (
    <div className="langtoggle">
      <button
        className={`langicon${locale === "en" ? " is-active" : ""}`}
        onClick={() => switchLocale("en")}
        aria-label="English"
        aria-pressed={locale === "en"}
      >
        <img src="/flags/en.png" alt="" />
      </button>
      <button
        className={`langicon${locale === "tr" ? " is-active" : ""}`}
        onClick={() => switchLocale("tr")}
        aria-label="Türkçe"
        aria-pressed={locale === "tr"}
      >
        <img src="/flags/tr.png" alt="" />
      </button>
    </div>
  );
}
