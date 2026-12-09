"use client";

import { useEffect, useState, type ReactNode } from "react";
import { getStoredConsent, subscribeConsent } from "@/lib/cookieConsent";

// Envuelve cualquier script que dependa de cookies de analítica (hoy solo
// <GoogleAnalytics />) para que NO se monte hasta que la persona acepte en
// CookieBanner — así el banner bloquea de verdad, no es solo decorativo.
// Si rechaza, o si todavía no ha decidido, esto no renderiza nada.
export default function ConsentGate({ children }: { children: ReactNode }) {
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    setAccepted(getStoredConsent() === "accepted");
    return subscribeConsent((value) => setAccepted(value === "accepted"));
  }, []);

  if (!accepted) return null;
  return <>{children}</>;
}
