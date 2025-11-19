import { useState } from "react";
import { useLocale } from "../i18n/LocaleContext.jsx";
import SEO from "../components/SEO.jsx";
import contactContent from "../i18n/contactContent.json" with { type: "json" };


const CONTACT_SEO = {
  title: {
    en: "Contact W-ads | Request Your WhatsApp Marketing Account in Türkiye",
    tr: "W-ads ile İletişime Geçin | Türkiye'de WhatsApp Pazarlama Hesabı Talep Edin"
  },
  description: {
    en: "Reach the W-ads team to schedule a demo, create a WhatsApp bulk messaging account or get campaign support for Türkiye.",
    tr: "Türkiye'de WhatsApp toplu mesajlaşma hesabı açmak, demo almak veya kampanya desteği için W-ads ekibiyle iletişime geçin."
  },
  keywords: {
    en: "WhatsApp bulk messaging, WhatsApp campaign, WhatsApp marketing in Türkiye, W-ads",
    tr: "WhatsApp toplu mesajlaşma, WhatsApp kampanya, Türkiye'de WhatsApp pazarlama, W-ads"
  }
};
const SERVICE_KEYS = ["bulk", "meta", "inbox", "analytics", "crm"];
const PREFERRED_CHANNELS = ["whatsapp", "email", "phone"];
const QUICK_CHANNELS = ["whatsapp", "email", "phone"];

const CONTACT_LINKS = {
  whatsappPrimary: "https://wa.me/+905455244699",
  whatsappSupport: "https://wa.me/+90532393864",
  email: "mailto:info@w-ads.com.tr",
  phone: "tel:+905455244699",
};

const QUICK_LINKS = {
  whatsapp: CONTACT_LINKS.whatsappPrimary,
  email: CONTACT_LINKS.email,
  phone: CONTACT_LINKS.phone,
};

export default function Contact() {
  const { locale } = useLocale();
  const copy = contactContent[locale];

  const [tab, setTab] = useState("sales");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    consent: false,
    services: [],
    preferred: "whatsapp",
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function onChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  }

  function toggleService(key) {
    setForm((f) => {
      const has = f.services.includes(key);
      return {
        ...f,
        services: has ? f.services.filter((s) => s !== key) : [...f.services, key],
      };
    });
  }

  function validate() {
    const err = {};
    if (!form.name.trim()) err.name = copy.errors.name;
    const hasEmail = form.email.trim();
    const hasPhone = form.phone.trim();
    if (!hasEmail && !hasPhone) {
      err.email = copy.errors.contact;
      err.phone = copy.errors.contact;
    }
    if (hasEmail && !/^\S+@\S+\.\S+$/.test(hasEmail)) err.email = copy.errors.invalidEmail;
    if (!form.message.trim()) err.message = copy.errors.message;
    if (!form.consent) err.consent = copy.errors.consent;
    return err;
  }

  async function onSubmit(e) {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length) return;

    try {
      const response = await fetch("https://formspree.io/f/mzzalazr", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });
      if (!response.ok) {
        throw new Error(await response.text());
      }
      setSent(true);
      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
        consent: false,
        services: [],
        preferred: "whatsapp",
      });
      setTimeout(() => setSent(false), 4000);
    } catch (error) {
      window.alert(copy.form.submitError + (error?.message || copy.form.genericError));
    }
  }

  return (
    <>
      <SEO title={CONTACT_SEO.title} description={CONTACT_SEO.description} keywords={CONTACT_SEO.keywords} />
      <main className="contact">
      <section className="subhero subhero--contact">
        <div className="subhero__overlay" />
        <div
          className="container subhero__wrap"
          style={{ textAlign: "center", position: "relative", zIndex: 1 }}
        >
          <HeroHeading heading={copy.hero.heading} />
          <p className="lead" style={{ maxWidth: "60ch", margin: "0 auto" }}>
            {copy.hero.lead}
          </p>

          <div className="tabs">
            <button
              className={`tab ${tab === "sales" ? "is-active" : ""}`}
              onClick={() => setTab("sales")}
            >
              {copy.hero.tabs.sales}
            </button>
            <button
              className={`tab ${tab === "support" ? "is-active" : ""}`}
              onClick={() => setTab("support")}
            >
              {copy.hero.tabs.support}
            </button>
          </div>

          <div className="quick">
            {QUICK_CHANNELS.map((key) => (
              <QuickCard
                key={key}
                title={copy.hero.quick[key].title}
                desc={copy.hero.quick[key].desc}
                href={QUICK_LINKS[key]}
                icon={
                  key === "whatsapp"
                    ? <IconWhatsApp />
                    : key === "email"
                    ? <IconMail />
                    : <IconPhone />
                }
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section contact-why reveal" data-ani="left">
        <div className="container why__grid">
          <div className="why__text">
            <SectionHeading heading={copy.why.heading} />
            <p className="lead">{copy.why.lead}</p>

            <ul className="why__list">
              {copy.why.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="why__badges">
              {copy.why.badges.map((badge, index) => (
                <span
                  key={badge}
                  className={`badge${index === 0 ? " badge--wa" : ""}`}
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="why__media">
            <img
              src="/contact.png"
              alt={copy.why.imageAlt}
              className="why__img"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contact__grid">
          <aside className="card contact__info pro">
            <h2 className="card__title" style={{ marginTop: 0 }}>
              {copy.info.cardTitle[tab]}
            </h2>
            <p className="card__desc">{copy.info.description}</p>

            <div className="contact__list">
              <div>
                <span className="contact__icon">
                  <IconMapPin />
                </span>
                <span>{copy.info.location}</span>
              </div>
              <div>
                <span className="contact__icon">
                  <IconClock />
                </span>
                <span>{copy.info.hours}</span>
              </div>
              <div>
                <span className="contact__icon">
                  <IconShield />
                </span>
                <span>{copy.info.compliance}</span>
              </div>
            </div>

            <div className="contact__note">{copy.info.note}</div>

            <div className="contact__badges">
              {copy.info.badges.map((badge, index) => (
                <span
                  key={badge}
                  className={`badge${index === 0 ? " badge--wa" : ""}`}
                >
                  {badge}
                </span>
              ))}
            </div>

            <div className="map map--mono">
              <iframe
                title={copy.info.mapTitle}
                src="https://www.google.com/maps?q=CeyberIzmir%20Turkey&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>

          <div className="card contact__form pro">
            {sent && (
              <div className="alert alert--success">{copy.form.success}</div>
            )}

            <form onSubmit={onSubmit} noValidate>
              <div className="form__row">
                <div className={`field float ${errors.name ? "has-error" : ""}`}>
                  <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder=" "
                  />
                  <label htmlFor="name">{copy.form.name}</label>
                  {errors.name && <span className="error">{errors.name}</span>}
                </div>
                <div className="field float">
                  <input
                    id="company"
                    name="company"
                    value={form.company}
                    onChange={onChange}
                    placeholder=" "
                  />
                  <label htmlFor="company">{copy.form.company}</label>
                </div>
              </div>

              <div className="form__row">
                <div className={`field float ${errors.email ? "has-error" : ""}`}>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder=" "
                  />
                  <label htmlFor="email">
                    {copy.form.email}
                    {errors.phone ? " *" : ""}
                  </label>
                  {errors.email && <span className="error">{errors.email}</span>}
                </div>
                <div className={`field float ${errors.phone ? "has-error" : ""}`}>
                  <input
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    placeholder=" "
                  />
                  <label htmlFor="phone">
                    {copy.form.phone}
                    {errors.email ? " *" : ""}
                  </label>
                  {errors.phone && <span className="error">{errors.phone}</span>}
                </div>
              </div>

              <div className="field">
                <div className="labelrow">
                  <span className="label">{copy.form.interestLabel}</span>
                  <span className="muted">{copy.form.interestHint}</span>
                </div>
                <div className="chips">
                  {SERVICE_KEYS.map((key) => (
                    <button
                      key={key}
                      type="button"
                      className={`chip ${form.services.includes(key) ? "is-active" : ""}`}
                      onClick={() => toggleService(key)}
                    >
                      {copy.form.services[key]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field">
                <div className="labelrow">
                  <span className="label">{copy.form.preferredLabel}</span>
                </div>
                <div className="radios">
                  {PREFERRED_CHANNELS.map((opt) => (
                    <label key={opt} className="radio">
                      <input
                        type="radio"
                        name="preferred"
                        value={opt}
                        checked={form.preferred === opt}
                        onChange={onChange}
                      />
                      <span className="radio__label">
                        {copy.form.preferredOptions[opt]}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className={`field float ${errors.message ? "has-error" : ""}`}>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={onChange}
                  placeholder=" "
                />
                <label htmlFor="message">{copy.form.message}</label>
                {errors.message && <span className="error">{errors.message}</span>}
              </div>

              <label className={`check ${errors.consent ? "has-error" : ""}`}>
                <input
                  type="checkbox"
                  name="consent"
                  checked={form.consent}
                  onChange={onChange}
                />
                <span>{copy.form.consent}</span>
              </label>
              {errors.consent && <div className="error">{errors.consent}</div>}

              <div className="form__actions">
                <button className="btn btn--primary" type="submit">
                  {copy.form.submit}
                </button>
                <a
                  className="btn btn--ghost"
                  href={CONTACT_LINKS.whatsappSupport}
                  target="_blank"
                  rel="noreferrer"
                >
                  {copy.form.chat}
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="section section--wa wa-invert">
        <div className="container cta__wrap">
          <h2>{copy.cta.title}</h2>
          <p>{copy.cta.body}</p>
          <a
            className="btn btn--inverse"
            href={CONTACT_LINKS.whatsappSupport}
            target="_blank"
            rel="noreferrer"
          >
            {copy.cta.button}
          </a>
        </div>
      </section>
    </main>
    </>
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

function SectionHeading({ heading }) {
  return (
    <h2 className="section__title">
      {heading.before}
      <span className="accent">{heading.accent}</span>
      {heading.after}
    </h2>
  );
}

function QuickCard({ title, desc, href, icon }) {
  return (
    <a className="quick__card" href={href} target="_blank" rel="noreferrer">
      <div className="quick__icon">{icon}</div>
      <div>
        <div className="quick__title">{title}</div>
        <div className="quick__desc">{desc}</div>
      </div>
    </a>
  );
}

function IconWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <rect
        x="3.5"
        y="4.5"
        width="17"
        height="13"
        rx="3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M8 17.5 L6 20.5 L6 17.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconMail() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M3 7l9 6 9-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M22 16.9v2.6a2 2 0 0 1-2.2 2c-3.2-.3-6.2-1.8-8.7-4.3s-4-5.5-4.3-8.7A2 2 0 0 1 9 6h2.6a2 2 0 0 1 2 1.7l.2 1.6a2 2 0 0 1-.6 1.5l-1.2 1.2a12 12 0 0 0 5.4 5.4l1.2-1.2a2 2 0 0 1 1.5-.6l1.6.2a2 2 0 0 1 1.7 2.1z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconMapPin() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a7 7 0 017 7c0 5-7 13-7 13S5 14 5 9a7 7 0 017-7zm0 9a2 2 0 100-4 2 2 0 000 4z"
      />
    </svg>
  );
}

function IconClock() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path d="M12 6v6l4 2" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconShield() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M12 2l7 3v6c0 5-3.5 9.5-7 11-3.5-1.5-7-6-7-11V5l7-3z" fill="currentColor" />
      <path d="M8.5 12.5l2 2 4-4" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

