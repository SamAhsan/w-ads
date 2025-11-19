import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";
import { useLocale } from "../i18n/LocaleContext.jsx";
import gettingStartedContent from "../i18n/gettingStartedContent.json" with { type: "json" };

const REQUIREMENT_ICONS = {
  meta: "/req/meta.png",
  waba: "/req/waba.png",
  token: "/req/token.png",
  webhook: "/req/webhook.png",
  billing: "/req/billing.png",
  templates: "/req/templates.png",
};

const GETTING_STARTED_SEO = {
  title: {
    en: "Getting Started with W-ads | Launch WhatsApp Campaigns in Türkiye",
    tr: "W-ads ile Başlarken | Türkiye'de WhatsApp Kampanyaları Başlatın"
  },
  description: {
    en: "Follow our quick-start guide to configure WhatsApp Business messaging, upload audiences and automate WhatsApp marketing with W-ads in Türkiye.",
    tr: "WhatsApp Business mesajlaşmasını yapılandırmak, kitlelerinizi yüklemek ve Türkiye'de WhatsApp pazarlamasını W-ads ile otomatikleştirmek için hızlı başlangıç rehberimizi izleyin."
  },
  keywords: {
    en: "WhatsApp bulk messaging, WhatsApp campaign, WhatsApp marketing in Türkiye, W-ads",
    tr: "WhatsApp toplu mesajlaşma, WhatsApp kampanya, Türkiye'de WhatsApp pazarlama, W-ads"
  }
};

function AccentHeading({ heading }) {
  return (
    <h2 className="section__title">
      {heading.before}
      <span className="accent">{heading.accent}</span>
      {heading.after}
    </h2>
  );
}

function HeroHeading({ heading }) {
  return (
    <h1>
      {heading.before}
      <span className="accent">{heading.accent}</span>
      {heading.after}
    </h1>
  );
}

export default function GettingStarted() {
  const { locale, makePath } = useLocale();
  const copy = gettingStartedContent[locale];
  const contactPath = makePath("/contact");

  return (
    <>
      <SEO title={GETTING_STARTED_SEO.title} description={GETTING_STARTED_SEO.description} keywords={GETTING_STARTED_SEO.keywords} />
      <main className="getting">
      <section className="hero-split hero-plain reveal" data-ani="left">
        <div className="container hero-split__grid">
          <div className="hero-split__text">
            <HeroHeading heading={copy.hero.heading} />
            <p className="lead">{copy.hero.lead}</p>
            <div className="hero__ctas">
              <Link to={contactPath} className="btn btn--primary">
                {copy.hero.primaryCta}
              </Link>
              <a className="btn btn--ghost" href={copy.hero.secondaryHref}>
                {copy.hero.secondaryCta}
              </a>
            </div>
          </div>

          <div className="hero-split__media">
            <img
              src="/solutions.png"
              alt={copy.hero.imageAlt}
              className="hero-split__img"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section id="requirements" className="section req-rail reveal" data-ani="up">
        <div className="container">
          <h2 className="section__title">{copy.requirements.title}</h2>

          <ul className="reqrail" data-stagger>
            {copy.requirements.items.map((item) => (
              <li className="reqrail__item" key={item.title}>
                <div className="reqrail__badge">
                  <img
                    src={REQUIREMENT_ICONS[item.key]}
                    alt=""
                    className="reqrail__img"
                    loading="lazy"
                    onError={(e) => (e.currentTarget.style.display = "none")}
                  />
                  <span className="reqrail__dot" aria-hidden />
                </div>

                <div className="reqrail__body">
                  <h3 className="reqrail__title">{item.title}</h3>
                  <ul className="reqrail__list">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>

          <p className="muted reqrail__note">{copy.requirements.note}</p>
        </div>
      </section>

      <section className="section reveal" data-ani="right">
        <div className="container">
          <AccentHeading heading={copy.flow.heading} />
          <ol className="gs__steps" data-stagger>
            {copy.flow.steps.map((step, index) => (
              <li key={step}>
                <span className="badge3">{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section dash-shot reveal" data-ani="up">
        <div className="container">
          <img
            src="/dashboard2.png"
            alt={locale === "tr" ? "w-ads panel \u00f6nizlemesi" : "w-ads dashboard preview"}
            className="dashshot"
            loading="lazy"
          />
        </div>
      </section>

      <section className="section section--wa wa-invert reveal" data-ani="scale">
        <div className="container cta__wrap">
          <h2>{copy.cta.title}</h2>
          <p>{copy.cta.body}</p>
          <Link to={contactPath} className="btn btn--inverse">
            {copy.cta.button}
          </Link>
        </div>
      </section>
    </main>
    </>
  );
}



