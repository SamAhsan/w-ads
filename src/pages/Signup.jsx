import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import { useLocale } from "../i18n/LocaleContext.jsx";
import SEO from "../components/SEO.jsx";
import signupContent from "../i18n/signupContent.json" with { type: "json" };


const SIGNUP_SEO = {
  title: {
    en: "Sign Up for W-ads | WhatsApp Campaigns & Marketing in Türkiye",
    tr: "W-ads'e Kaydolun | Türkiye'de WhatsApp Kampanya ve Pazarlama"
  },
  description: {
    en: "Register to access the W-ads dashboard for WhatsApp bulk messaging, audience management and analytics in Türkiye.",
    tr: "Türkiye'de WhatsApp toplu mesajlaşma, hedef kitle yönetimi ve analiz için W-ads paneline kaydolun."
  },
  keywords: {
    en: "WhatsApp bulk messaging, WhatsApp campaign, WhatsApp marketing in Türkiye, W-ads",
    tr: "WhatsApp toplu mesajlaşma, WhatsApp kampanya, Türkiye'de WhatsApp pazarlama, W-ads"
  }
};

export default function Signup() {
  const { signup } = useAuth();
  const nav = useNavigate();
  const { locale, makePath } = useLocale();
  const copy = signupContent[locale];

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    consent: false,
  });
  const [err, setErr] = useState("");

  function onChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    setErr("");
    if (!form.consent) {
      setErr(copy.errors.consent);
      return;
    }
    try {
      signup(form.name.trim(), form.email.trim(), form.password);
      nav(makePath("/dashboard"), { replace: true });
    } catch (error) {
      setErr(error?.message || copy.errors.generic);
    }
  }

  return (
    <>
      <SEO title={SIGNUP_SEO.title} description={SIGNUP_SEO.description} keywords={SIGNUP_SEO.keywords} />
      <main>
      <section className="subhero section--wa-soft" style={{ textAlign: "center" }}>
        <div className="container subhero__wrap">
          <h1>
            {copy.hero.titleBefore}
            <span className="accent">{copy.hero.titleAccent}</span>
          </h1>
          <p className="lead" style={{ maxWidth: "60ch", margin: "0 auto" }}>
            {copy.hero.lead}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 560 }}>
          <div className="card auth__card">
            {err && <div className="alert alert--error">{err}</div>}
            <form onSubmit={onSubmit} className="auth__form">
              <div className="field float">
                <input
                  name="name"
                  placeholder=" "
                  value={form.name}
                  onChange={onChange}
                  autoComplete="name"
                />
                <label>{copy.form.name}</label>
              </div>
              <div className="field float">
                <input
                  name="email"
                  type="email"
                  placeholder=" "
                  value={form.email}
                  onChange={onChange}
                  autoComplete="email"
                />
                <label>{copy.form.email}</label>
              </div>
              <div className="field float">
                <input
                  name="password"
                  type="password"
                  placeholder=" "
                  value={form.password}
                  onChange={onChange}
                  autoComplete="new-password"
                />
                <label>{copy.form.password}</label>
              </div>
              <label className="check">
                <input
                  type="checkbox"
                  name="consent"
                  checked={form.consent}
                  onChange={onChange}
                />
                <span>{copy.form.consent}</span>
              </label>
              <div className="form__actions">
                <button className="btn btn--primary" type="submit">
                  {copy.form.submit}
                </button>
                <Link to={makePath("/login")} className="btn btn--ghost">
                  {copy.form.loginCta}
                </Link>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}

