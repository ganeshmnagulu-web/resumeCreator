import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Scroll to top on route change.
 */
export default function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}
