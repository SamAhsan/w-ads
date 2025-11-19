// src/pages/Solutions.jsx
export default function Solutions() {
  return (
    <main className="solutions">
      {/* HERO (split) */}
      <section className="hero-split hero-plain reveal" data-ani="left">
        <div className="container hero-split__grid">
          <div className="hero-split__text">
            <h1>Solutions that grow with you</h1>
            <p className="lead">
              From e-commerce promos to appointment reminders, w-ads helps teams
              launch Meta-compliant WhatsApp campaigns, manage replies, and learn from clear analytics.
            </p>
            <div className="hero__ctas">
              <a className="btn btn--primary" href="/contact">Talk to us</a>
              <a className="btn btn--ghost" href="#solutions">Explore solutions</a>
            </div>
          </div>

          <div className="hero-split__media">
            {/* Put your transparent PNG here */}
            <img src="/solutions.png" alt="w-ads solutions illustration" className="hero-split__img" loading="lazy" />
          </div>
        </div>
      </section>

      {/* SOLUTION CARDS */}
      <section id="solutions" className="section reveal" data-ani="up">
        <div className="container">
          <h2 className="section__title">Where w-ads fits best</h2>
          <div className="sol__grid" data-stagger>
            <SolCard title="E-commerce" points={[
              "Launch promos & restock alerts",
              "Abandoned cart nudges",
              "Delivery & feedback messages"
            ]} />

            <SolCard title="Education" points={[
              "Enrollment & payment reminders",
              "Class notifications",
              "Feedback & surveys"
            ]} />

            <SolCard title="Healthcare" points={[
              "Appointment booking & reminders",
              "Prep instructions (PDF/media)",
              "Follow-ups & NPS"
            ]} />

            <SolCard title="Real Estate" points={[
              "New listings & viewing slots",
              "Lead nurturing sequences",
              "Document sharing"
            ]} />

            <SolCard title="Services" points={[
              "Quotes & job updates",
              "Two-way support inbox",
              "Reviews & referrals"
            ]} />

            <SolCard title="Hospitality" points={[
              "Booking confirmations",
              "Check-in info & upsells",
              "Post-stay feedback"
            ]} />
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS STRIP */}
      <section className="section sol__high reveal" data-ani="up">
        <div className="container sol__row" data-stagger>
          <Highlight title="Official Meta API" desc="Templates, media & tiers built-in." />
          <Highlight title="Bulk Campaigns" desc="CSV import, segments, safe throttling." />
          <Highlight title="2-Way Inbox" desc="Reply, label, route â€” across tenants." />
          <Highlight title="Analytics" desc="Sends, delivered, read, replies." />
        </div>
      </section>

      {/* MINI PROCESS */}
      <section className="section reveal" data-ani="right">
        <div className="container">
          <h2 className="section__title">How it works</h2>
          <ol className="sol__steps" data-stagger>
            <li><span className="badge1">1</span> Create your w-ads account</li>
            <li><span className="badge1">2</span> Connect WhatsApp (Meta API)</li>
            <li><span className="badge1">3</span> Upload contacts & choose template</li>
            <li><span className="badge1">4</span> Send & monitor â€” then engage replies</li>
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="section section--wa wa-invert reveal" data-ani="scale">
        <div className="container cta__wrap">
          <h2>Ready to plan your campaign?</h2>
          <p>Weâ€™ll tailor pricing in a quick call based on volumes and features.</p>
          <a className="btn btn--inverse" href="/contact">Book a call</a>
        </div>
      </section>
    </main>
  );
}

/* ---- tiny presentational components ---- */
function SolCard({ title, points }) {
  return (
    <article className="sol__card">
      <h3>{title}</h3>
      <ul className="checklist">
        {points.map(p => <li key={p}>{p}</li>)}
      </ul>
    </article>
  );
}
function Highlight({ title, desc }) {
  return (
    <div className="sol__pill">
      <div className="sol__pill-title">{title}</div>
      <div className="sol__pill-desc">{desc}</div>
    </div>
  );
}

