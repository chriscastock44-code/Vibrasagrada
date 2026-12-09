import type { Metadata } from "next";
import AppPageShell from "@/components/applications/AppPageShell";
import AppHub from "@/components/applications/AppHub";

export const metadata: Metadata = {
  alternates: {
    canonical: "/en/applications",
    languages: {
      es: "/aplicaciones",
      en: "/en/applications",
      "x-default": "/aplicaciones",
    },
  },
};

export default function EnApplicationsHubPage() {
  return (
    <AppPageShell locale="en" alternateHref="/aplicaciones">
      <AppHub locale="en" />
    </AppPageShell>
  );
}
