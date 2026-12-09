import type { ReactNode } from "react";
import AppHeader from "@/components/applications/AppHeader";
import AppFooter from "@/components/applications/AppFooter";
import type { Locale } from "@/lib/applicationLandings";

// Shell compartido por el hub y las páginas de combo de /aplicaciones y
// /en/applications — cada page.tsx decide "alternateHref" (a dónde manda
// el switch de idioma: el otro hub, o el combo exacto en el otro idioma)
// porque solo el page.tsx sabe en qué página está parado.
export default function AppPageShell({
  locale,
  alternateHref,
  children,
}: {
  locale: Locale;
  alternateHref: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <AppHeader locale={locale} />
      <main className="flex-1">{children}</main>
      <AppFooter locale={locale} alternateHref={alternateHref} />
    </div>
  );
}
