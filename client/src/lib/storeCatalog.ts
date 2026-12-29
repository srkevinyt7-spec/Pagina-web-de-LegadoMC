export const TIP4SERV_STORE_URL = "https://legadomc.tip4serv.com";

export const storeCategories = [
  { key: "rangos-temporales", label: "Rangos temporales" },
  { key: "rangos-permanentes", label: "Rangos permanentes" },
  { key: "dinero", label: "Dinero" },
  { key: "protecciones", label: "Protecciones" },
  { key: "comandos", label: "Comandos" },
  { key: "spawners", label: "Spawners" },
] as const;

export type StoreCategoryKey = (typeof storeCategories)[number]["key"];
export type StoreProduct = { slug: string; name: string; price: string; category: StoreCategoryKey; note?: string };

export const storeProducts: StoreProduct[] = [
  { slug: "rango-aspirante-30-dias", name: "RANGO Aspirante", price: "$2.35", category: "rangos-temporales", note: "30 días" },
  { slug: "rango-discipulo-30-dias", name: "RANGO Discípulo", price: "$4.00", category: "rangos-temporales", note: "30 días" },
  { slug: "rango-heraldor-30-dias", name: "RANGO Heraldor", price: "$6.00", category: "rangos-temporales", note: "30 días" },
  { slug: "rango-guardian-30-dias", name: "RANGO Guardián", price: "$8.00", category: "rangos-temporales", note: "30 días" },
  { slug: "rango-centinela-30-dias", name: "RANGO Centinela", price: "$13.00", category: "rangos-temporales", note: "30 días" },
  { slug: "rango-precursor-30-dias", name: "RANGO Precursor", price: "$15.00", category: "rangos-temporales", note: "30 días" },
  { slug: "rango-ancestro-30-dias", name: "RANGO Ancestro", price: "$27.00", category: "rangos-temporales", note: "30 días" },
  { slug: "rango-aspirante", name: "RANGO Aspirante", price: "$3.00", category: "rangos-permanentes", note: "Permanente" },
  { slug: "rango-discipulo", name: "RANGO Discípulo", price: "$6.00", category: "rangos-permanentes", note: "Permanente" },
  { slug: "rango-heraldor", name: "RANGO Heraldor", price: "$10.00", category: "rangos-permanentes", note: "Permanente" },
  { slug: "rango-guardian", name: "RANGO Guardián", price: "$15.00", category: "rangos-permanentes", note: "Permanente" },
  { slug: "rango-centinela", name: "RANGO Centinela", price: "$20.00", category: "rangos-permanentes", note: "Permanente" },
  { slug: "rango-precursor", name: "RANGO Precursor", price: "$30.00", category: "rangos-permanentes", note: "Permanente" },
  { slug: "rango-ancestro", name: "RANGO Ancestro", price: "$45.00", category: "rangos-permanentes", note: "Permanente" },
  { slug: "100-000-de-dinero", name: "$100.000 de dinero", price: "$4.99", category: "dinero", note: "100K" },
  { slug: "250-000-de-dinero-1", name: "$250.000 de dinero", price: "$9.99", category: "dinero", note: "250K" },
  { slug: "500-000-de-dinero", name: "$500.000 de dinero", price: "$19.99", category: "dinero", note: "500K" },
  { slug: "1-000-000-de-dinero", name: "$1.000.000 de dinero", price: "$39.99", category: "dinero", note: "1M" },
  { slug: "proteccion-exclusiva-135x135", name: "Protección Exclusiva", price: "$14.99", category: "protecciones", note: "135×135" },
  { slug: "proteccion-maxima-200x200", name: "Protección Máxima", price: "$24.99", category: "protecciones", note: "200×200" },
  { slug: "condense-permanente", name: "/condense", price: "$5.00", category: "comandos", note: "Permanente" },
  { slug: "fly-30-dias", name: "/fly", price: "$5.00", category: "comandos", note: "30 días" },
  { slug: "hat-permanente", name: "/hat", price: "$4.50", category: "comandos", note: "Permanente" },
  { slug: "skull-permanente", name: "/skull", price: "$5.00", category: "comandos", note: "Permanente" },
  { slug: "invsee-permanente", name: "/invsee", price: "$6.50", category: "comandos", note: "Permanente" },
  { slug: "fly-permanente", name: "/fly", price: "$15.00", category: "comandos", note: "Permanente" },
  { slug: "spawner-de-esqueleto-x1", name: "Spawner de Esqueleto", price: "$2.99", category: "spawners", note: "×1" },
  { slug: "spawner-de-zombi-x1", name: "Spawner de Zombi", price: "$2.99", category: "spawners", note: "×1" },
  { slug: "spawner-de-creeper-x1", name: "Spawner de Creeper", price: "$4.99", category: "spawners", note: "×1" },
  { slug: "spawner-de-enderman-x1", name: "Spawner de Enderman", price: "$6.00", category: "spawners", note: "×1" },
  { slug: "spawner-de-blaze-x1", name: "Spawner de Blaze", price: "$7.99", category: "spawners", note: "×1" },
  { slug: "spawner-de-golem-de-hierro-x1", name: "Spawner de Golem de hierro", price: "$12.99", category: "spawners", note: "×1" },
  { slug: "pack-trio-elite", name: "Pack Trío Élite", price: "$20.00", category: "spawners", note: "Mega pack" },
];

export const storeProductUrl = (slug: string) => `${TIP4SERV_STORE_URL}/product/${slug}`;
