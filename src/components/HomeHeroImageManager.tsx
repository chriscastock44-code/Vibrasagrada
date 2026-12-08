"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ImagesField from "./ImagesField";

export default function HomeHeroImageManager({
  initialImageUrl,
}: {
  initialImageUrl: string | null;
}) {
  const router = useRouter();
  const [images, setImages] = useState<string[]>(initialImageUrl ? [initialImageUrl] : []);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedAt, setSavedAt] = useState<number | null>(null);

  async function save(next: string[]) {
    setImages(next);
    setError(null);
    setSaving(true);
    try {
      const res = await fetch("/api/site-settings/hero-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl: next[0] ?? "" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "No se pudo guardar la foto.");
        return;
      }
      setSavedAt(Date.now());
      router.refresh();
    } catch {
      setError("Ocurrió un error de red.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <ImagesField images={images} onChange={save} multiple={false} />
      {saving && <p className="mt-2 font-body text-xs text-black/40">Guardando…</p>}
      {!saving && savedAt && (
        <p className="mt-2 font-body text-xs text-black/40">Guardado ✓</p>
      )}
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      {images.length === 0 && (
        <p className="mt-3 font-body text-xs text-black/50">
          Mientras no subas una foto, el home muestra un recuadro de
          &ldquo;placeholder&rdquo; en su lugar.
        </p>
      )}
    </div>
  );
}
