import type { Metadata } from "next";
import AppPageShell from "@/components/applications/AppPageShell";
import { CONTACT_EMAIL } from "@/lib/constants";

// Resumen en inglés del aviso de privacidad — la versión en español
// (/aviso-de-privacidad) es la legalmente vigente bajo la LFPDPPP (ley
// mexicana); esta página existe para que un lector angloparlante que
// llegue a /en/applications entienda lo mismo sin tener que traducir.
export const metadata: Metadata = {
  title: "Privacy notice",
  description:
    "Vibra Sagrada's privacy notice: what data we collect, why, and how to exercise your rights under Mexico's LFPDPPP.",
  alternates: {
    canonical: "/en/privacy-notice",
    languages: {
      es: "/aviso-de-privacidad",
      en: "/en/privacy-notice",
      "x-default": "/aviso-de-privacidad",
    },
  },
};

export default function EnPrivacyNoticePage() {
  return (
    <AppPageShell locale="en" alternateHref="/aviso-de-privacidad">
      <div className="mx-auto max-w-2xl px-6 py-16 font-body text-sm leading-relaxed text-brand-black">
        <h1 className="font-heading text-3xl font-extrabold">Privacy notice</h1>
        <p className="mt-2 text-xs text-brand-black/60">Last updated: December 9, 2026</p>

        <p className="mt-6 rounded-xl border-2 border-brand-black bg-brand-cream p-4 text-xs">
          This is an English summary. Vibra Sagrada (Mexico) is the data
          controller under Mexico&apos;s Federal Law on Protection of Personal
          Data Held by Private Parties (LFPDPPP).{" "}
          <a
            href="/aviso-de-privacidad"
            className="underline decoration-2 underline-offset-4"
          >
            The Spanish version
          </a>{" "}
          is the legally authoritative one.
        </p>

        <h2 className="mt-10 font-heading text-xl font-bold">What we collect</h2>
        <ul className="mt-3 list-disc space-y-3 pl-5">
          <li>
            <strong>At checkout:</strong> your email address, to send your
            order confirmation and follow up on it. We don&apos;t collect your
            name, address, or card details ourselves.
          </li>
          <li>
            <strong>Payment:</strong> handled entirely by Mercado Pago, outside
            our servers. We never see or store your card number.
          </li>
          <li>
            <strong>Browsing:</strong> Google Analytics, only once you accept
            it in the cookie banner. If you reject it, or don&apos;t answer, it
            stays off.
          </li>
          <li>
            <strong>WhatsApp:</strong> our WhatsApp button opens a chat
            handled by Meta/WhatsApp under their own privacy policy, not
            ours.
          </li>
        </ul>

        <h2 className="mt-10 font-heading text-xl font-bold">What we don&apos;t do yet</h2>
        <p className="mt-3">
          We don&apos;t have our own site chat yet, and we don&apos;t collect visitor
          data beyond what&apos;s described above. If we add a chat with
          conversation memory in the future, we&apos;ll update this notice before
          turning it on, not after.
        </p>

        <h2 className="mt-10 font-heading text-xl font-bold">Your rights</h2>
        <p className="mt-3">
          Under Mexican law you can access, correct, or delete your data,
          object to its use, and withdraw consent at any time. Write to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline decoration-2 underline-offset-4">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
    </AppPageShell>
  );
}
