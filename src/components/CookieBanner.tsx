"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getStoredConsent, setStoredConsent } from "@/lib/cookieConsent";

const COPY = {
  es: {
    text: "Usamos cookies de analítica (Google Analytics) para entender cómo se usa el sitio. No las activamos hasta que aceptes.",
    accept: "Aceptar",
    reject: "Rechazar",
    link: "Aviso de privacidad",
    href: "/aviso-de-privacidad",
  },
  en: {
    text: "We use analytics cookies (Google Analytics) to understand how the site is used. We don't turn them on until you accept.",
    accept: "Accept",
    reject: "Reject",
    link: "Privacy notice",
    href: "/en/privacy-notice",
  },
} as const;

// Banner de consentimiento (LFPDPPP): se muestra hasta que la persona
// decide, y su decisión apaga/prende Google Analytics de verdad vía
// ConsentGate (ver ese componente) — no es solo un aviso visual. Vive
// montado en cada layout raíz que trae Google Analytics (ver cada uno).
export default function CookieBanner({ locale = "es" }: { locale?: "es" | "en" }) {
  const [visible, setVisible] = useState(false);
  const t = COPY[locale];

  useEffect(() => {
    setVisible(getStoredConsent() === null);
  }, []);

  if (!visible) return null;

  function decide(value: "accepted" | "rejected") {
    setStoredConsent(value);
    setVisible(false);
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-brand-black bg-brand-cream px-4 py-4 font-body text-sm">
      <div className="mx-auto flex max-w-4xl flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-brand-black">
          {t.text}{" "}
          <Link href={t.href} className="underline decoration-2 underline-offset-4">
            {t.link}
          </Link>
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => decide("rejected")}
            className="btn-pop btn-pop-outline px-4 py-2 text-xs"
          >
            {t.reject}
          </button>
          <button
            type="button"
            onClick={() => decide("accepted")}
            className="btn-pop btn-pop-primary px-4 py-2 text-xs"
          >
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
