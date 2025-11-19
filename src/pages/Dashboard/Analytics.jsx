export default function Analytics() {
  return (
    <>
      <h2 className="dash__title">Analytics</h2>
      <div className="dash__kpis">
        <KPI label="Delivery Rate" value="94.2%" />
        <KPI label="Read Rate" value="79.1%" />
        <KPI label="Reply Rate" value="8.9%" />
        <KPI label="Opt-out" value="0.7%" />
      </div>

      <div className="dash__grid">
        <div className="card">
          <h3 className="card__title">Sends / Delivered / Read (7d)</h3>
          <MiniStacked />
        </div>
        <div className="card">
          <h3 className="card__title">Top campaigns by replies</h3>
          <ul className="list">
            <li><span className="dot" /> Back-to-School Promo <strong>1,120</strong></li>
            <li><span className="dot" /> Feedback NPS <strong>702</strong></li>
            <li><span className="dot" /> August Newsletter <strong>544</strong></li>
          </ul>
        </div>
      </div>
    </>
  );
}

function KPI({ label, value }) {
  return (
    <div className="kpi"><div className="kpi__value">{value}</div><div className="kpi__label">{label}</div></div>
  );
}
function MiniStacked(){
  const data = [[70,20,10],[60,25,15],[80,15,5],[75,18,7],[68,22,10],[82,12,6],[77,17,6]];
  return (
    <div className="ministacked">
      {data.map((d,i)=>(
        <div key={i} className="stbar">
          <span style={{height:`${d[0]}%`}} />
          <span style={{height:`${d[1]}%`}} />
          <span style={{height:`${d[2]}%`}} />
        </div>
      ))}
      <div className="legend">
        <span className="lg lg--a" /> Sends
        <span className="lg lg--b" /> Delivered
        <span className="lg lg--c" /> Read
      </div>
    </div>
  );
}

