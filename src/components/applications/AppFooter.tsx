import Link from "next/link";
import { WHATSAPP_LINK, INSTAGRAM_URL } from "@/lib/constants";
import type { Locale } from "@/lib/applicationLandings";

const COPY: Record<
  Locale,
  {
    cta: string;
    shop: string;
    bp: string;
    switchLabel: string;
    privacy: string;
    privacyHref: string;
  }
> = {
  es: {
    cta: "Escríbenos por WhatsApp",
    shop: "Tienda Vibra Sagrada",
    bp: "Barks & Paws",
    switchLabel: "In English",
    privacy: "Aviso de privacidad",
    privacyHref: "/aviso-de-privacidad",
  },
  en: {
    cta: "Message us on WhatsApp",
    shop: "Vibra Sagrada shop",
    bp: "Barks & Paws",
    switchLabel: "En español",
    privacy: "Privacy notice",
    privacyHref: "/en/privacy-notice",
  },
};

// Footer liviano para /aplicaciones y /en/applications: sin el carrusel de
// Instagram del Footer.tsx del sitio (no aporta nada a una página de
// contenido SEO) pero sí con el link de idioma — "alternateHref" es la URL
// exacta de la contraparte (hub↔hub o combo↔combo), para que el switch
// nunca mande a alguien de una técnica específica al hub genérico del otro
// idioma.
export default function AppFooter({
  locale,
  alternateHref,
}: {
  locale: Locale;
  alternateHref: string;
}) {
  const t = COPY[locale];

  return (
    <footer className="mt-auto border-t-2 border-brand-black bg-brand-black text-brand-cream">
      <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-wrap items-center gap-4 font-body text-sm">
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-pop btn-pop-primary px-4 py-2 text-xs">
            {t.cta}
          </a>
          <Link href="/tienda" className="hover:text-brand-yellow">
            {t.shop}
          </Link>
          <Link href="/barks-and-paws" className="hover:text-brand-yellow">
            {t.bp}
          </Link>
          <Link href={t.privacyHref} className="hover:text-brand-yellow">
            {t.privacy}
          </Link>
        </div>
        <div className="flex items-center gap-4 font-body text-xs text-brand-cream/70">
          <Link href={alternateHref} className="underline decoration-2 underline-offset-4 hover:text-brand-yellow">
            {t.switchLabel}
          </Link>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-brand-yellow">
            Instagram
          </a>
        </div>
      </div>
      <p className="mx-auto max-w-4xl px-4 pb-6 font-body text-xs text-brand-cream/40 sm:px-6">
        © {new Date().getFullYear()} Vibra Sagrada
      </p>
    </footer>
  );
}
