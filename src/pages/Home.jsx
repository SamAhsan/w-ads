import { Link } from "react-router-dom";
import ImageCarousel from "../components/ImageCarousel.jsx";
import WaveDivider from "../components/WaveDivider.jsx";
import SEO from "../components/SEO.jsx";
import { useAuth } from "../auth/AuthContext.jsx";
import { useLocale } from "../i18n/LocaleContext.jsx";
import homeContent from "../i18n/homeContent.json" with { type: "json" };

const LOGOS = [
  { src: "/logos/dogrucan.png", alt: "Do\u011frucan" },
  { src: "/logos/meltemkids.png", alt: "MeltemKids" },
  { src: "/logos/puhax.png", alt: "Puhax" },
  { src: "/logos/Tezdijital.png", alt: "Tez Dijital" },
  { src: "/logos/Globalidp.png", alt: "Global IDP" },
  { src: "/logos/sadapembe.png", alt: "Sada Pembe" },
];

const METRIC_META = [
  { key: "delivery", value: "94.2%", dashArray: "189.4 201.06" },
  { key: "read", value: "79.1%", dashArray: "159.04 201.06" },
  { key: "reply", value: "48.9%", dashArray: "95.04 201.06" },
  { key: "time", value: "~2m", variant: "time" },
];

const HOME_SEO = {
  title: {
    en: "W-ads | WhatsApp Bulk Messaging & Marketing in Türkiye",
    tr: "W-ads | Türkiye'de WhatsApp Toplu Mesajlaşma ve Pazarlama"
  },
  description: {
    en: "Plan, launch and track WhatsApp bulk messaging campaigns in Türkiye with W-ads. Upload contacts, automate WhatsApp marketing and manage customer chats from one dashboard.",
    tr: "W-ads ile Türkiye'de WhatsApp toplu mesajlaşma kampanyalarını planlayın, gönderin ve yönetin. Liste yükleyin, WhatsApp pazarlamasını otomatikleştirin ve sohbetleri tek panelden yönetin."
  },
  keywords: {
    en: "WhatsApp bulk messaging, WhatsApp campaign, WhatsApp marketing in Türkiye, W-ads",
    tr: "WhatsApp toplu mesajlaşma, WhatsApp kampanya, Türkiye'de WhatsApp pazarlama, W-ads"
  }
};

function AccentHeading({ heading }) {
  return (
    <span>
      {heading.before}
      <span className="accent">{heading.accent}</span>
      {heading.after}
    </span>
  );
}

export default function Home() {
  const { isAuthed } = useAuth();
  const { locale, makePath } = useLocale();
  const copy = homeContent[locale];

  const primaryPath = makePath(isAuthed ? "/dashboard" : "/login");

  return (
    <>
      <SEO title={HOME_SEO.title} description={HOME_SEO.description} keywords={HOME_SEO.keywords} />
      <main>
      <section className="hero hero--pro reveal" data-ani="up">
        <div className="container hero__wrap">
          <div className="hero__text">
            <h1>
              {copy.hero.titleBefore}
              <span className="accent">{copy.hero.titleAccent}</span>
              {copy.hero.titleAfter}
            </h1>
            <p className="lead">{copy.hero.lead}</p>
            <div className="hero__ctas">
              <Link to={primaryPath} className="btn btn--primary">
                {copy.hero.primaryCta}
              </Link>
              <a className="btn btn--ghost" href="#features">
                {copy.hero.secondaryCta}
              </a>
            </div>

            <ul className="hero__stats">
              {copy.hero.stats.map((stat) => (
                <li key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hero__media">
            <ImageCarousel />
          </div>
        </div>
      </section>

      <WaveDivider position="bottom" variant="soft" />

      <section className="badges">
        <div className="container badges__wrap">
          {copy.badges.map((badge, index) => (
            <div
              key={badge}
              className={`badge${index === 0 ? " badge--wa" : ""}`}
            >
              {badge}
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="section why2 reveal" data-ani="left">
        <div className="container">
          <h2 className="section__title">
            <AccentHeading heading={copy.why.heading} />
          </h2>

          <div className="why2__grid">
            <div className="why2__media">
              <div className="why2__frame">
                <img
                  src="/illu.png"
                  alt="w-ads campaign illustration"
                  className="why2__img"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="why2__content">
              {copy.why.cards.map((card) => (
                <div key={card.title} className="why2__card">
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="section__title">
            <AccentHeading heading={copy.steps.heading} />
          </h2>
          <ol className="steps">
            {copy.steps.items.map((item, index) => (
              <li key={item.title}>
                <span className="step__num">{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section results results--pro reveal" data-ani="up">
        <div className="container">
          <h2 className="section__title">{copy.results.title}</h2>
          <p className="lead results__lead">{copy.results.lead}</p>

          <div className="results__grid">
            {copy.results.cards.map((card) => (
              <article key={card.title} className="r-card">
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section dash-shot reveal" data-ani="up">
        <div className="container">
          <img
            src="/dashboard2.png"
            alt={
              locale === "tr"
                ? "w-ads panel önizlemesi"
                : "w-ads dashboard preview"
            }
            className="dashshot"
            loading="lazy"
          />
        </div>
      </section>

      <section className="section usecases usecases--wa reveal" data-ani="up">
        <div className="container">
          <h2 className="section__title">
            <AccentHeading heading={copy.usecases.heading} />
          </h2>

            <div className="usecases__grid">
              {copy.usecases.items.map((item) => (
                <div key={item.title} className="card usecase">
                  <div className="usecase__icon" aria-hidden="true">
                    {item.icon}
                  </div>
                  <h3>{item.title}</h3>
                  <ul>
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
        </div>
      </section>

      <section className="section stats2 reveal" data-ani="up">
        <div className="container">
          <h2 className="section__title">{copy.metrics.title}</h2>

          <div className="stats2__grid" data-stagger>
            {METRIC_META.map((meta, index) => {
              const text = copy.metrics.items[index];
              return (
                <article
                  key={meta.key}
                  className={`kcard${meta.variant === "time" ? " kcard--time" : ""}`}
                >
                  <div className="kchart">
                    {meta.variant === "time" ? (
                      <svg viewBox="0 0 88 88" width="88" height="88" aria-hidden="true">
                        <circle
                          cx="44"
                          cy="44"
                          r="32"
                          stroke="rgba(0,0,0,.08)"
                          strokeWidth="8"
                          fill="none"
                        />
                        <circle cx="44" cy="44" r="3" fill="var(--wa-deeper)" />
                        <line
                          x1="44"
                          y1="44"
                          x2="44"
                          y2="26"
                          stroke="var(--wa-deeper)"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                        <line
                          x1="44"
                          y1="44"
                          x2="58"
                          y2="44"
                          stroke="var(--wa-deeper)"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 88 88" width="88" height="88" aria-hidden="true">
                        <circle
                          cx="44"
                          cy="44"
                          r="32"
                          stroke="rgba(0,0,0,.08)"
                          strokeWidth="8"
                          fill="none"
                        />
                        <circle
                          cx="44"
                          cy="44"
                          r="32"
                          stroke="url(#kgrad)"
                          strokeWidth="8"
                          strokeLinecap="round"
                          fill="none"
                          transform="rotate(-90 44 44)"
                          strokeDasharray={meta.dashArray}
                        />
                        <defs>
                          <linearGradient id="kgrad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0" stopColor="var(--wa)" />
                            <stop offset="1" stopColor="var(--wa-dark)" />
                          </linearGradient>
                        </defs>
                      </svg>
                    )}
                    {meta.variant === "time" ? null : (
                      <div className="knum">{meta.value}</div>
                    )}
                  </div>
                  <div className="kmeta">
                    <div className="khead">
                      <h3>{text.title}</h3>
                      {meta.variant === "time" ? (
                        <span className="knum-badge">{meta.value}</span>
                      ) : null}
                    </div>
                    <p>{text.body}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="knote">{copy.metrics.note}</p>
        </div>
      </section>

      <section className="section faq-home">
        <div className="container">
          <h2 className="section__title">{copy.faq.title}</h2>
          {copy.faq.items.map((item, index) => (
            <details key={item.q} open={index === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section trust reveal" data-ani="up">
        <div className="container">
          <h2 className="section__title">{copy.trust.title}</h2>
          <div className="trust__row" data-stagger>
            {LOGOS.map((logo) => (
              <div key={logo.alt} className="trust__logo" title={logo.alt}>
                <img src={logo.src} alt={logo.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section testi">
        <div className="container">
          <h2 className="section__title">{copy.testimonials.title}</h2>
          <div className="testi__grid">
            {copy.testimonials.items.map((item) => (
              <article key={item.name} className="tcard">
                <div className="tcard__head">
                  <div className="avatar">{item.initial}</div>
                  <div>
                    <div className="name">{item.name}</div>
                    <div className="role">{item.role}</div>
                  </div>
                </div>
                <p className="quote">{`\u201c${item.quote}\u201d`}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--wa wa-invert reveal" data-ani="scale">
        <div className="container cta__wrap">
          <h2>{copy.cta.title}</h2>
          <p>{copy.cta.body}</p>
          <Link to={primaryPath} className="btn btn--primary">
            {copy.cta.button}
          </Link>
        </div>
      </section>
    </main>
    </>
  );
}

