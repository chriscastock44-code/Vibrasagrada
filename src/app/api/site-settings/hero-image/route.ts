import { NextRequest, NextResponse } from "next/server";
import { getSiteSetting, setSiteSetting, HOME_HERO_IMAGE_KEY } from "@/lib/siteSettings";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  const imageUrl = await getSiteSetting(HOME_HERO_IMAGE_KEY);
  return NextResponse.json({ imageUrl: imageUrl || null });
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const body = await request.json();
  // imageUrl "" (string vacío) es válido: así se borra la foto y el home
  // vuelve a mostrar el placeholder.
  if (typeof body.imageUrl !== "string") {
    return NextResponse.json({ error: "Falta imageUrl" }, { status: 400 });
  }

  await setSiteSetting(HOME_HERO_IMAGE_KEY, body.imageUrl);
  return NextResponse.json({ imageUrl: body.imageUrl || null });
}
