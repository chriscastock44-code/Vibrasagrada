import Script from "next/script";
import { GA_MEASUREMENT_ID } from "@/lib/constants";

// gtag.js instalado directo (sin Google Tag Manager, por pedido explícito).
// Dos scripts porque gtag.js necesita que window.dataLayer y la función
// gtag() existan ANTES de que el script externo se termine de cargar y
// dispare su primer evento — por eso el snippet inline va en un <Script>
// separado con estrategia "afterInteractive" igual que el externo, en vez
// de meterlo todo en un solo tag.
export default function GoogleAnalytics() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  );
}
