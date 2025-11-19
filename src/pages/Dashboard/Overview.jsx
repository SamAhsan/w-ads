export default function Overview() {
  return (
    <>
      <h2 className="dash__title">Overview</h2>

      <div className="dash__kpis">
        <KPI label="Sent (24h)" value="24,310" sub="+8.4%" />
        <KPI label="Delivered" value="22,907" sub="94.2%" />
        <KPI label="Read" value="18,121" sub="79.1%" />
        <KPI label="Replied" value="2,034" sub="8.9%" />
      </div>

      <div className="dash__grid">
        <div className="card">
          <h3 className="card__title">Delivery trend</h3>
          <MiniBars />
        </div>
        <div className="card">
          <h3 className="card__title">Recent campaigns</h3>
          <ul className="list">
            {["Back-to-School Promo", "August Newsletter", "Feedback NPS"].map((n,i)=>(
              <li key={i}>
                <span className="dot" /> {n}
                <span className="pill pill--ok">Running</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

function KPI({ label, value, sub }) {
  return (
    <div className="kpi">
      <div className="kpi__value">{value}</div>
      <div className="kpi__label">{label}</div>
      <div className="kpi__sub">{sub}</div>
    </div>
  );
}

function MiniBars() {
  const bars = [35, 60, 48, 80, 66, 72, 54, 90, 76, 84, 70, 92];
  return (
    <div className="minibars">
      {bars.map((h,i)=>(
        <div key={i} className="bar" style={{height:`${h}%`}} />
      ))}
    </div>
  );
}

