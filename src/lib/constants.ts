// Constantes compartidas entre Vibra Sagrada y sus marcas hijas (como Barks
// & Paws) — viven en un solo lugar para que nunca queden desincronizadas.

// Único número de WhatsApp de la marca. Se usa tanto en el CTA de "Diseños
// personalizados" del home de Vibra Sagrada como en el de la landing de
// Barks & Paws — es la misma línea hasta que Barks & Paws tenga la suya
// propia.
export const WHATSAPP_LINK = "https://wa.me/529848040610";

// Dominio canónico del sitio — usado para metadataBase, sitemap.ts,
// robots.ts y los JSON-LD de structured data, para que todas las URLs
// absolutas (canonical, Open Graph, sitemap) salgan consistentes sin
// importar desde qué entorno se genere la página.
export const SITE_URL = "https://vibrasagrada.mx";

export const INSTAGRAM_HANDLE = "vibra_sagrada_mx";
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;

// Instagram de Barks & Paws (distinto al de Vibra Sagrada) — mismo que ya
// usa BpFooter.tsx, centralizado aquí para reutilizarse también en su
// JSON-LD de Organization.
export const BP_INSTAGRAM_URL =
  "https://www.instagram.com/bark.paws?igsh=aXpub2ZwcTBqa2dr&igsi=aXpub2ZwcTBqa2dr&utm_source=qr";

// Google Analytics 4 — Measurement ID de la propiedad "Vibra Sagrada"
// (cuenta separada de la de otros proyectos). No es un secreto: viaja en
// texto plano en el HTML de cada visita, así que no hace falta variable de
// entorno para esto.
export const GA_MEASUREMENT_ID = "G-CHG2R4XHR9";

// Correo de contacto usado en el footer y en el aviso de privacidad (para
// ejercer derechos ARCO). Mismo dominio pendiente de confirmar que ya
// señalaba el TODO histórico de Footer.tsx — centralizado aquí para que,
// el día que se confirme, se actualice en un solo lugar.
export const CONTACT_EMAIL = "hola@vibrasagrada.com";
