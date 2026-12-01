import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

// robots.txt explícito (antes no existía ninguno — sin archivo, los
// crawlers asumen "todo permitido" por default, pero eso es implícito y no
// dice nada sobre bots de IA en particular ni dónde está el sitemap).
// Aquí se permite expresamente tanto a los crawlers de búsqueda normales
// como a los crawlers de los principales asistentes de IA (ChatGPT,
// Claude, Perplexity, Gemini/Google-Extended, Amazon, etc.) para que
// puedan indexar y citar los productos personalizados de Vibra Sagrada y
// Barks & Paws. Lo único que se bloquea en todos los casos es /admin (panel
// interno), /catalogo (catálogo privado, solo accesible por enlace — ver su
// propio robots: noindex/nofollow) y /api (endpoints, no contenido).
const DISALLOWED = ["/admin", "/catalogo", "/api"];

// Crawlers de agentes/asistentes de IA que hoy respetan robots.txt y para
// los que vale la pena tener una regla explícita (en vez de dejarlos caer
// en el grupo genérico "*"), documentando la intención de que SÍ puedan
// entrar.
const AI_CRAWLERS = [
  "GPTBot", // ChatGPT (entrenamiento/indexación)
  "ChatGPT-User", // ChatGPT (navegación en vivo cuando un usuario pregunta)
  "OAI-SearchBot", // Búsqueda de ChatGPT
  "ClaudeBot", // Claude
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended", // Gemini / Google AI (no afecta la indexación normal de Google, esa la cubre Googlebot en el grupo "*")
  "Applebot-Extended", // Apple Intelligence / Siri
  "Amazonbot",
  "Bytespider", // TikTok/ByteDance
  "CCBot", // Common Crawl (fuente de muchos modelos)
  "meta-externalagent", // Meta AI
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOWED,
      },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: DISALLOWED,
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
