import Image from "next/image";
import Link from "next/link";
import { getFeaturedProducts } from "@/lib/products";
import { getAllCustomDesignImages } from "@/lib/customDesignImages";
import { getSiteSetting, HOME_HERO_IMAGE_KEY } from "@/lib/siteSettings";
import { formatPrice } from "@/lib/format";
import { WHATSAPP_LINK } from "@/lib/constants";
import ParallaxLayer from "@/components/ParallaxLayer";
import CustomDesignsCarousel from "@/components/CustomDesignsCarousel";
import JsonLd from "@/components/JsonLd";

// Los productos se gestionan desde /admin y pueden cambiar en cualquier
// momento, así que esta página no debe quedar cacheada como HTML estático
// en build.
export const dynamic = "force-dynamic";

const VALUE_TAGS = ["Reutilizable", "Hecho a pedido", "Diseño autoral", "Durable"];

// FAQ visible en el home + su propio FAQPage JSON-LD — es lo que más
// ayuda a que un crawler de IA responda con datos exactos en vez de
// inventar (materiales, tiempos, mínimos, cómo ordenar). Las respuestas
// se mantienen a propósito generales donde el dato varía caso por caso
// (material exacto, tiempo exacto, mínimo exacto) en vez de inventar un
// número o especificación concreta que podría no ser cierta — y
// concretas donde el dato sí es un hecho fijo del negocio (qué se
// personaliza, los dos canales de pedido: tienda en línea vs. WhatsApp).
const FAQ_ITEMS = [
  {
    question: "¿Qué personalizan en Vibra Sagrada?",
    answer:
      "Personalizamos totes (tote bags) y playeras con tu diseño, nombre, frase o arte propio — cada pieza se hace a tu medida, no es producto de catálogo genérico. También tenemos Barks & Paws, nuestra línea para mascotas: tags/placas para perro, bandanas, collares, tazas y playeras a juego con tu mascota.",
  },
  {
    question: "¿De qué materiales están hechas las piezas?",
    answer:
      "Elegimos materiales pensados para que la pieza dure, no solo para que se vea bien el primer día. Si tienes dudas sobre el material de un producto específico, pregúntanos por WhatsApp antes de ordenar y te confirmamos.",
  },
  {
    question: "¿Cuánto tardan en entregar un pedido?",
    answer:
      "El tiempo de entrega depende del producto y de la personalización que pidas. Te confirmamos el tiempo estimado exacto al momento de hacer tu pedido.",
  },
  {
    question: "¿Hay un mínimo de pedido?",
    answer:
      "El mínimo de pedido puede variar según el producto. Escríbenos por WhatsApp y te confirmamos si aplica para lo que quieres ordenar.",
  },
  {
    question: "¿Cómo se hace un pedido?",
    answer:
      "Los totes y playeras de la tienda en línea se piden directo ahí, con pago en línea. Para un diseño 100% a tu medida, o para productos de Barks & Paws, escríbenos por WhatsApp, platicamos tu idea y te confirmamos precio y tiempos antes de producir.",
  },
  {
    question: "¿Hacen envíos?",
    answer: "Sí, se hacen envíos a todo el país.",
  },
];

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default async function HomePage() {
  // Destacados los elige la marca a mano desde /admin (checkbox "Mostrar en
  // Destacados"), no son automáticamente los últimos productos creados.
  const featured = await getFeaturedProducts();
  const customDesignImages = await getAllCustomDesignImages();
  // Foto de modelo/producto del hero — se sube desde /admin/home; mientras
  // no se suba ninguna, se muestra un recuadro de placeholder en su lugar
  // en vez de inventar una imagen de stock.
  const heroImageUrl = await getSiteSetting(HOME_HERO_IMAGE_KEY);

  return (
    <div>
      {/* HERO — logotipo real de marca + copy tomado del brandbook (tono de
          voz, sección "Decimos"). El efecto parallax mueve el bloque de
          patrón "Raya Sagrada" a distinta velocidad que el logo. */}
      <section className="pattern-lunar relative overflow-hidden border-b-2 border-brand-black py-2" />
      <section className="relative overflow-hidden">
        <ParallaxLayer
          speed={0.28}
          className="pointer-events-none absolute -right-28 top-10 -z-10 h-40 w-40 -rotate-6 border-2 border-brand-black min-[900px]:-right-16 min-[900px]:h-56 min-[900px]:w-56"
          style={{
            backgroundColor: "var(--brand-navy)",
            backgroundImage:
              "repeating-linear-gradient(45deg, var(--brand-pink) 0px, var(--brand-pink) 8px, var(--brand-navy) 8px, var(--brand-navy) 16px)",
          }}
        >
          <span />
        </ParallaxLayer>
        <ParallaxLayer
          speed={0.16}
          className="pointer-events-none absolute -left-10 bottom-6 -z-10 h-28 w-28 rotate-12 rounded-full border-2 border-brand-black sm:h-40 sm:w-40"
          style={{
            backgroundColor: "var(--brand-blue)",
            backgroundImage: "radial-gradient(var(--brand-yellow) 22%, transparent 23%)",
            backgroundSize: "16px 16px",
          }}
        >
          <span />
        </ParallaxLayer>

        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-10 px-6 py-16 sm:gap-14 sm:py-24">
          <div className="min-w-0 flex-1 basis-[28rem]">
            <div className="mb-5 flex items-center gap-2">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand-pink" />
              <span className="font-body text-xs font-bold uppercase tracking-[0.22em] text-black/65">
                Hecho a mano · pieza única
              </span>
            </div>
            <h1 className="font-editorial text-5xl leading-[0.95] uppercase text-black sm:text-7xl">
              Piezas con historia
              <br />
              <span className="text-brand-pink">no con etiqueta</span>
            </h1>
            <p className="mt-7 max-w-md text-balance font-body text-black/70">
              Cuéntanos tu historia y la convertimos en una pieza que no vas a
              querer quitarte.
            </p>
            <div className="mt-9">
              <Link href="/tienda" className="btn-pop btn-pop-primary px-8 py-3 text-sm">
                Ver la tienda
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-2">
              {VALUE_TAGS.map((tag) => (
                <span key={tag} className="tag-pop bg-white">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="relative min-w-[17.5rem] flex-1 basis-[22rem]">
            {heroImageUrl ? (
              <div className="card-pop aspect-[3/4] w-full overflow-hidden">
                {/* Cloudinary no está en next.config.mjs como dominio de
                    next/image (mismo motivo que en "Destacados" más abajo),
                    así que esta es una <img> normal. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroImageUrl}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="card-pop flex aspect-[3/4] w-full items-center justify-center bg-brand-navy px-6 text-center font-body text-sm text-brand-cream/70">
                Sube la foto de modelo/producto desde /admin/home
              </div>
            )}
            <span className="font-editorial absolute -right-4 -top-4 flex h-24 w-24 rotate-[10deg] items-center justify-center rounded-full border-2 border-brand-black bg-brand-blue text-center text-[0.975rem] uppercase leading-tight text-black sm:h-28 sm:w-28">
              Pieza
              <br />
              Única
            </span>
          </div>
        </div>
      </section>

      {customDesignImages.length > 0 && (
        <section className="pattern-raya border-b-2 border-brand-black">
          {/* El margen a los lados y las flechas de navegación viven dentro
              del propio componente del carrusel. */}
          <div className="py-14">
            <CustomDesignsCarousel images={customDesignImages} />
          </div>
        </section>
      )}

      {/* DISEÑOS PERSONALIZADOS — dos bloques separados: el texto sobre
          fondo crema, y el carrusel sobre el patrón "Raya Sagrada" a color
          completo (sin diluir), arriba. El carrusel de fotos se administra
          aparte en /admin/disenos-personalizados. */}
      <section className="border-b-2 border-brand-black bg-brand-cream">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <h2 className="font-editorial text-3xl uppercase text-black sm:text-4xl">
            Diseños personalizados
          </h2>
          <div className="mx-auto mt-6 max-w-2xl space-y-4 text-balance font-body text-black/70">
            <p>
              Vibra Sagrada transforma historias personales, recuerdos y
              vínculos emocionales en piezas textiles diseñadas para durar. A
              través de procesos de diseño, impresión y estampado
              completamente autorales, desarrollamos tote bags y playeras
              que buscan alejarse de la lógica del consumo rápido y la
              producción masiva.
            </p>
            <p>
              La personalización permite que cada pieza tenga un valor
              emocional, fomentando un consumo más consciente y reduciendo
              la lógica de reemplazo constante.
            </p>
          </div>

          <div className="mt-8">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pop btn-pop-primary px-8 py-3 text-sm"
            >
              Pide tu diseño por WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* HISTORIA DE MARCA — copy real del brandbook (sección "Esencia de marca") */}
      <section className="relative overflow-hidden bg-brand-navy text-brand-cream">
        <ParallaxLayer
          speed={0.14}
          className="pointer-events-none absolute -bottom-16 right-[-6%] -z-10 opacity-40"
        >
          <Image
            src="/brand/icon-negative.png"
            alt=""
            width={190}
            height={119}
            className="h-32 w-auto sm:h-44"
          />
        </ParallaxLayer>

        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <h2 className="font-editorial text-3xl uppercase sm:text-4xl">Qué es Vibra Sagrada</h2>
          <p className="mt-6 text-balance text-brand-cream/80">
            Vibra Sagrada transforma historias personales, recuerdos y
            vínculos emocionales en piezas textiles diseñadas para durar. A
            través de procesos de diseño, impresión y estampado
            completamente autorales, desarrollamos tote bags y playeras que
            buscan alejarse de la lógica del consumo rápido y la producción
            masiva.
          </p>
          <blockquote className="mx-auto mt-10 max-w-xl rounded-2xl border-2 border-brand-cream/30 bg-black/20 px-6 py-5 text-balance font-heading text-lg font-semibold">
            &ldquo;Cuando un diseño nace de una historia real, la prenda deja
            de ser ropa y se convierte en algo que no se quiere
            reemplazar.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* PRODUCTOS DESTACADOS — fondo crema, para diferenciarla del resto
          de secciones (navy arriba, negro del footer abajo). */}
      {featured.length > 0 && (
        <section className="relative overflow-hidden border-y-2 border-brand-black bg-brand-cream">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="mb-10 flex items-end justify-between">
              <h2 className="font-editorial text-3xl uppercase text-black">Destacados</h2>
              <Link
                href="/tienda?categoria=todos"
                className="font-body text-sm font-semibold text-black underline decoration-2 underline-offset-4 hover:text-white"
              >
                Ver todo
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((product) => (
                <Link key={product.id} href={`/tienda/${product.slug}`} className="group block">
                  <div className="card-pop w-full overflow-hidden">
                    {product.images[0] ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-auto w-full rounded-[calc(1rem-2px)] transition group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex aspect-square w-full items-center justify-center rounded-[calc(1rem-2px)] bg-brand-cream text-xs text-black/30">
                        Sin imagen
                      </div>
                    )}
                  </div>
                  <h3 className="font-editorial mt-4 text-base uppercase text-black">
                    {product.name}
                  </h3>
                  <p className="font-body text-sm text-black/70">
                    {formatPrice(product.priceCents, product.currency)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* BARKS & PAWS — bloque promocional de la marca hija, justo después
          de Destacados. Fondo índigo/teal (identidad propia de Barks &
          Paws, distinta del resto del home) para que se note que es otra
          marca. Todo el bloque es un solo link grande a /barks-and-paws. */}
      <section className="border-b-2 border-brand-black">
        <Link
          href="/barks-and-paws"
          className="pattern-bp-grain group block px-6 py-16 text-center sm:py-20"
        >
          <Image
            src="/brand/barks-and-paws-wordmark.png"
            alt="Barks & Paws — Custom Pet Accessories"
            width={2867}
            height={552}
            className="mx-auto h-auto w-64 sm:w-80"
          />
          <p className="mx-auto mt-4 max-w-md text-balance font-body text-brand-cream/85">
            Tu mascota. Su vibra. Accesorios personalizados para mascotas y sus humanos.
          </p>
          <span
            className="tag-pop mt-6 inline-flex bg-white text-black transition group-hover:bg-brand-bp-teal"
          >
            Conoce Barks &amp; Paws →
          </span>
        </Link>
      </section>

      {/* PREGUNTAS FRECUENTES — <details>/<summary> nativo: el contenido
          vive en el HTML sin importar si está colapsado o no, así que un
          crawler (de búsqueda o de IA) lo lee igual sin necesitar JS para
          "abrir" cada pregunta. El FAQPage JSON-LD de abajo es el mismo
          contenido en formato estructurado. */}
      <section id="faq" className="scroll-mt-20 border-b-2 border-brand-black bg-brand-cream">
        <JsonLd data={FAQ_JSON_LD} />
        <div className="mx-auto max-w-3xl px-6 py-20">
          <h2 className="font-editorial text-center text-3xl uppercase text-black sm:text-4xl">
            Preguntas frecuentes
          </h2>
          <div className="mt-10 space-y-4">
            {FAQ_ITEMS.map((item) => (
              <details key={item.question} className="card-pop group px-5 py-4">
                <summary className="cursor-pointer list-none text-base font-bold text-black marker:content-none">
                  <span className="flex items-center justify-between gap-4">
                    {item.question}
                    <span className="shrink-0 text-xl transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 font-body text-sm text-black/70">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
