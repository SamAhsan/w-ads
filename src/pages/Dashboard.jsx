import { useAuth } from "../auth/AuthContext.jsx";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user, logout } = useAuth();
  return (
    <main>
      <section className="subhero" style={{textAlign:"center"}}>
        <div className="container subhero__wrap">
          <h1>Welcome back, <span className="accent">{user?.email}</span></h1>
          <p
  className="lead"
  style={{ maxWidth: "60ch", margin: "0 auto", textAlign: "center" }}
>
    Your BSP dashboard will live here. Weâ€™ll integrate templates, media, inbox & analytics next.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card" style={{padding:"1rem"}}>
            <h3 className="card__title">Quick links</h3>
            <p className="card__desc">This is a demo-only screen for routing/auth testing.</p>
            <div style={{display:"flex", gap:".6rem", flexWrap:"wrap"}}>
              <Link to="/pricing" className="btn btn--ghost">Pricing</Link>
              <Link to="/contact" className="btn btn--ghost">Contact</Link>
              <button onClick={logout} className="btn btn--primary">Logout</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

