// src/pages/Pricing.jsx
import { useState } from "react";
import WaveDivider from "../components/WaveDivider.jsx";

const FEATURES = [
  { key: "meta", label: "Official Meta API Workflows" },
  { key: "templates", label: "Template Messages (Text, Image, Video, PDF)" },
  { key: "inbox", label: "2-Way Inbox (Labels, Filters)" },
  { key: "analytics", label: "Campaign Analytics" },
  { key: "throttle", label: "Safe Throttling & Retries" },
  { key: "multi", label: "Multi-Tenant Ready" },
  { key: "support", label: "Email Support" },
];

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    monthly: 49,
    yearly: 39, // billed monthly equivalent
    tagline: "Kickstart small campaigns",
    highlight: false,
    features: {
      meta: true,
      templates: true,
      inbox: true,
      analytics: true,
      throttle: true,
      multi: false,
      support: "Standard",
    },
    limits: "Up to 10k messages / mo",
  },
  {
    id: "growth",
    name: "Growth",
    monthly: 149,
    yearly: 119,
    tagline: "Scale with confidence",
    highlight: true,
    features: {
      meta: true,
      templates: true,
      inbox: true,
      analytics: true,
      throttle: true,
      multi: true,
      support: "Priority",
    },
    limits: "Up to 100k messages / mo",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthly: 0,
    yearly: 0,
    tagline: "Custom throughput & SLAs",
    highlight: false,
    features: {
      meta: true,
      templates: true,
      inbox: true,
      analytics: true,
      throttle: true,
      multi: true,
      support: "Dedicated",
    },
    limits: "1M+ messages / mo",
    contact: true,
  },
];

export default function Pricing() {
  const [billing, setBilling] = useState("monthly"); // or "yearly"

  return (
    <main className="pricing">
      {/* Header */}
      <section className="subhero subhero--pricing section--wa-soft">
        <div className="container subhero__wrap">
          <h1>Simple, transparent <span className="accent">pricing</span></h1>
          <p className="lead">Choose a plan now; weâ€™ll add signup/login in the next step.</p>

          <div className="billing">
            <button
              className={`billbtn ${billing === "monthly" ? "is-active" : ""}`}
              onClick={() => setBilling("monthly")}
              aria-pressed={billing === "monthly"}
            >
              Monthly
            </button>
            <button
              className={`billbtn ${billing === "yearly" ? "is-active" : ""}`}
              onClick={() => setBilling("yearly")}
              aria-pressed={billing === "yearly"}
              title="~20% off"
            >
              Yearly <span className="pill">Save 20%</span>
            </button>
          </div>
        </div>
      </section>
      <WaveDivider position="bottom" variant="soft" />

      {/* Cards */}
      <section className="section">
        <div className="container plan__grid">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} billing={billing} />
          ))}
        </div>
      </section>

      {/* Feature matrix */}
      <section className="section section--alt">
        <div className="container">
          <h2 className="section__title">Compare features</h2>
          <div className="matrix">
            <div className="matrix__head" />
            {PLANS.map((p) => (
              <div key={p.id} className="matrix__head">{p.name}</div>
            ))}
            {FEATURES.map((f) => (
              <Row key={f.key} label={f.label} plans={PLANS} featureKey={f.key} />
            ))}
            <div className="matrix__label">Monthly message limit</div>
            {PLANS.map((p) => (
              <div key={p.id} className="matrix__cell">{p.limits}</div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container faq">
          <h2 className="section__title">Pricing FAQs</h2>
          <details>
            <summary>What costs are not included?</summary>
            <p>
              Metaâ€™s per-message fees and any phone number hosting charges are separate.
              Your BSP account connects here later; this page is just the website UI.
            </p>
          </details>
          <details>
            <summary>Can I change plans later?</summary>
            <p>Yes, you can upgrade/downgrade at any time. Proration applies.</p>
          </details>
          <details>
            <summary>Is there a free trial?</summary>
            <p>Weâ€™ll enable a limited sandbox when we add authentication in the next step.</p>
          </details>
        </div>
      </section>

      {/* CTA */}
      <section className="section section--wa wa-invert">
        <div className="container cta__wrap">
          <h2>Ready to get started?</h2>
          <p>Next step: add Signup/Login and protect the BSP dashboard.</p>
           <a className="btn btn--inverse disabled" title="Coming soon">Create account</a>
        </div>
      </section>
    </main>
  );
}

function PlanCard({ plan, billing }) {
  const price =
    plan.contact
      ? "Contact us"
      : billing === "monthly"
      ? `$${plan.monthly}/mo`
      : `$${plan.yearly}/mo`;

  return (
    <div className={`plancard ${plan.highlight ? "plancard--pro" : ""}`}>
      {plan.highlight && <span className="flag">Most Popular</span>}
      <h3 className="plancard__name">{plan.name}</h3>
      <p className="plancard__tag">{plan.tagline}</p>
      <div className="plancard__price">{price}</div>
      <ul className="plancard__list">
        {Object.entries(plan.features).map(([k, v]) => (
          <li key={k} className={!!v ? "ok" : "no"}>
            {typeof v === "string" ? v : v ? "Included" : "â€”"}
          </li>
        ))}
      </ul>
      <button className={`btn ${plan.highlight ? "btn--primary" : "btn--ghost"} disabled`}>
        {plan.contact ? "Talk to sales" : "Choose plan"}
      </button>
    </div>
  );
}

function Row({ label, plans, featureKey }) {
  return (
    <>
      <div className="matrix__label">{label}</div>
      {plans.map((p) => {
        const v = p.features[featureKey];
        return (
          <div key={p.id} className="matrix__cell">
            {typeof v === "string" ? v : v ? "âœ”" : "â€”"}
          </div>
        );
      })}
    </>
  );
}

