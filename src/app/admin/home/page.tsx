import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { getSiteSetting, HOME_HERO_IMAGE_KEY } from "@/lib/siteSettings";
import AdminNav from "@/components/AdminNav";
import HomeHeroImageManager from "@/components/HomeHeroImageManager";

export default async function AdminHomePage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  const heroImageUrl = await getSiteSetting(HOME_HERO_IMAGE_KEY);

  return (
    <div>
      <AdminNav />
      <div className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="font-heading text-2xl font-extrabold">Portada del home</h1>
        <p className="mt-2 max-w-xl font-body text-sm text-black/60">
          Esta es la foto de modelo/producto que aparece junto al titular en
          la portada de la página principal.
        </p>

        <div className="mt-8 max-w-sm">
          <HomeHeroImageManager initialImageUrl={heroImageUrl} />
        </div>
      </div>
    </div>
  );
}
