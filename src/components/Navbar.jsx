import GTranslateFlagToggle from "./GTranslateFlagToggle.jsx";
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../auth/AuthContext.jsx";
import { useLocale } from "../i18n/LocaleContext.jsx";

const NAV_ITEMS = [
  { path: "/", key: "home", en: "Home", tr: "Anasayfa" },
  { path: "/getting-started", key: "getting-started", en: "Getting Started", tr: "Başlarken" },
  { path: "/about", key: "about", en: "About", tr: "Hakkımızda" },
  {
    path: "/contact",
    key: "contact",
    en: "Contact",
    tr: "İletişim",
    children: [
      {
        href: "/wads.pdf",
        key: "presentation",
        en: "Project Presentation",
        tr: "Proje Sunumu",
      },
    ],
  },
];

const MOBILE_LOCALE_LABEL = { en: "Languages", tr: "Diller" };
const MOBILE_CTA_TEXT = { en: "Create Account", tr: "Hesap Oluştur" };

const CTA_COPY = {
  login: { en: "Login", tr: "Giriş Yap" },
  contact: {
    en: "Contact us for New Account",
    tr: "Yeni Hesap İçin İletişim",
  },
  dashboard: { en: "Dashboard", tr: "Panel" },
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { isAuthed } = useAuth();
  const { locale, makePath } = useLocale();

  function closeMenu() {
    setOpen(false);
  }

  function labelText(item) {
    return locale === "tr" ? item.tr : item.en;
  }

  return (
    <header className={`nav ${open ? "is-open" : ""}`}>
      <div className="container nav__wrap">
        <Link
          to={makePath("/")}
          className="nav__brand"
          aria-label="w-ads home"
          onClick={closeMenu}
        >
          <img src="/wlogo.png" alt="" className="brand__logo" />
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const title = labelText(item);
            const isHome = item.path === "/";

            if (item.children && item.children.length) {
              return (
                <div key={item.key} className="nav__item has-submenu">
                  <NavLink
                    to={makePath(item.path)}
                    end={isHome}
                    className={({ isActive }) =>
                      "nav__link" + (isActive ? " is-active" : "")
                    }
                    onClick={closeMenu}
                    aria-haspopup="true"
                  >
                    <span className="notranslate">{title}</span>
                    <span className="caret" aria-hidden>
                      {"▾"}
                    </span>
                  </NavLink>

                  <div className="nav__submenu" role="menu">
                    {item.children.map((child) => (
                      <a
                        key={child.key}
                        href={child.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nav__sublink"
                        role="menuitem"
                        onClick={closeMenu}
                      >
                        <span className="notranslate">
                          {labelText(child)}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <NavLink
                key={item.key}
                to={makePath(item.path)}
                end={isHome}
                className={({ isActive }) =>
                  "nav__link" + (isActive ? " is-active" : "")
                }
                onClick={closeMenu}
              >
                <span className="notranslate">{title}</span>
              </NavLink>
            );
          })}

          {isAuthed && (
            <NavLink
              to={makePath("/dashboard")}
              className={({ isActive }) =>
                "nav__link" + (isActive ? " is-active" : "")
              }
              onClick={closeMenu}
            >
              <span className="notranslate">
                {labelText(CTA_COPY.dashboard)}
              </span>
            </NavLink>
          )}
          <div className="nav__locale nav__locale--mobile">
            <span className="nav__locale-label">{labelText(MOBILE_LOCALE_LABEL)}</span>
            <GTranslateFlagToggle />
          </div>
        </nav>

        <div className="nav__actions">
          <div className="nav__locale nav__locale--desktop">
            <GTranslateFlagToggle />
          </div>
          {!isAuthed && (
            <>
              <NavLink
                to={makePath("/create-account")}
                className="btn btn--ghost"
                onClick={closeMenu}
              >
                <span className="nav__cta-text nav__cta-text--desktop">
                  {labelText(CTA_COPY.contact)}
                </span>
                <span className="nav__cta-text nav__cta-text--mobile">
                  {locale === "tr" ? MOBILE_CTA_TEXT.tr : MOBILE_CTA_TEXT.en}
                </span>
              </NavLink>

              <NavLink
                to={makePath("/login")}
                className="btn btn--primary"
                onClick={closeMenu}
              >
                {labelText(CTA_COPY.login)}
              </NavLink>
            </>
          )}

          <button
            className="nav__burger"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
