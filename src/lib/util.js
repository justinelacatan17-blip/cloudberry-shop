// src/lib/util.js
import { useCallback, useEffect } from "react";
import { useLocation } from "react-router-dom";

/* Vercel-safe public asset helper */
export const asset = (p = "") => {
  const withSlash = p.startsWith("/") ? p : `/${p}`;
  const encoded = withSlash.replaceAll(" ", "%20");
  return `${process.env.PUBLIC_URL || ""}${encoded}`;
};

export const money = (n) => `$${Number(n).toFixed(2)}`;
export const itemKey = (p, size) => `${p.id}__${size || "50ml"}`;

export function useHashScroller() {
  const location = useLocation();
  const scrollToHash = useCallback(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.replace("#", ""));
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [location.hash]);

  useEffect(() => {
    scrollToHash();
  }, [scrollToHash]);

  return null;
}

export function toast(msg) {
  alert(msg);
}
