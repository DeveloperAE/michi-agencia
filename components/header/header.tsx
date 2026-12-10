import { HeaderBar } from "@/components/header/header-bar";
import { defaultServicioItems } from "@/components/servicios/default-items";
import { hasEnlace } from "@/components/site-link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { ajustesQuery } from "@/sanity/lib/queries";
import type { Ajustes, RedSocial } from "@/sanity/lib/types";

const telefonoVisible = "+51 930 619 909";

export async function Header() {
  let ajustes: Ajustes = null;

  try {
    ajustes = await client.fetch<Ajustes>(ajustesQuery);
  } catch {
    ajustes = null;
  }

  const nombre = ajustes?.nombre || "Michi agencia";
  const logo = ajustes?.logo?.asset?._ref
    ? urlFor(ajustes.logo).height(56).url()
    : null;
  let menu = ajustes?.menu?.filter(hasEnlace) ?? [];
  let boton = hasEnlace(ajustes?.boton) ? ajustes.boton : null;

  const esCotizar = (item: { etiqueta: string }) =>
    /cotizar/i.test(item.etiqueta);

  if (!boton) {
    const cotizarIndex = menu.findIndex(esCotizar);

    if (cotizarIndex >= 0) {
      boton = menu[cotizarIndex];
      menu = menu.filter((_, index) => index !== cotizarIndex);
    }
  } else {
    menu = menu.filter((item) => !esCotizar(item));
  }

  const telefono =
    ajustes?.telefono == null ? telefonoVisible : ajustes.telefono.trim();
  const telefonoHref = telefono.replace(/[^\d+]/g, "");
  const email = ajustes?.email?.trim() || "hola@michi.pe";
  const whatsappFromRedes = ajustes?.redes?.find(
    (item) => item.red === "whatsapp" && item.url,
  )?.url;
  const whatsappUrl =
    whatsappFromRedes ||
    (telefonoHref
      ? `https://wa.me/${telefonoHref.replace(/\D/g, "")}`
      : "https://wa.me/51930619909");
  const redes =
    ajustes?.redes?.filter(
      (item): item is RedSocial & { etiqueta: string; url: string } =>
        Boolean(item.etiqueta && item.url),
    ) ?? [];
  const servicios = defaultServicioItems
    .map((item) => {
      const url = item.enlace?.url?.trim();
      const titulo = item.titulo?.trim();
      if (!url || !titulo) return null;
      return {
        titulo,
        url,
        icono: item.icono,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <HeaderBar
      nombre={nombre}
      logo={logo}
      menu={menu}
      boton={boton}
      telefono={telefono}
      telefonoHref={telefonoHref}
      email={email}
      whatsappUrl={whatsappUrl}
      redes={redes}
      servicios={servicios}
    />
  );
}
