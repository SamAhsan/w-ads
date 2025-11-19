import { Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import GettingStarted from "./pages/GettingStarted.jsx";
import Contact from "./pages/Contact.jsx";
import Signup from "./pages/Signup.jsx";

import ProtectedRoute from "./components/ProtectedRoute.jsx";
import DashboardLayout from "./layouts/DashboardLayout.jsx";
import Overview from "./pages/Dashboard/Overview.jsx";
import Campaigns from "./pages/Dashboard/Campaigns.jsx";
import Templates from "./pages/Dashboard/Templates.jsx";
import Contacts from "./pages/Dashboard/Contacts.jsx";
import Inbox from "./pages/Dashboard/Inbox.jsx";
import Analytics from "./pages/Dashboard/Analytics.jsx";
import Settings from "./pages/Dashboard/Settings.jsx";
import CreateAccount from "./pages/CreateAccount.jsx";

import { LocaleProvider, useLocale } from "./i18n/LocaleContext.jsx";
import { initReveal } from "./lib/reveal";

function ExternalRedirect({ to }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);
  return null;
}

function LocaleLayout({ locale }) {
  const location = useLocation();

  useEffect(() => {
    initReveal();
  }, [location.pathname]);

  return (
    <LocaleProvider locale={locale}>
      <Navbar />
      <Outlet />
      <a
        className="whapp"
        href="https://wa.me/+90532393864"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp chat"
      >
        <img src="/whatsapp.svg" alt="" width="22" height="22" />
      </a>
      <Footer />
    </LocaleProvider>
  );
}

function LocaleRedirect({ to }) {
  const { makePath } = useLocale();
  return <Navigate to={makePath(to)} replace />;
}

function buildRoutes() {
  return (
    <>
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="create-account" element={<CreateAccount />} />
      <Route path="getting-started" element={<GettingStarted />} />
      <Route path="solutions" element={<LocaleRedirect to="/getting-started" />} />
      <Route
        path="login"
        element={<ExternalRedirect to="https://portal.w-ads.com.tr/login" />}
      />
      <Route path="signup" element={<Signup />} />
      <Route
        path="dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Overview />} />
        <Route path="campaigns" element={<Campaigns />} />
        <Route path="templates" element={<Templates />} />
        <Route path="contacts" element={<Contacts />} />
        <Route path="inbox" element={<Inbox />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Home />} />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/tr/*" element={<LocaleLayout locale="tr" />}>
        {buildRoutes()}
      </Route>
      <Route path="/*" element={<LocaleLayout locale="en" />}>
        {buildRoutes()}
      </Route>
    </Routes>
  );
}
