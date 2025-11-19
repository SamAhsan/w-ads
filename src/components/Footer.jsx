import { useLocale } from "../i18n/LocaleContext.jsx";

const FOOTER_COPY = {
  en: {
    main: `\u00a9 ${new Date().getFullYear()} w-ads.com.tr \u2013 WhatsApp Campaigns & BSP Platform`,
    sub: "GDPR & KVKK compliant \u2013 Official Meta API workflows",
  },
  tr: {
    main: `\u00a9 ${new Date().getFullYear()} w-ads.com.tr \u2013 WhatsApp Kampanyaları & BSP Platformu`,
    sub: "KVKK & GDPR uyumlu \u2013 Resm\u00ee Meta API s\u00fcre\u00e7leri",
  },
};

export default function Footer() {
  const { locale } = useLocale();

  return (
    <footer className="footer">
      <div className="container footer__wrap">
        <p>{FOOTER_COPY[locale].main}</p>
        <p className="footer__sub">{FOOTER_COPY[locale].sub}</p>
      </div>
    </footer>
  );
}

