import type { Metadata } from "next";
import AppPageShell from "@/components/applications/AppPageShell";
import AppHub from "@/components/applications/AppHub";

// Solo "alternates": no tocamos "openGraph" aquí porque el merge de
// metadata de Next es por-key y no profundo — si definiéramos un
// openGraph parcial (o completo pero distinto) en esta página,
// reemplazaría el de aplicaciones/layout.tsx. Como el de la capa es
// exactamente el que quiere esta página, se deja heredar tal cual.
export const metadata: Metadata = {
  alternates: {
    canonical: "/aplicaciones",
    languages: {
      es: "/aplicaciones",
      en: "/en/applications",
      "x-default": "/aplicaciones",
    },
  },
};

export default function AplicacionesHubPage() {
  return (
    <AppPageShell locale="es" alternateHref="/en/applications">
      <AppHub locale="es" />
    </AppPageShell>
  );
}
