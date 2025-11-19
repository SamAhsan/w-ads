import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const from = loc.state?.from?.pathname || "/dashboard";

  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");

  function onChange(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  function onSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      login(form.email.trim(), form.password);
      nav(from, { replace: true });
    } catch (e) {
      setErr(e.message || "Login failed");
    }
  }

  return (
    <main>
      <section className="subhero section--wa-soft" style={{textAlign:"center"}}>
        <div className="container subhero__wrap">
          <h1>Login to <span className="accent">w-ads</span></h1>
          <p className="lead" style={{maxWidth:"60ch", margin:"0 auto"}}>Access your BSP dashboard.</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{maxWidth:560}}>
          <div className="card auth__card">
            {err && <div className="alert alert--error">âš  {err}</div>}
            <form onSubmit={onSubmit} className="auth__form">
              <div className="field float">
                <input name="ID" type="text" placeholder=" " value={form.id} onChange={onChange} />
                <label>Company ID (e.g., tezdijital)</label>
              </div>
              <div className="field float">
                <input name="email" type="email" placeholder=" " value={form.email} onChange={onChange} />
                <label>Email</label>
              </div>
              <div className="field float">
                <input name="password" type="password" placeholder=" " value={form.password} onChange={onChange} />
                <label>Password</label>
              </div>
              <div className="form__actions">
                <button className="btn btn--primary" type="submit">Login</button>
               <Link to="/contact" className="btn btn--ghost">Contact us to Create account </Link>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

