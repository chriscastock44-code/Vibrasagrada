import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import AddToCartForm from "@/components/AddToCartForm";
import BackButton from "@/components/BackButton";
import ProductGallery from "@/components/ProductGallery";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/constants";

// Products are managed through /admin and can change at any time, so this
// page must not be cached as static HTML at build time.
export const dynamic = "force-dynamic";

const CATEGORY_LABEL: Record<string, string> = {
  tote: "tote personalizado",
  playera: "playera personalizada",
};

// Antes esta página no tenía metadata propia (heredaba el title/description
// genérico de "Vibra Sagrada" para los 20+ productos distintos) — cada
// producto necesita su propio title/description para que un buscador o un
// crawler de IA lo distinga y lo pueda citar por nombre.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product || !product.active) {
    return {};
  }

  const categoryLabel = CATEGORY_LABEL[product.category] ?? product.category;
  const description = `${product.name} — ${categoryLabel} hecho a tu medida. ${product.description}`.slice(
    0,
    300
  );

  return {
    title: product.name,
    description,
    alternates: { canonical: `/tienda/${product.slug}` },
    // Next hace merge por-key, no profundo: al definir "openGraph" aquí se
    // reemplaza TODO el objeto heredado de (site)/layout.tsx, así que hay
    // que repetir type/siteName/locale (antes se perdían en silencio) y
    // agregar la url propia de este producto.
    openGraph: {
      type: "website",
      siteName: "Vibra Sagrada",
      locale: "es_MX",
      title: product.name,
      description,
      url: `/tienda/${product.slug}`,
      images: product.images[0] ? [{ url: product.images[0] }] : undefined,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product || !product.active) {
    notFound();
  }

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images,
    category: CATEGORY_LABEL[product.category] ?? product.category,
    brand: { "@type": "Brand", name: "Vibra Sagrada" },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/tienda/${product.slug}`,
      priceCurrency: product.currency,
      price: (product.priceCents / 100).toFixed(2),
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <JsonLd data={productJsonLd} />
      <BackButton />
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div className="w-full self-start">
          <ProductGallery images={product.images} alt={product.name} />
        </div>

        <div>
          <h1 className="text-3xl font-extrabold">{product.name}</h1>
          <p className="mt-2 font-heading text-xl font-bold text-brand-navy">
            {formatPrice(product.priceCents, product.currency)}
          </p>
          <p className="mt-6 whitespace-pre-line font-body text-black/60">
            {product.description}
          </p>

          <div className="mt-10">
            <AddToCartForm product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
