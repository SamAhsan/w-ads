import { useEffect } from "react";

export default function ExternalRedirect({ to }) {
  useEffect(() => {
    window.location.replace(to); // hard nav, bypasses React Router
  }, [to]);

  return null;
}

