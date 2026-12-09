import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/lib/applicationLandings";

// Header liviano y propio de las landings de /aplicaciones y
// /en/applications — a propósito NO es el Header.tsx del sitio: ese trae
// CartProvider + link de "Carrito", que no aplica aquí (estas páginas no
// son de navegación de compra, son de contenido/SEO). Solo logo + link de
// vuelta a la guía + CTA a la tienda real.
const COPY: Record<Locale, { guide: string; shop: string }> = {
  es: { guide: "Guía de personalización", shop: "Ir a la tienda" },
  en: { guide: "Customization guide", shop: "Go to the shop" },
};

export default function AppHeader({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const homeHref = locale === "es" ? "/aplicaciones" : "/en/applications";

  return (
    <header className="border-b-2 border-brand-black bg-brand-cream">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <Link href={homeHref} className="flex min-w-0 items-center gap-2">
          <Image
            src="/brand/icon.png"
            alt=""
            width={40}
            height={28}
            className="h-7 w-auto shrink-0"
          />
          <span className="truncate font-heading text-sm font-bold uppercase tracking-wide">
            Vibra Sagrada — {t.guide}
          </span>
        </Link>
        <Link href="/" className="btn-pop btn-pop-outline shrink-0 px-4 py-1.5 text-xs">
          {t.shop}
        </Link>
      </div>
    </header>
  );
}
