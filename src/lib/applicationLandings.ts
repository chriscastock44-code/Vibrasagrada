// Landings de "aplicación" (técnica de personalización × producto): no están
// enlazadas desde el Header ni la navegación principal del sitio — viven en
// /aplicaciones/[producto]/[tecnica] (ES) y /en/applications/[product]/[technique]
// (EN) a propósito, como contenido "de fondo" para que Google y los
// crawlers de IA (ChatGPT, Claude, Perplexity, Gemini) entiendan en detalle
// cada técnica de personalización que ofrece Vibra Sagrada / Barks & Paws,
// sin saturar el menú visible del sitio con 38 links. Se descubren vía
// sitemap.xml, llms.txt (que enlaza los 2 hubs, no las 38 páginas sueltas)
// y los links internos de los propios hubs.
//
// Arquitectura data-driven a propósito: un solo template de página (ES y
// otro EN) + este archivo de contenido. Agregar una técnica o producto
// nuevo es agregar una entrada aquí, no crear un .tsx nuevo.

export type Locale = "es" | "en";

export interface Technique {
  key: string;
  slug: Record<Locale, string>;
  es: { name: string; what: string; durability: string };
  en: { name: string; what: string; durability: string };
}

export interface Product {
  key: string;
  slug: Record<Locale, string>;
  brand: "Vibra Sagrada" | "Barks & Paws";
  brandPath: string; // ruta de la tienda a la que se linkea desde la landing
  es: { name: string; intro: string };
  en: { name: string; intro: string };
}

export interface ComboFaq {
  q: string;
  a: string;
}

export interface ComboCopy {
  title: string;
  description: string;
  h1: string;
  intro: string;
  faqs: ComboFaq[];
}

export interface Combo {
  productKey: string;
  techniqueKey: string;
  es: ComboCopy;
  en: ComboCopy;
}

export const TECHNIQUES: Technique[] = [
  {
    key: "sublimado",
    slug: { es: "sublimado", en: "sublimation" },
    es: {
      name: "Sublimado",
      what: "El sublimado es un proceso en el que la tinta pasa directo de sólido a gas con calor y presión (sin pasar por líquido) y se incrusta dentro de las fibras del material, en vez de quedar encima como una capa de tinta. Por eso el diseño no se siente ni se ve como un estampado pegado: queda parte del mismo material. Permite colores a todo color, degradados y fotografías con un nivel de detalle que otras técnicas no logran, y funciona sobre superficies recubiertas con polímero (poliéster, cerámica con recubrimiento, metal con recubrimiento especial). No funciona sobre algodón 100%: la tinta necesita poliéster para fijarse.",
      durability:
        "Al quedar dentro del material y no encima, el sublimado no se agrieta, no se despega y no pierde color con lavadas normales — se lava como cualquier pieza de poliéster, del lado del revés y con agua fría, sin cuidados especiales adicionales.",
    },
    en: {
      name: "Sublimation",
      what: "Sublimation turns ink directly from a solid into a gas (skipping the liquid stage) under heat and pressure, so it bonds inside the fibers of the material instead of sitting on top as a layer of ink. That's why a sublimated design doesn't feel or look like something stuck on top — it becomes part of the material itself. It supports full-color, photo-realistic designs and gradients with a level of detail other techniques can't match, and it only works on polymer-coated surfaces: polyester fabric, coated ceramic, specially coated metal. It does not work on 100% cotton — the ink needs polyester to bond to.",
      durability:
        "Because the ink lives inside the material instead of on top of it, sublimation doesn't crack, peel, or fade with normal washing — wash it like any polyester piece, inside out, in cold water. No special care needed beyond that.",
    },
  },
  {
    key: "estampado",
    slug: { es: "estampado", en: "screen-printing" },
    es: {
      name: "Estampado",
      what: "El estampado (serigrafía) aplica la tinta a través de una malla con el diseño abierto en forma de plantilla: una malla (y una pasada) por cada color. Es la técnica clásica para diseños de colores sólidos y alto contraste — logos, tipografía, ilustraciones de pocos colores — y es la que mejor rendimiento tiene cuando se produce el mismo diseño en cantidad. No es la técnica ideal para fotografías o degradados de muchos colores, porque cada color extra significa una malla extra.",
      durability:
        "La tinta queda sobre la tela con un relieve ligero al tacto. Bien curada, aguanta lavadas normales sin cuartearse ni despintarse; se recomienda voltear la prenda al revés para lavarla y evitar secadora a temperatura alta por tiempos largos.",
    },
    en: {
      name: "Screen printing",
      what: "Screen printing pushes ink through a mesh stencil, one screen (and one pass) per color. It's the classic technique for solid, high-contrast designs — logos, typography, illustrations with a handful of colors — and it's the most cost-effective option when printing the same design in volume. It's not the right technique for photographs or multi-color gradients, since each extra color means an extra screen.",
      durability:
        "The ink sits on the fabric with a slight raised texture. Properly cured, it holds up to normal washing without cracking or fading; turn the piece inside out to wash, and avoid long stretches in a hot dryer.",
    },
  },
  {
    key: "vinil-textil",
    slug: { es: "vinil-textil", en: "heat-transfer-vinyl" },
    es: {
      name: "Vinil textil",
      what: "El vinil textil se corta con plotter en la forma exacta del diseño — letra por letra, forma por forma — y se fija a la tela con calor y presión. Es la técnica más eficiente para nombres, números, frases cortas y diseños de formas simples en una sola pieza o en lotes chicos, porque no necesita mínimos de producción como el estampado. El acabado tiene un ligero relieve y colores sólidos muy saturados.",
      durability:
        "Dura mucho tiempo si se evita la secadora a alta temperatura y se lava la prenda al revés; con uso y lavado normal no se despega ni se agrieta. No es la técnica indicada para fotografías o diseños con muchos degradados de color.",
    },
    en: {
      name: "Heat transfer vinyl",
      what: "Heat transfer vinyl is cut with a plotter into the exact shape of the design — letter by letter, shape by shape — then pressed onto the fabric with heat. It's the most efficient technique for names, numbers, short phrases, and simple single-shape designs in one-off or small-batch orders, since it doesn't need the production minimums screen printing does. The finish has a slight raised texture and very saturated solid colors.",
      durability:
        "It lasts a long time if you avoid high dryer heat and wash the piece inside out; with normal wear and washing it doesn't peel or crack. It's not the right technique for photographs or heavily gradiented designs.",
    },
  },
  {
    key: "dtf",
    slug: { es: "dtf", en: "dtf" },
    es: {
      name: "DTF",
      what: "DTF (Direct to Film) imprime el diseño en una película especial, le aplica un polvo adhesivo y lo transfiere a la prenda con calor. A diferencia del sublimado, funciona en cualquier tipo de tela — algodón, poliéster, mezclas, colores oscuros — sin perder fidelidad de color ni detalle fotográfico, y es rentable incluso para una sola pieza. Es, hoy, la técnica más versátil para diseños a todo color sobre cualquier material.",
      durability:
        "El acabado tiene un tacto suave, más parecido a la tela que al vinil, y resiste lavadas normales sin agrietarse. Se recomienda lavar al revés y evitar planchar directo sobre el diseño.",
    },
    en: {
      name: "DTF",
      what: "DTF (Direct to Film) prints the design onto a special film, applies an adhesive powder, then transfers it onto the piece with heat. Unlike sublimation, it works on any fabric type — cotton, polyester, blends, dark colors — without losing color accuracy or photographic detail, and it's cost-effective even for a single piece. It's currently the most versatile technique for full-color designs on any material.",
      durability:
        "The finish has a soft hand-feel, closer to fabric than to vinyl, and holds up to normal washing without cracking. Wash inside out and avoid ironing directly over the design.",
    },
  },
  {
    key: "dtf-uv",
    slug: { es: "dtf-uv", en: "uv-dtf" },
    es: {
      name: "DTF UV",
      what: "DTF UV usa tinta que se cura con luz UV en vez de calor, lo que la hace apta para superficies rígidas además de tela: metal, acrílico, vidrio, madera. Es la técnica indicada cuando el diseño necesita ir sobre un material que no acepta sublimado ni estampado, o para detalles tipo calcomanía sobre una pieza ya terminada.",
      durability:
        "Es resistente al agua, al sol y a la fricción diaria sin decolorarse rápido — por eso funciona bien en accesorios y piezas que van a estar expuestos a la intemperie.",
    },
    en: {
      name: "UV DTF",
      what: "UV DTF uses ink that cures under UV light instead of heat, which makes it suitable for rigid surfaces as well as fabric: metal, acrylic, glass, wood. It's the technique of choice when a design needs to go on a material that can't take sublimation or screen printing, or for sticker-style accents on an already-finished piece.",
      durability:
        "It resists water, sun, and daily friction without fading quickly — which is why it holds up well on accessories and pieces that live outdoors.",
    },
  },
  {
    key: "vinil-puff",
    slug: { es: "vinil-puff", en: "puff-vinyl" },
    es: {
      name: "Vinil puff",
      what: "El vinil puff es un vinil textil que, al aplicarse con calor, se expande y queda en relieve 3D — se ve y se siente levantado de la tela, no plano. Funciona mejor en tipografía gruesa, logos simples y diseños tipo varsity/retro, donde el efecto 3D es parte del diseño. No es apto para diseños muy finos ni fotografías.",
      durability:
        "Mantiene su relieve con uso y lavado normal; se recomienda no aplanarlo con plancha ni secarlo a temperatura alta, porque el relieve es justamente lo que se está cuidando.",
    },
    en: {
      name: "Puff vinyl",
      what: "Puff vinyl is a heat transfer vinyl that expands when heat is applied, coming out raised in 3D instead of flat against the fabric. It works best on bold lettering, simple logos, and varsity/retro-style designs, where the 3D effect is part of the look. It's not suited to fine detail or photographic designs.",
      durability:
        "It keeps its raised texture with normal wear and washing; avoid ironing directly on it or high dryer heat, since the raised texture is exactly what you're protecting.",
    },
  },
  {
    key: "bordado",
    slug: { es: "bordado", en: "embroidery" },
    es: {
      name: "Bordado",
      what: "El bordado teje el diseño con hilo directamente en la tela, con una máquina que sigue un patrón digitalizado punto por punto. Es la técnica más duradera de todas — no se agrieta, no se despinta, no se despega, porque no hay tinta: es hilo cosido en la prenda. Es ideal para logos, iniciales y diseños pequeños con pocos colores; no es la técnica indicada para fotografías ni para muchos degradados, y funciona mejor sobre telas con más cuerpo que sobre tela muy delgada.",
      durability:
        "Prácticamente no requiere cuidados especiales: dura literalmente lo que dura la prenda, lavada normal tras lavada normal, sin perder definición.",
    },
    en: {
      name: "Embroidery",
      what: "Embroidery stitches the design directly into the fabric with thread, following a digitized pattern point by point on a machine. It's the most durable technique of all — there's no ink to crack, fade, or peel, because it's thread sewn into the piece. It's ideal for logos, initials, and small, low-color-count designs; it's not suited to photographs or heavy gradients, and it works better on sturdier fabric than on very thin material.",
      durability:
        "It needs essentially no special care: it lasts as long as the piece does, wash after wash, without losing definition.",
    },
  },
  {
    key: "intervenciones-artisticas",
    slug: { es: "intervenciones-artisticas", en: "artistic-interventions" },
    es: {
      name: "Intervenciones artísticas",
      what: "Las intervenciones artísticas son el nivel más personalizado de todos: no es una sola técnica industrial sino terminados hechos a mano sobre la pieza — estoperoles (remaches metálicos) colocados uno por uno para un acabado más rockero, pintura acrílica aplicada directo sobre la tela para un diseño verdaderamente único, dijes cosidos a mano, o parches aplicados sobre la prenda. Normalmente se combinan con otra técnica base (por ejemplo un estampado o un sublimado con detalles pintados a mano encima), y son la forma más literal de que \"cada pieza cuente algo\": ninguna sale exactamente igual a la otra.",
      durability:
        "Los estoperoles y los parches aguantan lavado normal sin soltarse si quedan bien fijados; la pintura acrílica textil, aplicada y curada correctamente, no se agrieta con el uso diario, pero se recomienda lavar la prenda al revés y evitar tallar directo sobre el área pintada.",
    },
    en: {
      name: "Artistic interventions",
      what: "Artistic interventions are the most personalized tier of all — not a single industrial technique, but hand-finished details added to the piece: studs set one by one for an edgier finish, acrylic paint applied directly onto the fabric for a genuinely one-off design, hand-sewn charms, or patches applied onto the piece. They're usually layered on top of a base technique (a screen-printed or sublimated piece with hand-painted details added, for example), and they're the most literal version of \"every piece says something\" — no two ever come out exactly alike.",
      durability:
        "Studs and patches hold up to normal washing if properly set; textile acrylic paint, applied and cured correctly, doesn't crack with daily wear, but wash the piece inside out and avoid scrubbing directly over the painted area.",
    },
  },
];

export const PRODUCTS: Product[] = [
  {
    key: "playera",
    slug: { es: "playeras", en: "t-shirts" },
    brand: "Vibra Sagrada",
    brandPath: "/tienda",
    es: {
      name: "Playeras personalizadas",
      intro:
        "Playeras 100% personalizadas: tú traes la idea (un nombre, una frase, un diseño propio) y elegimos contigo la técnica que mejor le queda, según el tipo de diseño y el efecto que buscas.",
    },
    en: {
      name: "Custom t-shirts",
      intro:
        "Fully custom t-shirts: you bring the idea (a name, a phrase, your own design) and we help you pick the technique that fits it best, based on the kind of design and the effect you're after.",
    },
  },
  {
    key: "tote",
    slug: { es: "totes", en: "tote-bags" },
    brand: "Vibra Sagrada",
    brandPath: "/tienda",
    es: {
      name: "Totes personalizados",
      intro:
        "Totes (tote bags) de lona personalizados a tu medida, con diseño propio, nombre o frase — pensados para durar y para usarse todos los días, no para quedarse guardados.",
    },
    en: {
      name: "Custom tote bags",
      intro:
        "Custom canvas tote bags, made with your own design, name, or phrase — built to be used every day, not to sit in a drawer.",
    },
  },
  {
    key: "taza",
    slug: { es: "tazas", en: "mugs" },
    brand: "Vibra Sagrada",
    brandPath: "/tienda",
    es: {
      name: "Tazas personalizadas",
      intro:
        "Tazas de cerámica personalizadas con tu diseño, foto o frase — el sublimado es la técnica estándar de la industria para tazas porque se incrusta en el recubrimiento cerámico y no se despinta con el lavado diario.",
    },
    en: {
      name: "Custom mugs",
      intro:
        "Custom ceramic mugs with your design, photo, or phrase — sublimation is the industry-standard technique for mugs because it bonds into the ceramic coating and doesn't fade with everyday washing.",
    },
  },
  {
    key: "tag",
    slug: { es: "tags", en: "tags" },
    brand: "Barks & Paws",
    brandPath: "/barks-and-paws",
    es: {
      name: "Tags/placas para perro",
      intro:
        "Tags metálicos personalizados para el collar de tu mascota, con su nombre y tus datos de contacto grabados — pensados para aguantar la calle, el agua y el uso diario sin despintarse.",
    },
    en: {
      name: "Dog tags",
      intro:
        "Custom metal tags for your pet's collar, with their name and your contact info — built to handle the outdoors, water, and everyday wear without fading.",
    },
  },
  {
    key: "bandana",
    slug: { es: "bandanas", en: "bandanas" },
    brand: "Barks & Paws",
    brandPath: "/barks-and-paws",
    es: {
      name: "Bandanas para mascota",
      intro:
        "Bandanas personalizadas para perro o gato, con el diseño, nombre o frase que quieras — de tela de poliéster, pensada específicamente para que el sublimado se vea a todo color y aguante lavadas.",
    },
    en: {
      name: "Pet bandanas",
      intro:
        "Custom bandanas for dogs or cats, with whatever design, name, or phrase you want — made from polyester fabric, chosen specifically so sublimation prints in full color and holds up to washing.",
    },
  },
];

function howToOrderFaq(locale: Locale, brandPath: string): ComboFaq {
  if (locale === "es") {
    return {
      q: "¿Cómo pido una pieza con esta técnica?",
      a:
        brandPath === "/barks-and-paws"
          ? "Escríbenos por WhatsApp con el diseño o la idea que tienes en mente y te confirmamos técnica, tiempo y precio antes de producir."
          : "Escríbenos por WhatsApp con tu diseño o idea, o pide directo en la tienda en línea si tu producto ya está en catálogo — te confirmamos técnica, tiempo y precio antes de producir.",
    };
  }
  return {
    q: "How do I order a piece with this technique?",
    a:
      brandPath === "/barks-and-paws"
        ? "Message us on WhatsApp with your design or idea and we'll confirm the technique, timeline, and price before producing it."
        : "Message us on WhatsApp with your design or idea, or order directly from the online shop if your product is already in the catalog — we'll confirm technique, timeline, and price before producing it.",
  };
}

export const COMBOS: Combo[] = [
  // ---- Playera (8 técnicas) ----
  {
    productKey: "playera",
    techniqueKey: "sublimado",
    es: {
      title: "Playeras sublimadas personalizadas",
      description:
        "Playeras personalizadas con sublimado: diseño a todo color y degradados sin límite, incrustado en la tela de poliéster, sin que se agriete ni se despinte.",
      h1: "Playeras personalizadas con sublimado",
      intro:
        "Si tu diseño tiene fotografías, degradados o muchos colores, el sublimado es la técnica que mejor lo va a reproducir en una playera: el color queda incrustado en la tela, no encima, así que se ve exactamente como lo imaginaste y no se siente como una calcomanía pegada. Funciona mejor en playeras con buen contenido de poliéster — si tu diseño es a todo color y quieres que cubra una zona grande de la playera, esta es la técnica indicada.",
      faqs: [
        {
          q: "¿El sublimado funciona en cualquier playera?",
          a: "Necesita tela con contenido de poliéster para que la tinta se fije. Si tu playera es de algodón 100%, te recomendamos DTF, que sí funciona en cualquier tela.",
        },
        {
          q: "¿Se puede hacer una sola playera?",
          a: "Sí — el sublimado no tiene mínimo de producción como el estampado.",
        },
        howToOrderFaq("es", "/tienda"),
      ],
    },
    en: {
      title: "Custom sublimated t-shirts",
      description:
        "Custom sublimated t-shirts: full-color designs and unlimited gradients, bonded into the polyester fabric, without cracking or fading.",
      h1: "Custom t-shirts with sublimation",
      intro:
        "If your design has photographs, gradients, or many colors, sublimation is the technique that will reproduce it best on a t-shirt: the color bonds into the fabric instead of sitting on top, so it looks exactly like you imagined and doesn't feel like a sticker. It works best on t-shirts with a good polyester content — if your design is full color and covers a large area of the shirt, this is the technique to pick.",
      faqs: [
        {
          q: "Does sublimation work on any t-shirt?",
          a: "It needs fabric with polyester content for the ink to bond. If your t-shirt is 100% cotton, we recommend DTF, which works on any fabric.",
        },
        {
          q: "Can I order just one t-shirt?",
          a: "Yes — sublimation has no production minimum the way screen printing does.",
        },
        howToOrderFaq("en", "/tienda"),
      ],
    },
  },
  {
    productKey: "playera",
    techniqueKey: "estampado",
    es: {
      title: "Playeras estampadas personalizadas",
      description:
        "Playeras con estampado (serigrafía): la técnica clásica para logos y diseños de colores sólidos, ideal si vas a pedir varias piezas iguales.",
      h1: "Playeras personalizadas con estampado",
      intro:
        "El estampado es la técnica indicada cuando tu diseño es de colores sólidos y pocas tintas — un logo, una tipografía, una ilustración simple — y especialmente cuando quieres el mismo diseño en varias playeras (eventos, equipos, negocios). El relieve ligero de la tinta sobre la tela le da un acabado clásico que no cambia con los años.",
      faqs: [
        {
          q: "¿El estampado sirve para una sola playera?",
          a: "Se puede, pero rinde más (en precio) cuando se produce el mismo diseño en cantidad, porque cada color necesita su propia malla preparada antes de imprimir.",
        },
        {
          q: "¿Puedo meter una fotografía en el estampado?",
          a: "No es la técnica ideal para fotos o degradados — para eso te conviene sublimado o DTF.",
        },
        howToOrderFaq("es", "/tienda"),
      ],
    },
    en: {
      title: "Custom screen-printed t-shirts",
      description:
        "Screen-printed custom t-shirts: the classic technique for logos and solid-color designs, ideal when you're ordering several matching pieces.",
      h1: "Custom t-shirts with screen printing",
      intro:
        "Screen printing is the technique to pick when your design uses solid colors and just a few inks — a logo, a typography piece, a simple illustration — and especially when you want the same design on several t-shirts (events, teams, businesses). The slight raised texture of the ink on the fabric gives it a classic finish that doesn't change over the years.",
      faqs: [
        {
          q: "Does screen printing work for just one t-shirt?",
          a: "It can, but it's more cost-effective when the same design is produced in volume, since each color needs its own screen prepared before printing.",
        },
        {
          q: "Can a photograph be screen printed?",
          a: "It's not the ideal technique for photos or gradients — sublimation or DTF are a better fit for that.",
        },
        howToOrderFaq("en", "/tienda"),
      ],
    },
  },
  {
    productKey: "playera",
    techniqueKey: "vinil-textil",
    es: {
      title: "Playeras con vinil textil personalizado",
      description:
        "Playeras personalizadas con vinil textil: ideal para nombres, números y frases cortas en una sola pieza, sin mínimo de producción.",
      h1: "Playeras personalizadas con vinil textil",
      intro:
        "Si lo que quieres es un nombre, un número, una frase corta o una forma simple sobre una playera — y solo necesitas una pieza o unas cuantas — el vinil textil es la opción más eficiente: se corta a la medida exacta del diseño y se fija con calor, sin necesidad de mínimos de producción como el estampado.",
      faqs: [
        {
          q: "¿Puedo pedir solo una playera con vinil?",
          a: "Sí, es justo para eso que existe esta técnica — no tiene mínimo de producción.",
        },
        {
          q: "¿Aguanta la secadora?",
          a: "Mejor evitar la secadora a temperatura alta por tiempos largos; lavada y secada al aire o a temperatura baja, dura mucho tiempo sin despegarse.",
        },
        howToOrderFaq("es", "/tienda"),
      ],
    },
    en: {
      title: "Custom t-shirts with heat transfer vinyl",
      description:
        "Custom t-shirts with heat transfer vinyl: ideal for names, numbers, and short phrases on a single piece, with no production minimum.",
      h1: "Custom t-shirts with heat transfer vinyl",
      intro:
        "If what you want is a name, a number, a short phrase, or a simple shape on a t-shirt — and you only need one piece or just a few — heat transfer vinyl is the most efficient option: it's cut to the exact shape of the design and pressed on with heat, with no production minimum the way screen printing has.",
      faqs: [
        {
          q: "Can I order just one t-shirt with vinyl?",
          a: "Yes, that's exactly what this technique is for — it has no production minimum.",
        },
        {
          q: "Can it go in the dryer?",
          a: "Best to avoid high dryer heat for long stretches; washed and air-dried or dried on low, it lasts a long time without peeling.",
        },
        howToOrderFaq("en", "/tienda"),
      ],
    },
  },
  {
    productKey: "playera",
    techniqueKey: "dtf",
    es: {
      title: "Playeras con DTF personalizado",
      description:
        "Playeras personalizadas con DTF: diseño a todo color sobre cualquier tipo de tela, incluido algodón 100%, sin mínimo de producción.",
      h1: "Playeras personalizadas con DTF",
      intro:
        "DTF es la opción cuando quieres un diseño a todo color o fotográfico pero tu playera es de algodón (donde el sublimado no funciona): el diseño se imprime en película y se transfiere con calor y un adhesivo, así que no depende del material de la tela. Es rentable incluso para una sola pieza, y es nuestra técnica más versátil para colores oscuros.",
      faqs: [
        {
          q: "¿DTF funciona en playeras de algodón?",
          a: "Sí — a diferencia del sublimado, DTF funciona en cualquier tela, incluido algodón 100% y colores oscuros.",
        },
        {
          q: "¿DTF o sublimado para mi diseño?",
          a: "Si tu playera es de poliéster, el sublimado suele verse y sentirse mejor; si es de algodón o un color oscuro, DTF es la opción.",
        },
        howToOrderFaq("es", "/tienda"),
      ],
    },
    en: {
      title: "Custom t-shirts with DTF",
      description:
        "Custom DTF t-shirts: full-color designs on any fabric type, including 100% cotton, with no production minimum.",
      h1: "Custom t-shirts with DTF",
      intro:
        "DTF is the option when you want a full-color or photographic design but your t-shirt is cotton (where sublimation doesn't work): the design is printed onto film and transferred with heat and an adhesive, so it doesn't depend on the fabric's material. It's cost-effective even for a single piece, and it's our most versatile technique for dark colors.",
      faqs: [
        {
          q: "Does DTF work on cotton t-shirts?",
          a: "Yes — unlike sublimation, DTF works on any fabric, including 100% cotton and dark colors.",
        },
        {
          q: "DTF or sublimation for my design?",
          a: "If your t-shirt is polyester, sublimation usually looks and feels better; if it's cotton or a dark color, DTF is the one.",
        },
        howToOrderFaq("en", "/tienda"),
      ],
    },
  },
  {
    productKey: "playera",
    techniqueKey: "dtf-uv",
    es: {
      title: "Playeras con detalles en DTF UV",
      description:
        "Playeras personalizadas con acentos en DTF UV: acabado tipo calcomanía resistente al agua y al sol, para detalles sobre una pieza ya terminada.",
      h1: "Playeras personalizadas con DTF UV",
      intro:
        "El DTF UV en playeras se usa normalmente como un detalle extra sobre una pieza ya resuelta con otra técnica base — un acento tipo calcomanía, resistente al agua y a la fricción, en vez de ser la técnica principal del diseño completo. Es buena opción cuando quieres un elemento específico muy duradero sin pasar toda la playera por otro proceso.",
      faqs: [
        {
          q: "¿El DTF UV es la técnica principal de la playera?",
          a: "Normalmente se usa como detalle o acento sobre una técnica base, no para el diseño completo — para eso recomendamos sublimado o DTF normal.",
        },
        {
          q: "¿Aguanta bien el lavado?",
          a: "Sí, es resistente al agua y a la fricción diaria sin decolorarse rápido.",
        },
        howToOrderFaq("es", "/tienda"),
      ],
    },
    en: {
      title: "T-shirts with UV DTF accents",
      description:
        "Custom t-shirts with UV DTF accents: a sticker-style finish that resists water and sun, for details added onto an already-finished piece.",
      h1: "Custom t-shirts with UV DTF",
      intro:
        "UV DTF on t-shirts is typically used as an extra detail on top of a piece already finished with another base technique — a sticker-style accent, resistant to water and friction, rather than the main technique for the entire design. It's a good option when you want one specific, very durable element without running the whole t-shirt through another process.",
      faqs: [
        {
          q: "Is UV DTF the main technique for the t-shirt?",
          a: "It's usually used as an accent on top of a base technique, not for the full design — for that we recommend sublimation or regular DTF.",
        },
        {
          q: "Does it hold up to washing?",
          a: "Yes, it resists water and daily friction without fading quickly.",
        },
        howToOrderFaq("en", "/tienda"),
      ],
    },
  },
  {
    productKey: "playera",
    techniqueKey: "vinil-puff",
    es: {
      title: "Playeras con vinil puff (relieve 3D)",
      description:
        "Playeras personalizadas con vinil puff: tipografía y logos con relieve 3D, acabado tipo varsity/retro.",
      h1: "Playeras personalizadas con vinil puff",
      intro:
        "Si buscas un acabado con relieve, como en las playeras estilo varsity o retro, el vinil puff es la técnica: se aplica como un vinil normal pero se expande con el calor y queda levantado de la tela. Funciona mejor en tipografía gruesa y logos simples — no es la técnica para diseños finos o fotográficos.",
      faqs: [
        {
          q: "¿Sirve para cualquier diseño?",
          a: "Funciona mejor en tipografía gruesa, números y logos simples; no es apto para fotografías ni detalles muy finos.",
        },
        {
          q: "¿Se aplana con el tiempo?",
          a: "Mantiene su relieve con uso y lavado normal si evitas planchar directo sobre él o secarlo a temperatura muy alta.",
        },
        howToOrderFaq("es", "/tienda"),
      ],
    },
    en: {
      title: "T-shirts with puff vinyl (3D texture)",
      description:
        "Custom t-shirts with puff vinyl: typography and logos with a raised 3D texture, varsity/retro-style finish.",
      h1: "Custom t-shirts with puff vinyl",
      intro:
        "If you're after a raised finish, like on varsity or retro-style t-shirts, puff vinyl is the technique: it's applied like regular vinyl but expands with heat and comes out raised off the fabric. It works best on bold typography and simple logos — it's not the technique for fine detail or photographic designs.",
      faqs: [
        {
          q: "Does it work for any design?",
          a: "It works best on bold typography, numbers, and simple logos; it's not suited to photographs or very fine detail.",
        },
        {
          q: "Does it flatten over time?",
          a: "It keeps its raised texture with normal wear and washing as long as you avoid ironing directly on it or very high dryer heat.",
        },
        howToOrderFaq("en", "/tienda"),
      ],
    },
  },
  {
    productKey: "playera",
    techniqueKey: "bordado",
    es: {
      title: "Playeras bordadas personalizadas",
      description:
        "Playeras con bordado personalizado: la técnica más duradera de todas, ideal para logos e iniciales.",
      h1: "Playeras personalizadas con bordado",
      intro:
        "El bordado es la técnica más duradera que ofrecemos: el diseño queda tejido con hilo, no impreso, así que no se agrieta ni se despinta con el tiempo. Funciona mejor en logos, iniciales y diseños pequeños con pocos colores, y mejor sobre telas con más cuerpo que sobre una playera muy delgada.",
      faqs: [
        {
          q: "¿El bordado sirve para fotografías o diseños detallados?",
          a: "No — el bordado es para logos, iniciales y formas simples con pocos colores, no para fotografías ni degradados.",
        },
        {
          q: "¿Necesita cuidados especiales?",
          a: "Prácticamente ninguno: dura lo que dura la prenda, lavada tras lavada, sin perder definición.",
        },
        howToOrderFaq("es", "/tienda"),
      ],
    },
    en: {
      title: "Custom embroidered t-shirts",
      description:
        "Custom embroidered t-shirts: the most durable technique we offer, ideal for logos and initials.",
      h1: "Custom t-shirts with embroidery",
      intro:
        "Embroidery is the most durable technique we offer: the design is woven in with thread, not printed, so it doesn't crack or fade over time. It works best on logos, initials, and small, low-color-count designs, and better on sturdier fabric than on a very thin t-shirt.",
      faqs: [
        {
          q: "Does embroidery work for photos or detailed designs?",
          a: "No — embroidery is for logos, initials, and simple shapes with a handful of colors, not for photographs or gradients.",
        },
        {
          q: "Does it need special care?",
          a: "Practically none: it lasts as long as the garment does, wash after wash, without losing definition.",
        },
        howToOrderFaq("en", "/tienda"),
      ],
    },
  },
  {
    productKey: "playera",
    techniqueKey: "intervenciones-artisticas",
    es: {
      title: "Playeras con intervenciones artísticas",
      description:
        "Playeras con estoperoles, pintura acrílica, dijes cosidos o parches: la pieza más única de todas, hecha a mano.",
      h1: "Playeras con intervenciones artísticas",
      intro:
        "Esta es la opción cuando quieres que tu playera sea verdaderamente irrepetible: estoperoles colocados a mano, pintura acrílica directo sobre la tela, dijes cosidos o parches, generalmente sobre una playera ya resuelta con otra técnica base (un estampado o un sublimado). Es el nivel más personalizado que ofrecemos — cada pieza queda distinta a la otra.",
      faqs: [
        {
          q: "¿Esto reemplaza la técnica base del diseño?",
          a: "No, normalmente se combina con otra técnica (estampado, sublimado, DTF) que resuelve el diseño principal, y la intervención artística se agrega encima como terminado.",
        },
        {
          q: "¿Se puede lavar una playera con estoperoles o pintura?",
          a: "Sí, con cuidados normales — lavar al revés y evitar tallar directo sobre el área pintada o los estoperoles.",
        },
        howToOrderFaq("es", "/tienda"),
      ],
    },
    en: {
      title: "T-shirts with artistic interventions",
      description:
        "T-shirts with studs, acrylic paint, sewn charms, or patches: the most one-of-a-kind piece of all, made by hand.",
      h1: "T-shirts with artistic interventions",
      intro:
        "This is the option when you want your t-shirt to be truly one of a kind: hand-set studs, acrylic paint directly on the fabric, sewn-on charms, or patches, usually added on top of a t-shirt already finished with another base technique (screen printing or sublimation). It's the most personalized tier we offer — every piece comes out different from the next.",
      faqs: [
        {
          q: "Does this replace the base technique for the design?",
          a: "No, it's usually combined with another technique (screen printing, sublimation, DTF) that handles the main design, with the artistic intervention added on top as a finishing touch.",
        },
        {
          q: "Can a t-shirt with studs or paint be washed?",
          a: "Yes, with normal care — wash inside out and avoid scrubbing directly over the painted area or the studs.",
        },
        howToOrderFaq("en", "/tienda"),
      ],
    },
  },
  // ---- Tote (8 técnicas) ----
  {
    productKey: "tote",
    techniqueKey: "sublimado",
    es: {
      title: "Totes sublimados personalizados",
      description:
        "Totes personalizados con sublimado: diseño a todo color incrustado en la tela, sin que se agriete ni se despinte con el uso diario.",
      h1: "Totes personalizados con sublimado",
      intro:
        "En un tote, el sublimado es ideal cuando quieres que el diseño cubra una superficie grande a todo color — una ilustración, una fotografía, un patrón repetido — sin que se sienta como algo pegado encima de la tela. Funciona en totes de lona con contenido de poliéster; en algodón 100% no se fija.",
      faqs: [
        {
          q: "¿Todos los totes aceptan sublimado?",
          a: "Necesitan tela con contenido de poliéster. Si tu tote es de algodón 100%, te recomendamos DTF.",
        },
        {
          q: "¿Puedo pedir un solo tote?",
          a: "Sí, el sublimado no tiene mínimo de producción.",
        },
        howToOrderFaq("es", "/tienda"),
      ],
    },
    en: {
      title: "Custom sublimated tote bags",
      description:
        "Custom sublimated tote bags: full-color design bonded into the fabric, without cracking or fading with everyday use.",
      h1: "Custom tote bags with sublimation",
      intro:
        "On a tote, sublimation is ideal when you want the design to cover a large surface in full color — an illustration, a photograph, a repeated pattern — without it feeling like something stuck on top of the fabric. It works on canvas totes with polyester content; it won't bond on 100% cotton.",
      faqs: [
        {
          q: "Do all totes accept sublimation?",
          a: "They need fabric with polyester content. If your tote is 100% cotton, we recommend DTF.",
        },
        {
          q: "Can I order just one tote?",
          a: "Yes, sublimation has no production minimum.",
        },
        howToOrderFaq("en", "/tienda"),
      ],
    },
  },
  {
    productKey: "tote",
    techniqueKey: "estampado",
    es: {
      title: "Totes estampados personalizados",
      description:
        "Totes con estampado (serigrafía): ideal para logos y diseños de colores sólidos, especialmente en cantidad.",
      h1: "Totes personalizados con estampado",
      intro:
        "El estampado en totes funciona especialmente bien para logos de marca, frases cortas o ilustraciones de pocos colores — y rinde más cuando pides el mismo diseño en varias piezas (eventos, negocios, regalos corporativos). El acabado con relieve ligero envejece bien con el uso.",
      faqs: [
        {
          q: "¿Conviene el estampado para un solo tote?",
          a: "Se puede, pero el precio rinde mejor cuando se produce el mismo diseño en cantidad.",
        },
        {
          q: "¿Puedo poner una foto en el estampado?",
          a: "No es la técnica ideal para fotos — para eso conviene sublimado o DTF.",
        },
        howToOrderFaq("es", "/tienda"),
      ],
    },
    en: {
      title: "Custom screen-printed tote bags",
      description:
        "Screen-printed custom tote bags: ideal for logos and solid-color designs, especially in volume.",
      h1: "Custom tote bags with screen printing",
      intro:
        "Screen printing on totes works especially well for brand logos, short phrases, or low-color illustrations — and it's more cost-effective when you order the same design on several pieces (events, businesses, corporate gifts). The slightly raised finish ages well with use.",
      faqs: [
        {
          q: "Is screen printing worth it for just one tote?",
          a: "It can be done, but the price is better when the same design is produced in volume.",
        },
        {
          q: "Can a photo be screen printed?",
          a: "It's not the ideal technique for photos — sublimation or DTF are a better fit for that.",
        },
        howToOrderFaq("en", "/tienda"),
      ],
    },
  },
  {
    productKey: "tote",
    techniqueKey: "vinil-textil",
    es: {
      title: "Totes con vinil textil personalizado",
      description:
        "Totes personalizados con vinil textil: ideal para nombres, frases cortas y formas simples en una sola pieza.",
      h1: "Totes personalizados con vinil textil",
      intro:
        "Si quieres un nombre, una frase corta o un ícono simple sobre un tote — y solo necesitas una pieza — el vinil textil es la opción más directa: se corta a la medida exacta del diseño y se fija con calor, sin mínimos de producción.",
      faqs: [
        {
          q: "¿Puedo pedir solo un tote con vinil?",
          a: "Sí, es justo para eso que existe esta técnica.",
        },
        {
          q: "¿Se despega con el uso diario?",
          a: "No, si se cuida lavando la tela al revés y evitando secadora a temperatura alta por tiempos largos.",
        },
        howToOrderFaq("es", "/tienda"),
      ],
    },
    en: {
      title: "Custom tote bags with heat transfer vinyl",
      description:
        "Custom tote bags with heat transfer vinyl: ideal for names, short phrases, and simple shapes on a single piece.",
      h1: "Custom tote bags with heat transfer vinyl",
      intro:
        "If you want a name, a short phrase, or a simple icon on a tote — and you only need one piece — heat transfer vinyl is the most direct option: it's cut to the exact shape of the design and pressed on with heat, with no production minimums.",
      faqs: [
        {
          q: "Can I order just one tote with vinyl?",
          a: "Yes, that's exactly what this technique is for.",
        },
        {
          q: "Does it peel off with everyday use?",
          a: "No, as long as it's cared for by washing inside out and avoiding high dryer heat for long stretches.",
        },
        howToOrderFaq("en", "/tienda"),
      ],
    },
  },
  {
    productKey: "tote",
    techniqueKey: "dtf",
    es: {
      title: "Totes con DTF personalizado",
      description:
        "Totes personalizados con DTF: diseño a todo color sobre cualquier tela, incluido algodón, sin mínimo de producción.",
      h1: "Totes personalizados con DTF",
      intro:
        "DTF en totes es la opción cuando tu tote es de algodón o un color oscuro (donde el sublimado no funciona) pero igual quieres un diseño a todo color o fotográfico. Se imprime en película y se transfiere con calor, así que no depende del material de la tela.",
      faqs: [
        {
          q: "¿DTF funciona en totes de algodón?",
          a: "Sí — a diferencia del sublimado, DTF funciona en cualquier tela, incluido algodón 100%.",
        },
        {
          q: "¿DTF o sublimado para mi tote?",
          a: "Si es de poliéster, el sublimado suele verse mejor; si es de algodón o un color oscuro, DTF es la opción.",
        },
        howToOrderFaq("es", "/tienda"),
      ],
    },
    en: {
      title: "Custom tote bags with DTF",
      description:
        "Custom DTF tote bags: full-color designs on any fabric, including cotton, with no production minimum.",
      h1: "Custom tote bags with DTF",
      intro:
        "DTF on totes is the option when your tote is cotton or a dark color (where sublimation doesn't work) but you still want a full-color or photographic design. It's printed onto film and transferred with heat, so it doesn't depend on the fabric's material.",
      faqs: [
        {
          q: "Does DTF work on cotton totes?",
          a: "Yes — unlike sublimation, DTF works on any fabric, including 100% cotton.",
        },
        {
          q: "DTF or sublimation for my tote?",
          a: "If it's polyester, sublimation usually looks better; if it's cotton or a dark color, DTF is the one.",
        },
        howToOrderFaq("en", "/tienda"),
      ],
    },
  },
  {
    productKey: "tote",
    techniqueKey: "dtf-uv",
    es: {
      title: "Totes con detalles en DTF UV",
      description:
        "Totes personalizados con acentos en DTF UV: acabado tipo calcomanía resistente al agua, para detalles sobre una pieza ya terminada.",
      h1: "Totes personalizados con DTF UV",
      intro:
        "En totes, el DTF UV se usa normalmente como un detalle adicional sobre un diseño ya resuelto con otra técnica — un acento resistente al agua y a la fricción diaria, en vez de ser la técnica de todo el diseño.",
      faqs: [
        {
          q: "¿Es la técnica principal del tote?",
          a: "Normalmente va como acento sobre una técnica base, no para el diseño completo.",
        },
        {
          q: "¿Aguanta bien el uso diario?",
          a: "Sí, resiste agua, sol y fricción sin decolorarse rápido.",
        },
        howToOrderFaq("es", "/tienda"),
      ],
    },
    en: {
      title: "Tote bags with UV DTF accents",
      description:
        "Custom tote bags with UV DTF accents: a sticker-style finish that resists water, for details added onto an already-finished piece.",
      h1: "Custom tote bags with UV DTF",
      intro:
        "On totes, UV DTF is typically used as an extra detail on top of a design already handled by another technique — a water- and friction-resistant accent, rather than the technique for the whole design.",
      faqs: [
        {
          q: "Is it the main technique for the tote?",
          a: "It's usually an accent on top of a base technique, not for the full design.",
        },
        {
          q: "Does it hold up to everyday use?",
          a: "Yes, it resists water, sun, and friction without fading quickly.",
        },
        howToOrderFaq("en", "/tienda"),
      ],
    },
  },
  {
    productKey: "tote",
    techniqueKey: "vinil-puff",
    es: {
      title: "Totes con vinil puff (relieve 3D)",
      description:
        "Totes personalizados con vinil puff: tipografía y logos con relieve 3D sobre lona.",
      h1: "Totes personalizados con vinil puff",
      intro:
        "El vinil puff en un tote le da a la tipografía o al logo un relieve 3D que resalta sobre la lona, ideal para diseños gruesos y simples tipo varsity. No es la técnica para detalles finos ni fotografías.",
      faqs: [
        {
          q: "¿Sirve para cualquier diseño?",
          a: "Funciona mejor en tipografía gruesa y logos simples, no en fotografías ni detalles muy finos.",
        },
        {
          q: "¿El relieve se aplana con el tiempo?",
          a: "Se mantiene con uso y lavado normal si evitas plancharlo directo o secarlo a temperatura muy alta.",
        },
        howToOrderFaq("es", "/tienda"),
      ],
    },
    en: {
      title: "Tote bags with puff vinyl (3D texture)",
      description:
        "Custom tote bags with puff vinyl: typography and logos with a raised 3D texture on canvas.",
      h1: "Custom tote bags with puff vinyl",
      intro:
        "Puff vinyl on a tote gives typography or a logo a raised 3D texture that stands out against the canvas, ideal for bold, simple varsity-style designs. It's not the technique for fine detail or photographs.",
      faqs: [
        {
          q: "Does it work for any design?",
          a: "It works best on bold typography and simple logos, not on photographs or very fine detail.",
        },
        {
          q: "Does the texture flatten over time?",
          a: "It holds up with normal wear and washing as long as you avoid ironing directly on it or very high dryer heat.",
        },
        howToOrderFaq("en", "/tienda"),
      ],
    },
  },
  {
    productKey: "tote",
    techniqueKey: "bordado",
    es: {
      title: "Totes bordados personalizados",
      description:
        "Totes con bordado personalizado: la técnica más duradera, ideal sobre lona gruesa.",
      h1: "Totes personalizados con bordado",
      intro:
        "El bordado funciona particularmente bien en totes porque la lona tiene el cuerpo necesario para que el hilo se vea bien definido. Es la técnica más duradera que ofrecemos — ideal para un logo o iniciales que quieres que duren literalmente lo que dure el tote.",
      faqs: [
        {
          q: "¿El bordado sirve para diseños grandes o fotográficos?",
          a: "No — funciona mejor en logos, iniciales y diseños pequeños con pocos colores.",
        },
        {
          q: "¿Necesita cuidados especiales?",
          a: "Prácticamente ninguno: dura lo que dura el tote, sin perder definición.",
        },
        howToOrderFaq("es", "/tienda"),
      ],
    },
    en: {
      title: "Custom embroidered tote bags",
      description:
        "Custom embroidered tote bags: the most durable technique, ideal on heavy canvas.",
      h1: "Custom tote bags with embroidery",
      intro:
        "Embroidery works particularly well on totes because canvas has the body needed for the thread to stay well-defined. It's the most durable technique we offer — ideal for a logo or initials you want to last literally as long as the tote does.",
      faqs: [
        {
          q: "Does embroidery work for large or photographic designs?",
          a: "No — it works best on logos, initials, and small, low-color-count designs.",
        },
        {
          q: "Does it need special care?",
          a: "Practically none: it lasts as long as the tote does, without losing definition.",
        },
        howToOrderFaq("en", "/tienda"),
      ],
    },
  },
  {
    productKey: "tote",
    techniqueKey: "intervenciones-artisticas",
    es: {
      title: "Totes con intervenciones artísticas",
      description:
        "Totes con estoperoles, pintura acrílica, dijes cosidos o parches: la pieza más única de todas, hecha a mano.",
      h1: "Totes con intervenciones artísticas",
      intro:
        "En un tote, las intervenciones artísticas son la forma de llevar una pieza ya personalizada un paso más allá: estoperoles, pintura acrílica directo sobre la lona, dijes cosidos o parches, normalmente sobre un diseño ya resuelto con otra técnica base. Cada tote queda distinto a los demás.",
      faqs: [
        {
          q: "¿Esto reemplaza la técnica base del diseño?",
          a: "No, se combina con otra técnica (estampado, sublimado, DTF) para el diseño principal, y la intervención se agrega encima.",
        },
        {
          q: "¿Se puede lavar un tote con estoperoles o pintura?",
          a: "Sí, con cuidados normales — evitar tallar directo sobre el área pintada o los estoperoles.",
        },
        howToOrderFaq("es", "/tienda"),
      ],
    },
    en: {
      title: "Tote bags with artistic interventions",
      description:
        "Tote bags with studs, acrylic paint, sewn charms, or patches: the most one-of-a-kind piece of all, made by hand.",
      h1: "Tote bags with artistic interventions",
      intro:
        "On a tote, artistic interventions are a way to take an already-custom piece one step further: studs, acrylic paint directly on the canvas, sewn-on charms, or patches, usually added on top of a design already handled by another base technique. Every tote comes out different from the rest.",
      faqs: [
        {
          q: "Does this replace the base technique for the design?",
          a: "No, it's combined with another technique (screen printing, sublimation, DTF) for the main design, with the intervention added on top.",
        },
        {
          q: "Can a tote with studs or paint be washed?",
          a: "Yes, with normal care — avoid scrubbing directly over the painted area or the studs.",
        },
        howToOrderFaq("en", "/tienda"),
      ],
    },
  },
  // ---- Taza (solo sublimado) ----
  {
    productKey: "taza",
    techniqueKey: "sublimado",
    es: {
      title: "Tazas sublimadas personalizadas",
      description:
        "Tazas personalizadas con sublimado: diseño, foto o frase a todo color incrustado en el recubrimiento cerámico, apto para lavado diario.",
      h1: "Tazas personalizadas con sublimado",
      intro:
        "El sublimado es la técnica estándar para tazas porque el recubrimiento cerámico está hecho específicamente para que la tinta se incruste ahí con calor — el resultado es un diseño a todo color, con fotografías y degradados incluidos, que no se despinta lavado tras lavado.",
      faqs: [
        {
          q: "¿Por qué el sublimado y no otra técnica en tazas?",
          a: "Es la técnica hecha para la superficie cerámica recubierta de una taza — otras técnicas (vinil, bordado) no aplican sobre cerámica.",
        },
        {
          q: "¿Se puede lavar en lavavajillas?",
          a: "Se recomienda lavar a mano para que el diseño dure más tiempo con su color original.",
        },
        howToOrderFaq("es", "/tienda"),
      ],
    },
    en: {
      title: "Custom sublimated mugs",
      description:
        "Custom sublimated mugs: a full-color design, photo, or phrase bonded into the ceramic coating, safe for everyday washing.",
      h1: "Custom mugs with sublimation",
      intro:
        "Sublimation is the standard technique for mugs because the ceramic coating is made specifically for the ink to bond into it under heat — the result is a full-color design, photos and gradients included, that doesn't fade wash after wash.",
      faqs: [
        {
          q: "Why sublimation and not another technique on mugs?",
          a: "It's the technique made for a mug's coated ceramic surface — other techniques (vinyl, embroidery) don't apply to ceramic.",
        },
        {
          q: "Can it go in the dishwasher?",
          a: "Hand washing is recommended so the design keeps its original color longer.",
        },
        howToOrderFaq("en", "/tienda"),
      ],
    },
  },
  // ---- Tags de Barks & Paws (solo sublimado) ----
  {
    productKey: "tag",
    techniqueKey: "sublimado",
    es: {
      title: "Tags metálicos sublimados para perro",
      description:
        "Tags/placas metálicos personalizados para perro, sublimados con el nombre y datos de contacto de tu mascota — resistentes al agua y al uso diario.",
      h1: "Tags metálicos personalizados para perro",
      intro:
        "Los tags de Barks & Paws son de metal con un recubrimiento especial pensado para sublimado: el nombre de tu mascota y tus datos de contacto quedan incrustados en el recubrimiento, no pintados encima, así que aguantan agua, sol y el roce diario del collar sin despintarse.",
      faqs: [
        {
          q: "¿El sublimado se despinta con el agua o el sudor de la mascota?",
          a: "No, el diseño queda incrustado en el recubrimiento del metal, no es pintura encima — por eso aguanta el uso diario al aire libre.",
        },
        {
          q: "¿Puedo poner mis datos de contacto además del nombre?",
          a: "Sí, es justo el propósito del tag: nombre de tu mascota y tus datos de contacto para que la regresen si se pierde.",
        },
        howToOrderFaq("es", "/barks-and-paws"),
      ],
    },
    en: {
      title: "Sublimated metal dog tags",
      description:
        "Custom metal dog tags, sublimated with your pet's name and your contact info — water- and everyday-wear resistant.",
      h1: "Custom metal dog tags",
      intro:
        "Barks & Paws tags are metal with a special coating made for sublimation: your pet's name and your contact info bond into the coating, not painted on top, so they hold up to water, sun, and the daily rub of the collar without fading.",
      faqs: [
        {
          q: "Does sublimation fade from water or your pet's sweat?",
          a: "No, the design bonds into the metal's coating, it's not paint sitting on top — that's why it holds up to everyday outdoor use.",
        },
        {
          q: "Can I add my contact info along with the name?",
          a: "Yes, that's exactly the point of the tag: your pet's name and your contact info so they can be returned if lost.",
        },
        howToOrderFaq("en", "/barks-and-paws"),
      ],
    },
  },
  // ---- Bandanas de Barks & Paws (solo sublimado) ----
  {
    productKey: "bandana",
    techniqueKey: "sublimado",
    es: {
      title: "Bandanas sublimadas personalizadas para mascota",
      description:
        "Bandanas personalizadas para perro o gato, sublimadas a todo color sobre tela de poliéster — aguantan lavadas sin perder color.",
      h1: "Bandanas personalizadas para mascota",
      intro:
        "Las bandanas de Barks & Paws son de poliéster específicamente para que el sublimado se vea a todo color: patrones, nombres, frases o un diseño propio, incrustado en la tela en vez de impreso encima, para que aguante las lavadas que necesita una prenda que tu mascota usa todos los días.",
      faqs: [
        {
          q: "¿Por qué sublimado y no estampado en las bandanas?",
          a: "El sublimado permite diseños a todo color y degradados que el estampado no logra igual, y queda incrustado en la tela en vez de encima.",
        },
        {
          q: "¿Cómo se lava la bandana?",
          a: "Como cualquier pieza de poliéster: con agua fría, sin necesidad de cuidados especiales adicionales.",
        },
        howToOrderFaq("es", "/barks-and-paws"),
      ],
    },
    en: {
      title: "Custom sublimated pet bandanas",
      description:
        "Custom bandanas for dogs or cats, sublimated in full color onto polyester fabric — hold up to washing without fading.",
      h1: "Custom pet bandanas",
      intro:
        "Barks & Paws bandanas are made from polyester specifically so sublimation prints in full color: patterns, names, phrases, or your own design, bonded into the fabric instead of printed on top, so it holds up to the washing a piece your pet wears every day needs.",
      faqs: [
        {
          q: "Why sublimation and not screen printing on bandanas?",
          a: "Sublimation supports full-color designs and gradients that screen printing can't match the same way, and it bonds into the fabric instead of sitting on top.",
        },
        {
          q: "How do I wash the bandana?",
          a: "Like any polyester piece: cold water, no extra special care needed.",
        },
        howToOrderFaq("en", "/barks-and-paws"),
      ],
    },
  },
];

export function getTechnique(key: string): Technique | undefined {
  return TECHNIQUES.find((t) => t.key === key);
}

export function getProduct(key: string): Product | undefined {
  return PRODUCTS.find((p) => p.key === key);
}

export function getCombo(productKey: string, techniqueKey: string): Combo | undefined {
  return COMBOS.find((c) => c.productKey === productKey && c.techniqueKey === techniqueKey);
}

export function getComboBySlug(locale: Locale, productSlug: string, techniqueSlug: string) {
  const product = PRODUCTS.find((p) => p.slug[locale] === productSlug);
  const technique = TECHNIQUES.find((t) => t.slug[locale] === techniqueSlug);
  if (!product || !technique) return undefined;
  const combo = getCombo(product.key, technique.key);
  if (!combo) return undefined;
  return { product, technique, combo };
}

export function getAllComboParams(locale: Locale) {
  return COMBOS.map(({ productKey, techniqueKey }) => {
    const product = getProduct(productKey)!;
    const technique = getTechnique(techniqueKey)!;
    return {
      productSlug: product.slug[locale],
      techniqueSlug: technique.slug[locale],
    };
  });
}

// Construye las dos URLs (ES y EN) de un mismo combo producto×técnica, para
// el <link rel="alternate" hreflang> de generateMetadata y para el switch
// de idioma visible en la página — un solo lugar que sabe el slug de cada
// idioma, en vez de repetir la lógica en cada template de página.
export function getComboUrls(productKey: string, techniqueKey: string) {
  const product = getProduct(productKey)!;
  const technique = getTechnique(techniqueKey)!;
  return {
    es: `/aplicaciones/${product.slug.es}/${technique.slug.es}`,
    en: `/en/applications/${product.slug.en}/${technique.slug.en}`,
  };
}

// Técnicas disponibles para un producto dado, en el orden en que aparecen
// en TECHNIQUES — para armar el link interno "otras técnicas para este
// producto" dentro de cada página de combo y en el hub.
export function getCombosForProduct(productKey: string): Combo[] {
  return COMBOS.filter((c) => c.productKey === productKey);
}

// La misma técnica aplicada a otros productos, en el orden en que aparecen
// en PRODUCTS — para el link interno cruzado "esta técnica en otros
// productos" (p. ej. desde playera×bordado hacia tote×bordado). Antes del
// Sprint 1 solo existía el cruce inverso (getCombosForProduct); esto refuerza
// "bordado" (o cualquier técnica) como tema transversal entre productos, no
// solo dentro de un mismo producto.
export function getCombosForTechnique(techniqueKey: string): Combo[] {
  return COMBOS.filter((c) => c.techniqueKey === techniqueKey);
}
