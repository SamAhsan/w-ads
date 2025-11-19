export default function Campaigns() {
  return (
    <>
      <div className="dash__head">
        <h2 className="dash__title">Campaigns</h2>
        <div className="head__actions">
          <input className="input" placeholder="Search campaignsâ€¦" />
          <button className="btn btn--primary">New Campaign</button>
        </div>
      </div>

      <div className="card table">
        <div className="table__scroll">
          <table>
            <thead>
              <tr>
                <th>Name</th><th>Category</th><th>Created</th><th>Sent</th><th>Delivered</th><th>Read</th><th>Replies</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Back-to-School Promo","MARKETING","2025-08-29","12,400","11,520","9,480","1,120","Running"],
                ["August Newsletter","MARKETING","2025-08-15","8,100","7,612","6,008","702","Completed"],
                ["Order Updates","UTILITY","2025-08-10","3,540","3,420","3,101","102","Paused"],
              ].map((r,i)=>(
                <tr key={i}>
                  <td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}</td><td>{r[5]}</td><td>{r[6]}</td>
                  <td><span className={`pill ${r[7]==="Running"?"pill--ok":r[7]==="Paused"?"pill--warn":"pill--muted"}`}>{r[7]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

