import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import { useState } from "react";

/* Minimal inline icons so we avoid extra deps */
function Icon({ d, size=18 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d={d} fill="currentColor" />
    </svg>
  );
}
const ICONS = {
  overview: "M3 12h8V3H3v9zm10 9h8v-9h-8v9zM3 21h8v-7H3v7zm10-18v7h8V3h-8z",
  campaigns: "M4 4h16v4H4V4zm0 6h16v10H4V10zm3 2v6h10v-6H7z",
  templates: "M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm8 1v5h5",
  contacts: "M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm-9 9a9 9 0 0 1 18 0",
  inbox: "M3 6h18v10H14l-2 2-2-2H3z",
  analytics: "M4 18h3V8H4v10zm6 0h3V4h-3v14zm6 0h3v-7h-3v7z",
  settings: "M19.4 12.9a7 7 0 0 0 .1-.9 7 7 0 0 0-.1-.9l2.1-1.6-2-3.4-2.5 1a7.3 7.3 0 0 0-1.6-.9l-.4-2.7h-4l-.4 2.7a7.3 7.3 0 0 0-1.6.9l-2.5-1-2 3.4 2.1 1.6a7 7 0 0 0 0 1.8L2 14.5l2 3.4 2.5-1a7.3 7.3 0 0 0 1.6.9l.4 2.7h4l.4-2.7a7.3 7.3 0 0 0 1.6-.9l2.5 1 2-3.4zM12 15a3 3 0 1 1 3-3 3 3 0 0 1-3 3z",
  search: "M15.5 14h-.8l-.3-.3A6.5 6.5 0 1 0 14 15.5l.3.3v.8L20 21l1-1-5.5-6zM6.5 11a4.5 4.5 0 1 1 4.5 4.5A4.5 4.5 0 0 1 6.5 11z",
  plus: "M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z",
  send: "M2 21l20-9L2 3v7l14 2-14 2v7z"
};

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const items = [
    { to: "/dashboard", label: "Overview", icon: ICONS.overview, end: true },
    { to: "/dashboard/campaigns", label: "Campaigns", icon: ICONS.campaigns },
    { to: "/dashboard/templates", label: "Templates", icon: ICONS.templates },
    { to: "/dashboard/contacts", label: "Contacts", icon: ICONS.contacts },
    { to: "/dashboard/inbox", label: "Inbox", icon: ICONS.inbox },
    { to: "/dashboard/analytics", label: "Analytics", icon: ICONS.analytics },
    { to: "/dashboard/settings", label: "Settings", icon: ICONS.settings },
  ];

  return (
    <div className={`dash ${collapsed ? "is-collapsed" : ""}`}>
      {/* Sidebar */}
      <aside className="dash__side">
        <div className="dash__brand" onClick={() => setCollapsed(!collapsed)}>
          <span className="logo">ðŸ“£</span>
          <span className="text">w-ads</span>
        </div>

        <nav className="dash__nav">
          {items.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              end={i.end}
              className={({ isActive }) => "dash__link" + (isActive ? " is-active" : "")}
              title={collapsed ? i.label : undefined}
            >
              <Icon d={i.icon} />
              <span className="dash__label">{i.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="dash__foot">
          <div className="dash__user">
            <div className="avatar">{user?.email?.[0]?.toUpperCase() || "U"}</div>
            <div className="meta">
              <div className="email">{user?.email || "user@company.com"}</div>
              <button className="link" onClick={logout}>Logout</button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="dash__main">
        <header className="dash__top">
          <div className="search">
            <Icon d={ICONS.search} />
            <input placeholder="Search campaigns, contacts, templatesâ€¦" />
          </div>
          <div className="actions">
            <button className="btn btn--ghost">
              <Icon d={ICONS.send} /> Quick Send
            </button>
            <button className="btn btn--primary">
              <Icon d={ICONS.plus} /> New Campaign
            </button>
          </div>
        </header>

        <div className="dash__content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

