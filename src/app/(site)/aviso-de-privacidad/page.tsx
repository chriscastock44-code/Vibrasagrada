import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/constants";

// Aviso de privacidad integral (LFPDPPP) — vive bajo (site) para heredar el
// Header/Footer normales de la tienda. Todo lo que describe sobre qué
// datos recabamos está tomado directamente del código real (checkout,
// Mercado Pago, Google Analytics, WhatsApp): nada aquí está inventado ni
// es texto de plantilla genérica. Si el sitio empieza a recabar datos
// nuevos (p. ej. el chat "Leech" de una fase posterior), este aviso debe
// actualizarse ANTES de activarlos, no después.
export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description:
    "Aviso de privacidad de Vibra Sagrada: qué datos recabamos, para qué, y cómo ejercer tus derechos ARCO conforme a la LFPDPPP.",
  alternates: {
    canonical: "/aviso-de-privacidad",
    languages: {
      es: "/aviso-de-privacidad",
      en: "/en/privacy-notice",
      "x-default": "/aviso-de-privacidad",
    },
  },
};

export default function AvisoDePrivacidadPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 font-body text-sm leading-relaxed text-brand-black">
      <h1 className="font-heading text-3xl font-extrabold">Aviso de privacidad</h1>
      <p className="mt-2 text-xs text-brand-black/60">Última actualización: 9 de diciembre de 2026</p>

      <h2 className="mt-10 font-heading text-xl font-bold">Responsable</h2>
      <p className="mt-3">
        Vibra Sagrada (incluida la marca Barks &amp; Paws, que opera bajo el mismo
        responsable) es responsable del tratamiento de tus datos personales,
        conforme a la Ley Federal de Protección de Datos Personales en Posesión
        de los Particulares (LFPDPPP) de México.
      </p>

      <h2 className="mt-10 font-heading text-xl font-bold">Qué datos recabamos y para qué</h2>
      <ul className="mt-3 list-disc space-y-3 pl-5">
        <li>
          <strong>Al finalizar una compra:</strong> tu correo electrónico, para
          enviarte la confirmación de tu pedido y darte seguimiento. No te
          pedimos nombre, dirección ni datos de tarjeta en nuestro propio
          formulario.
        </li>
        <li>
          <strong>Pago:</strong> se procesa directamente en Mercado Pago, fuera
          de nuestros servidores. Nunca vemos ni almacenamos el número de tu
          tarjeta; solo recibimos de Mercado Pago la confirmación de que el
          pago fue aprobado.
        </li>
        <li>
          <strong>Navegación:</strong> usamos Google Analytics para entender
          cómo se usa el sitio (qué páginas se visitan, tipo de dispositivo,
          ubicación aproximada por IP). Estas cookies de analítica solo se
          activan si las aceptas en el banner de cookies; si las rechazas, o
          si no respondes, permanecen apagadas.
        </li>
        <li>
          <strong>WhatsApp:</strong> el botón &quot;Escríbenos por WhatsApp&quot; te
          lleva a una conversación directa en WhatsApp (de Meta). Lo que
          escribas ahí lo gestiona WhatsApp conforme a su propia política de
          privacidad, no la nuestra.
        </li>
      </ul>

      <h2 className="mt-10 font-heading text-xl font-bold">Qué no hacemos todavía</h2>
      <p className="mt-3">
        Hoy no tenemos un chat propio del sitio ni recabamos datos de
        visitantes más allá de lo descrito arriba. Si en el futuro agregamos
        un chat con memoria de conversación, actualizaremos este aviso antes
        de activarlo, no después.
      </p>

      <h2 className="mt-10 font-heading text-xl font-bold">Finalidades</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5">
        <li>Procesar y dar seguimiento a tu pedido (finalidad necesaria).</li>
        <li>
          Entender el uso del sitio para mejorarlo (finalidad secundaria, solo
          con tu consentimiento vía el banner de cookies).
        </li>
      </ul>
      <p className="mt-3">
        No usamos tus datos para fines distintos a estos, ni los compartimos
        con terceros con fines publicitarios.
      </p>

      <h2 className="mt-10 font-heading text-xl font-bold">Derechos ARCO</h2>
      <p className="mt-3">
        Tienes derecho a Acceder, Rectificar y Cancelar tus datos personales, y
        a Oponerte a su tratamiento (derechos ARCO), así como a revocar tu
        consentimiento en cualquier momento. Para ejercerlos, escríbenos a{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="underline decoration-2 underline-offset-4">
          {CONTACT_EMAIL}
        </a>
        .
      </p>

      <h2 className="mt-10 font-heading text-xl font-bold">Cambios a este aviso</h2>
      <p className="mt-3">
        Podemos actualizar este aviso conforme cambie lo que hacemos con tus
        datos. La fecha de la versión vigente aparece arriba.
      </p>

      <p className="mt-10 text-xs text-brand-black/60">
        <Link href="/" className="underline decoration-2 underline-offset-4">
          Volver al inicio
        </Link>
      </p>
    </div>
  );
}
