import { db, ready } from "./db";

// Llave usada para la foto de modelo/producto del hero del home — ver
// /admin/home y la sección HERO de src/app/(site)/page.tsx.
export const HOME_HERO_IMAGE_KEY = "home_hero_image";

export async function getSiteSetting(key: string): Promise<string | null> {
  await ready;
  const result = await db.execute({
    sql: "SELECT value FROM site_settings WHERE key = ?",
    args: [key],
  });
  const row = result.rows[0] as unknown as { value: string } | undefined;
  return row ? row.value : null;
}

export async function setSiteSetting(key: string, value: string): Promise<void> {
  await ready;
  await db.execute({
    sql: `
      INSERT INTO site_settings (key, value) VALUES (@key, @value)
      ON CONFLICT(key) DO UPDATE SET value = excluded.value
    `,
    args: { key, value },
  });
}
