"use client";

import { useRouter, useSearchParams } from " next/navigation";
import { useEffect, useMemo, useState } from "react";

/* ---------- Small UI bits ---------- */

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-white px-4 py-2 text-xs text-slate-700 ring-1 ring-slate-200 shadow-[0_1px_0_rgba(0,0,0,.03)]">
      {children}
    </span>
  );
}

/** Left artwork (pure SVG/gradients — no external assets) */
function HeroArtwork() {
  return (
    <div className="relative mx-auto h-[22rem] w-full max-w-[560px]">
      {/* soft radial background */}
      <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(900px_480px_at_-10%_-10%,#def7ec_0%,#eafcf4_35%,#f6fffb_100%)]" />

      {/* abstract blob */}
      <svg className="absolute -left-16 top-6 h-[20rem] w-[30rem] opacity-90" viewBox="0 0 800 600" aria-hidden>
        <defs>
          <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#c9f3e3" />
            <stop offset="100%" stopColor="#b9ead7" />
          </linearGradient>
        </defs>
        <path
          d="M130,260 C130,150 240,90 355,115 C470,140 585,115 635,210 C685,305 650,410 560,470 C470,530 345,565 260,520 C175,475 130,370 130,260 Z"
          fill="url(#g1)"
        />
      </svg>

      {/* phone */}
      <div className="absolute left-1/2 top-1/2 -translate-x-8 -translate-y-1/2">
        <svg width="330" height="460" viewBox="0 0 370 520" aria-hidden>
          <defs>
            <linearGradient id="phonebg" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#dcfbef" />
              <stop offset="100%" stopColor="#c9f3e3" />
            </linearGradient>
          </defs>
          <rect x="70" y="40" rx="28" ry="28" width="230" height="440" fill="#0ea36a" opacity=".15" />
          <rect x="75" y="45" rx="24" ry="24" width="220" height="430" fill="url(#phonebg)" />
          <rect x="135" y="50" width="100" height="10" rx="5" fill="#0ea36a" opacity=".28" />
          <rect x="100" y="110" rx="8" ry="8" width="140" height="28" fill="#0ea36a" opacity=".25" />
          <rect x="120" y="155" rx="8" ry="8" width="110" height="26" fill="#0ea36a" opacity=".25" />
          <rect x="150" y="200" rx="8" ry="8" width="140" height="28" fill="#0ea36a" opacity=".25" />
          <rect x="95"  y="245" rx="8" ry="8" width="160" height="30" fill="#0ea36a" opacity=".25" />
          <rect x="140" y="295" rx="8" ry="8" width="130" height="28" fill="#0ea36a" opacity=".25" />
          <rect x="95"  y="430" rx="14" ry="14" width="160" height="28" fill="#0ea36a" opacity=".18" />
        </svg>
      </div>
    </div>
  );
}

/* ---------- Page ---------- */

export default function Login() {
  const router = useRouter();
  const sp = useSearchParams();

  // --- Smart login (kept intact) ---
  const tenantFromQuery = sp.get("tenant") || "";
  const emailFromQuery  = sp.get("email")  || "";

  const [tenant, setTenant] = useState(tenantFromQuery);
  const [email, setEmail]   = useState(emailFromQuery);
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // infer tenant from subdomain in prod
  useEffect(() => {
    if (!tenant) {
      const m = window.location.host.match(/^([a-z0-9-]+)\.portal\.w-ads\.com\.tr$/i);
      if (m) setTenant(m[1]);
    }
  }, [tenant]);

  const isLocal = useMemo(() => {
    const h = typeof window !== "undefined" ? window.location.host : "";
    return h.startsWith("localhost") || h.startsWith("127.0.0.1");
  }, []);

  function normalizeTenant(v: string) { return (v || "").trim().toLowerCase(); }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);

    const t  = normalizeTenant(tenant);
    const em = email.trim();
    const pw = password;

    if (!t || !em || !pw) { setErr("Please fill all fields."); return; }

    setLoading(true);
    try {
      const r = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tenant: t, email: em, password: pw }),
      });
      if (!r.ok) { setErr("Invalid credentials"); return; }

      try {
        localStorage.setItem("activeTenant", t);
        localStorage.setItem("tenant", t);
        localStorage.setItem("tenant_id", t);
      } catch {}

      if (isLocal) {
        router.replace("/dashboard");
      } else {
        const host = window.location.host; // e.g. tez.portal.w-ads.com.tr
        const m = host.match(/^([a-z0-9-]+)\.portal\.w-ads\.com\.tr$/i);
        const currentTenant = m ? m[1] : null;
        currentTenant && currentTenant === t
          ? router.replace("/dashboard")
          : window.location.replace(`https://${t}.portal.w-ads.com.tr/dashboard`);
      }
    } catch {
      setErr("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }
  // --- end smart login ---

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/60 via-white to-white">
      {/* top meta bar */}
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <img
  src="/images/wlogo.png"   // <-- replace with your PNG file path
  alt="Logo"
  className="h-9 w-9 rounded-xl object-cover"
/>
          <span className="mx-2 text-gray-300">•</span>
          <span className="text-xs text-emerald-700 font-medium">Client Portal</span>
        </div>

      {/* headline + chips */}
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs text-emerald-700">
          WhatsApp Campaigns & CRM
        </div>
        <h1 className="mt-4 text-5xl md:text-6xl font-extrabold leading-tight tracking-tight text-slate-900">
          WhatsApp Bulk Messaging, <span className="text-emerald-600">Done Right.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          Login to your client dashboard to manage contacts, monitor delivery, and send high-throughput campaigns with approved 
          templates and media.
          
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Pill>GDPR &amp; KVKK Compliant</Pill>
          <Pill>Meta API Official</Pill>
          <Pill>Media: Image / Video / PDF</Pill>
        </div>
      </div>

      {/* === HERO PANEL WITH TWO COLUMNS (artwork left, login card right) === */}
      <section className="mx-auto mt-6 w-full max-w-[1200px] px-6">
        <div className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50/40 via-white to-emerald-50/30 p-6">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
             {/* LEFT: PNG artwork */}
      <img
        src="/images/login.jpg"
        alt="Hero Artwork"
        className="w-full max-w-md mx-auto"
      />

            {/* RIGHT: real login card (centered vertically in panel) */}
            <div>
              <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(16,185,129,.08)]">
                <h2 className="text-xl font-semibold">Login</h2>

                <form onSubmit={onSubmit} className="mt-4 space-y-3">
                  <input
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-emerald-300 focus:ring"
                    placeholder="Company ID (e.g., tez)"
                    value={tenant}
                    onChange={(e) => { setErr(null); setTenant(e.target.value); }}
                    autoCapitalize="none"
                  />
                  <input
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-emerald-300 focus:ring"
                    placeholder="Email"
                    type="email"
                    value={email}
                    onChange={(e) => { setErr(null); setEmail(e.target.value); }}
                    autoCapitalize="none"
                  />
                  <input
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-emerald-300 focus:ring"
                    placeholder="Password"
                    type="password"
                    value={password}
                    onChange={(e) => { setErr(null); setPassword(e.target.value); }}
                  />

                  {err && (
                    <div className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
                      {err}
                    </div>
                  )}

                  <button
                    disabled={loading}
                    className="w-full rounded-lg bg-emerald-600 px-4 py-2.5 font-medium text-white hover:bg-emerald-700 focus:outline-none focus:ring focus:ring-emerald-300 disabled:opacity-60"
                  >
                    {loading ? "Signing in…" : "Login"}
                  </button>
                </form>

                <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                  <span><a className="text-emerald-700 hover:underline" href="https://w-ads.com.tr/create-account">
                  Need an account?</a></span>
                  <a className="text-emerald-700 hover:underline" href="https://w-ads.com.tr/contact">
                    Contact us
                  </a>
                </div>
              </div>

              <div className="mt-3 text-center text-xs text-slate-500">
                © {new Date().getFullYear()} w-ads — WhatsApp Campaigns & BSP Platform
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* bottom padding */}
      <div className="pb-16" />
    </div>
  );
}





