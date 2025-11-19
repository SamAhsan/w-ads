import { useState } from "react";
import { useLocale } from "../i18n/LocaleContext.jsx";
import SEO from "../components/SEO.jsx";
import createAccountContent from "../i18n/createAccountContent.json" with { type: "json" };


const CREATE_ACCOUNT_SEO = {
  title: {
    en: "Create Your W-ads Account | Start WhatsApp Bulk Messaging in Türkiye",
    tr: "W-ads Hesabınızı Oluşturun | Türkiye'de WhatsApp Toplu Mesajlaşmaya Başlayın"
  },
  description: {
    en: "Submit your onboarding details and unlock compliant WhatsApp marketing tools from W-ads for businesses in Türkiye.",
    tr: "Onboarding bilgilerinizi gönderin ve W-ads'in Türkiye'deki işletmelere sunduğu uyumlu WhatsApp pazarlama araçlarına erişin."
  },
  keywords: {
    en: "WhatsApp bulk messaging, WhatsApp campaign, WhatsApp marketing in Türkiye, W-ads",
    tr: "WhatsApp toplu mesajlaşma, WhatsApp kampanya, Türkiye'de WhatsApp pazarlama, W-ads"
  }
};
const FORMSPREE_URL = "https://formspree.io/f/mgvnwnzl";

const OPTIONS = {
  countries: {
    tr: { en: "T\u00fcrkiye", tr: "T\u00fcrkiye" },
    uk: { en: "United Kingdom", tr: "Birle\u015fik Krall\u0131k" },
    us: { en: "United States", tr: "Amerika Birle\u015fik Devletleri" },
    de: { en: "Germany", tr: "Almanya" },
    nl: { en: "Netherlands", tr: "Hollanda" },
    fr: { en: "France", tr: "Fransa" },
    uae: { en: "UAE", tr: "BAE" },
    sa: { en: "Saudi Arabia", tr: "Suudi Arabistan" },
    other: { en: "Other", tr: "Di\u011fer" },
  },
  industries: {
    ecommerce: { en: "E-commerce", tr: "E-ticaret" },
    education: { en: "Education", tr: "E\u011fitim" },
    healthcare: { en: "Healthcare", tr: "Sa\u011fl\u0131k" },
    realEstate: { en: "Real Estate", tr: "Gayrimenkul" },
    services: { en: "Services", tr: "Hizmet" },
    hospitality: { en: "Hospitality", tr: "Turizm & Otelcilik" },
    other: { en: "Other", tr: "Di\u011fer" },
  },
  useCases: {
    promotions: { en: "Promotions / Campaigns", tr: "Promosyonlar / Kampanyalar" },
    updates: { en: "Order / Delivery Updates", tr: "Sipari\u015f / Teslimat G\u00fcncellemeleri" },
    appointments: { en: "Appointment Reminders", tr: "Randevu Hat\u0131rlatmalar\u0131" },
    nurture: { en: "Lead Nurturing", tr: "Aday Besleme" },
    support: { en: "Support / 2-Way Inbox", tr: "Destek / \u00c7ift Y\u00f6nl\u00fc Gelen Kutusu" },
    other: { en: "Other", tr: "Di\u011fer" },
  },
  volumes: {
    lt5: { en: "< 5k / month", tr: "Ayda < 5 bin" },
    to25: { en: "5k - 25k / month", tr: "Ayda 5 bin - 25 bin" },
    to100: { en: "25k - 100k / month", tr: "Ayda 25 bin - 100 bin" },
    gt100: { en: "> 100k / month", tr: "Ayda > 100 bin" },
  },
  numbers: {
    one: { en: "1", tr: "1" },
    few: { en: "2-3", tr: "2-3" },
    several: { en: "4-10", tr: "4-10" },
    many: { en: "> 10", tr: "> 10" },
  },
  languages: {
    en: { en: "English", tr: "\u0130ngilizce" },
    tr: { en: "Turkish", tr: "T\u00fcrk\u00e7e" },
  },
  hear: {
    google: { en: "Google", tr: "Google" },
    referral: { en: "Referral", tr: "Referans" },
    instagram: { en: "Instagram", tr: "Instagram" },
    linkedin: { en: "LinkedIn", tr: "LinkedIn" },
    event: { en: "Event / Conference", tr: "Etkinlik / Konferans" },
    other: { en: "Other", tr: "Di\u011fer" },
  },
};

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  company: "",
  website: "",
  country: "tr",
  industry: "ecommerce",
  useCase: "promotions",
  volume: "lt5",
  numbersCount: "one",
  preferredLang: "en",
  startDate: "",
  needMetaSetup: true,
  needTemplateHelp: true,
  hear: "google",
  message: "",
  consent: false,
};


export default function CreateAccount() {
  const { locale } = useLocale();
  const copy = createAccountContent[locale];

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  function onChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  }

  function labelFor(optionGroup, key) {
    return OPTIONS[optionGroup][key][locale];
  }

  function labelEn(optionGroup, key) {
    return OPTIONS[optionGroup][key].en;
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

    setBusy(true);
    try {
      const payload = {
        name: form.name,
        email: form.email,
        phone: form.phone,
        company: form.company,
        website: form.website,
        country: labelEn("countries", form.country),
        industry: labelEn("industries", form.industry),
        use_case: labelEn("useCases", form.useCase),
        volume: labelEn("volumes", form.volume),
        whatsapp_numbers: labelEn("numbers", form.numbersCount),
        preferred_language: labelEn("languages", form.preferredLang),
        desired_start_date: form.startDate || "-",
        need_meta_api_setup: form.needMetaSetup ? "yes" : "no",
        need_template_help: form.needTemplateHelp ? "yes" : "no",
        hear_about_us: labelEn("hear", form.hear),
        message: form.message,
        consent: form.consent ? "yes" : "no",
        page: typeof window !== "undefined" ? window.location.href : "",
        subject: "New account request (w-ads)",
      };

      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      setSent(true);
      setForm(INITIAL_FORM);
    } catch (error) {
      window.alert(copy.submitError + (error?.message || copy.genericError));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <SEO title={CREATE_ACCOUNT_SEO.title} description={CREATE_ACCOUNT_SEO.description} keywords={CREATE_ACCOUNT_SEO.keywords} />
      <main className="section createacct">
      <div className="container" style={{ maxWidth: 860 }}>
        <h1>{copy.title}</h1>
        <p className="lead" style={{ marginTop: ".2rem" }}>
          {copy.lead}
        </p>

        <div className="card" style={{ padding: "1rem", marginTop: ".8rem" }}>
          {sent && (
            <div className="alert alert--success" style={{ marginBottom: ".8rem" }}>
              {copy.success}
            </div>
          )}

          <form
            onSubmit={onSubmit}
            noValidate
            style={{ display: "grid", gap: ".9rem" }}
          >
            <div className="form__row">
              <div className={`field float ${errors.name ? "has-error" : ""}`}>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder=" "
                />
                <label htmlFor="name">{copy.labels.name}</label>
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
                <label htmlFor="company">{copy.labels.company}</label>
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
                <label htmlFor="email">{copy.labels.email}</label>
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
                <label htmlFor="phone">{copy.labels.phone}</label>
                {errors.phone && <span className="error">{errors.phone}</span>}
              </div>
            </div>

            <div className="form__row">
              <div className="field float">
                <input
                  id="website"
                  name="website"
                  value={form.website}
                  onChange={onChange}
                  placeholder=" "
                />
                <label htmlFor="website">{copy.labels.website}</label>
              </div>
              <div className="field">
                <label htmlFor="country" style={{ fontWeight: 700 }}>
                  {copy.labels.country}
                </label>
                <select
                  id="country"
                  name="country"
                  value={form.country}
                  onChange={onChange}
                >
                  {Object.keys(OPTIONS.countries).map((key) => (
                    <option key={key} value={key}>
                      {labelFor("countries", key)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form__row">
              <div className="field">
                <label htmlFor="industry" style={{ fontWeight: 700 }}>
                  {copy.labels.industry}
                </label>
                <select
                  id="industry"
                  name="industry"
                  value={form.industry}
                  onChange={onChange}
                >
                  {Object.keys(OPTIONS.industries).map((key) => (
                    <option key={key} value={key}>
                      {labelFor("industries", key)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="useCase" style={{ fontWeight: 700 }}>
                  {copy.labels.useCase}
                </label>
                <select
                  id="useCase"
                  name="useCase"
                  value={form.useCase}
                  onChange={onChange}
                >
                  {Object.keys(OPTIONS.useCases).map((key) => (
                    <option key={key} value={key}>
                      {labelFor("useCases", key)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form__row">
              <div className="field">
                <label htmlFor="volume" style={{ fontWeight: 700 }}>
                  {copy.labels.volume}
                </label>
                <select
                  id="volume"
                  name="volume"
                  value={form.volume}
                  onChange={onChange}
                >
                  {Object.keys(OPTIONS.volumes).map((key) => (
                    <option key={key} value={key}>
                      {labelFor("volumes", key)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="numbersCount" style={{ fontWeight: 700 }}>
                  {copy.labels.numbers}
                </label>
                <select
                  id="numbersCount"
                  name="numbersCount"
                  value={form.numbersCount}
                  onChange={onChange}
                >
                  {Object.keys(OPTIONS.numbers).map((key) => (
                    <option key={key} value={key}>
                      {labelFor("numbers", key)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form__row">
              <div className="field">
                <label htmlFor="preferredLang" style={{ fontWeight: 700 }}>
                  {copy.labels.preferredLang}
                </label>
                <select
                  id="preferredLang"
                  name="preferredLang"
                  value={form.preferredLang}
                  onChange={onChange}
                >
                  {Object.keys(OPTIONS.languages).map((key) => (
                    <option key={key} value={key}>
                      {labelFor("languages", key)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="startDate" style={{ fontWeight: 700 }}>
                  {copy.labels.startDate}
                </label>
                <input
                  id="startDate"
                  name="startDate"
                  type="date"
                  value={form.startDate}
                  onChange={onChange}
                />
              </div>
            </div>

            <div className="form__row">
              <label className="check">
                <input
                  type="checkbox"
                  name="needMetaSetup"
                  checked={form.needMetaSetup}
                  onChange={onChange}
                />
                <span>{copy.labels.needMetaSetup}</span>
              </label>
              <label className="check">
                <input
                  type="checkbox"
                  name="needTemplateHelp"
                  checked={form.needTemplateHelp}
                  onChange={onChange}
                />
                <span>{copy.labels.needTemplateHelp}</span>
              </label>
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
              <label htmlFor="message">{copy.labels.message}</label>
              {errors.message && <span className="error">{errors.message}</span>}
            </div>

            <div className="field">
              <label htmlFor="hear" style={{ fontWeight: 700 }}>
                {copy.labels.hear}
              </label>
              <select
                id="hear"
                name="hear"
                value={form.hear}
                onChange={onChange}
              >
                {Object.keys(OPTIONS.hear).map((key) => (
                  <option key={key} value={key}>
                    {labelFor("hear", key)}
                  </option>
                ))}
              </select>
            </div>

            <label className={`check ${errors.consent ? "has-error" : ""}`}>
              <input
                type="checkbox"
                name="consent"
                checked={form.consent}
                onChange={onChange}
              />
              <span>{copy.labels.consent}</span>
            </label>
            {errors.consent && <div className="error">{errors.consent}</div>}

            <input type="text" name="_gotcha" style={{ display: "none" }} autoComplete="off" />

            <div className="form__actions">
              <button className="btn btn--primary" type="submit" disabled={busy}>
                {busy ? copy.labels.sending : copy.labels.send}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
    </>
  );
}




