export default function Contacts() {
  return (
    <>
      <div className="dash__head">
        <h2 className="dash__title">Contacts</h2>
        <div className="head__actions">
          <button className="btn btn--ghost">Import CSV</button>
          <input className="input" placeholder="Search by name or phoneâ€¦" />
        </div>
      </div>

      <div className="card table">
        <div className="table__scroll">
          <table>
            <thead>
              <tr><th>Name</th><th>Phone</th><th>Labels</th><th>Last message</th></tr>
            </thead>
            <tbody>
              {[
                ["AyÅŸe", "+90 532 393 8064", ["interested"], "2025-09-03"],
                ["Mehmet", "+90 555 369 74424", ["not_interested"], "2025-09-02"],
                ["Zeynep", "+90 545 524 4699", ["follow_up"], "2025-09-01"],
              ].map((r,i)=>(
                <tr key={i}>
                  <td>{r[0]}</td><td>{r[1]}</td>
                  <td>{r[2].map(t=> <span key={t} className="tag">{t}</span>)}</td>
                  <td>{r[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

