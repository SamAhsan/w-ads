export default function Templates() {
  return (
    <>
      <div className="dash__head">
        <h2 className="dash__title">Templates</h2>
        <div className="head__actions">
          <select className="input"><option>All languages</option><option>tr</option><option>en</option></select>
          <select className="input"><option>All categories</option><option>MARKETING</option><option>UTILITY</option></select>
          <button className="btn btn--ghost">Create Template</button>
        </div>
      </div>

      <div className="card table">
        <div className="table__scroll">
          <table>
            <thead>
              <tr><th>Name</th><th>Language</th><th>Category</th><th>Header</th><th>Status</th></tr>
            </thead>
            <tbody>
              {[
                ["campaign","tr","MARKETING","VIDEO","APPROVED"],
                ["otp_code","en","UTILITY","TEXT","APPROVED"],
                ["promo_oct","tr","MARKETING","IMAGE","REJECTED"],
              ].map((r,i)=>(
                <tr key={i}>
                  <td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td>
                  <td><span className={`pill ${r[4]==="APPROVED"?"pill--ok":r[4]==="REJECTED"?"pill--warn":"pill--muted"}`}>{r[4]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

