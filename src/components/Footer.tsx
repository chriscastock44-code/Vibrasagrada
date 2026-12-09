import Image from "next/image";
import Link from "next/link";
import { getAllInstagramPosts } from "@/lib/instagramPosts";
import { CONTACT_EMAIL } from "@/lib/constants";

const INSTAGRAM_HANDLE = "vibra_sagrada_mx";
const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;

// El carrusel de Instagram vive dentro del footer (mismo fondo negro, en
// todas las páginas) en vez de ser una sección aparte solo en el home. Las
// fotos se administran desde /admin/instagram; si no hay ninguna cargada
// todavía, esta parte simplemente no se muestra.
export default async function Footer() {
  const posts = await getAllInstagramPosts();

  return (
    <footer className="mt-auto bg-brand-black text-brand-cream">
      <div
        className="h-1.5 w-full"
        style={{
          background:
            "linear-gradient(90deg, var(--brand-blue), var(--brand-pink), var(--brand-navy), var(--brand-yellow))",
        }}
      />

      {posts.length > 0 && (
        <div>
          <div className="mx-auto max-w-6xl px-6 py-14">
            <h2 className="mb-8 font-body text-sm font-semibold">
              Síguenos en @{INSTAGRAM_HANDLE}
            </h2>

            <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2">
              {posts.map((post) => (
                <a
                  key={post.id}
                  href={post.link || INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-pop aspect-square w-40 shrink-0 snap-start overflow-hidden sm:w-48"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.imageUrl}
                    alt=""
                    className="h-full w-full rounded-[calc(1rem-2px)] object-cover transition hover:scale-105"
                  />
                </a>
              ))}
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block font-body text-sm font-semibold underline decoration-2 underline-offset-4 hover:text-brand-yellow"
            >
              Ver en Instagram
            </a>
          </div>

          {/* Mismo separador degradado de hasta arriba, ahora también
              entre el carrusel y el bloque final del footer. Solo aplica
              si hay carrusel que separar del resto. */}
          <div
            className="h-1.5 w-full"
            style={{
              background:
                "linear-gradient(90deg, var(--brand-blue), var(--brand-pink), var(--brand-navy), var(--brand-yellow))",
            }}
          />
        </div>
      )}

      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Image
              src="/brand/icon-negative.png"
              alt=""
              width={190}
              height={119}
              className="h-7 w-auto"
            />
            {/* Wordmark real de marca en blanco (misma tipografía que el
                del header, invertida a blanco para el fondo negro del
                footer) — antes era texto con una fuente web que no
                correspondía al logotipo oficial. */}
            <Image
              src="/brand/wordmark-white.png"
              alt="Vibra Sagrada"
              width={762}
              height={79}
              className="h-4 w-auto"
            />
          </div>
          <div className="flex items-center gap-6 font-body text-sm">
            <a
              href="https://instagram.com/vibra_sagrada_mx"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-brand-yellow"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
              </svg>
              Instagram
            </a>
            {/* TODO: confirmar dominio real de contacto una vez definido */}
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-brand-yellow">
              Contacto
            </a>
            <Link href="/aviso-de-privacidad" className="hover:text-brand-yellow">
              Aviso de privacidad
            </Link>
          </div>
        </div>
        <p className="mt-8 font-body text-xs text-brand-cream/50">
          Tote bags · playeras · piezas con historia
        </p>
        <p className="mt-2 font-body text-xs text-brand-cream/40">
          © {new Date().getFullYear()} Vibra Sagrada. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
