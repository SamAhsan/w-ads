export default function Settings() {
  return (
    <>
      <h2 className="dash__title">Settings</h2>
      <div className="dash__grid">
        <div className="card">
          <h3 className="card__title">Business profile</h3>
          <div className="form__row">
            <div className="field float"><input placeholder=" " /><label>Business name</label></div>
            <div className="field float"><input placeholder=" " /><label>Website</label></div>
          </div>
          <div className="field float"><input placeholder=" " /><label>Support email</label></div>
          <div className="form__actions"><button className="btn btn--primary" disabled>Save</button></div>
        </div>

        <div className="card">
          <h3 className="card__title">WhatsApp numbers</h3>
          <ul className="list">
            <li><span className="dot" /> +90 546 847 76 14 <span className="pill pill--ok">Connected</span></li>
            <li><span className="dot" /> +90 532 393 80 64 <span className="pill">Pending</span></li>
          </ul>
        </div>

        <div className="card">
          <h3 className="card__title">API access</h3>
          <div className="field float"><input placeholder=" " value="sk_live_â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢" readOnly /><label>Server token</label></div>
          <div className="field float"><input placeholder=" " value="app_â€¢â€¢â€¢â€¢â€¢â€¢" readOnly /><label>App ID</label></div>
          <p className="muted">Backend wiring later â€” this is just UI.</p>
        </div>
      </div>
    </>
  );
}

