import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import { useLocale } from "../i18n/LocaleContext.jsx";

export default function ProtectedRoute({ children }) {
  const { isAuthed } = useAuth();
  const location = useLocation();
  const { makePath } = useLocale();

  if (!isAuthed) {
    return (
      <Navigate
        to={makePath("/login")}
        replace
        state={{ from: location }}
      />
    );
  }

  return children;
}
