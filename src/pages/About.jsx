import WaveDivider from "../components/WaveDivider.jsx";
import SEO from "../components/SEO.jsx";
import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import { useLocale } from "../i18n/LocaleContext.jsx";
import aboutContent from "../i18n/aboutContent.json" with { type: "json" };


const ABOUT_SEO = {
  title: {
    en: "About W-ads | WhatsApp Campaign Experts in Türkiye",
    tr: "W-ads Hakkında | Türkiye'de WhatsApp Kampanya Uzmanları"
  },
  description: {
    en: "Discover how W-ads delivers compliant WhatsApp bulk messaging, marketing automation and analytics for businesses across Türkiye.",
    tr: "W-ads'in Türkiye'deki işletmeler için uyumlu WhatsApp toplu mesajlaşma, pazarlama otomasyonu ve analitik sunduğunu keşfedin."
  },
  keywords: {
    en: "WhatsApp bulk messaging, WhatsApp campaign, WhatsApp marketing in Türkiye, W-ads",
    tr: "WhatsApp toplu mesajlaşma, WhatsApp kampanya, Türkiye'de WhatsApp pazarlama, W-ads"
  }
};
function AccentTitle({ titleBefore, titleAccent }) {
  return (
    <h1>
      {titleBefore}
      <span className="accent">{titleAccent}</span>
    </h1>
  );
}

export default function About() {
  const { isAuthed } = useAuth();
  const { locale, makePath } = useLocale();
  const copy = aboutContent[locale];

  const primaryPath = makePath(isAuthed ? "/dashboard" : "/login");

  return (
    <>
      <SEO title={ABOUT_SEO.title} description={ABOUT_SEO.description} keywords={ABOUT_SEO.keywords} />
      <main className="about">
      <section className="hero-split hero-plain reveal" data-ani="left">
        <div className="container hero-split__grid">
          <div className="hero-split__text">
            <AccentTitle
              titleBefore={copy.hero.titleBefore}
              titleAccent={copy.hero.titleAccent}
            />
            <p className="lead">{copy.hero.lead}</p>
          </div>

          <div className="hero-split__media">
            <img
              src="/about.png"
              alt={copy.hero.imageAlt}
              className="hero-split__img"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <WaveDivider position="bottom" variant="soft" />

      <section className="section">
        <div className="container">
          <div className="about__grid-2">
            {copy.pillars.map((pillar) => (
              <div key={pillar.title} className="about__card">
                <h2 className="section__title">{pillar.title}</h2>
                <p>{pillar.body}</p>
                <ul className="ticklist">
                  {pillar.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section values reveal" data-ani="up">
        <div className="container">
          <h2 className="section__title">{copy.values.title}</h2>

          <div className="v-grid" data-stagger>
            {copy.values.items.map((value) => (
              <article className="v-card" key={value.title}>
                <div className="v-badge">
                  <img src={value.img} alt="" className="v-img" loading="lazy" />
                </div>
                <div>
                  <h3 className="v-title">{value.title}</h3>
                  <p className="v-desc">{value.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section__title">{copy.journey.title}</h2>
          <ol className="timeline">
            {copy.journey.items.map((step) => (
              <li key={step.title}>
                <span className="tl__dot" />
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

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

      <section className="cta">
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

