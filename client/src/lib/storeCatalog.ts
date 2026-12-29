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
  { slug: "rango-knight-30-dias", name: "RANGO Knight", price: "$2.99", category: "rangos-temporales", note: "30 días" },
  { slug: "rango-lord-30-dias", name: "RANGO Lord", price: "$5.99", category: "rangos-temporales", note: "30 días" },
  { slug: "rango-paladin-30-dias", name: "RANGO Paladin", price: "$9.99", category: "rangos-temporales", note: "30 días" },
  { slug: "rango-duke-30-dias", name: "RANGO Duke", price: "$14.99", category: "rangos-temporales", note: "30 días" },
  { slug: "rango-king-30-dias", name: "RANGO King", price: "$24.99", category: "rangos-temporales", note: "30 días" },
  { slug: "rango-knight", name: "RANGO Knight", price: "$4.99", category: "rangos-permanentes", note: "Permanente" },
  { slug: "rango-lord", name: "RANGO Lord", price: "$9.99", category: "rangos-permanentes", note: "Permanente" },
  { slug: "rango-paladin", name: "RANGO Paladin", price: "$14.99", category: "rangos-permanentes", note: "Permanente" },
  { slug: "rango-duke", name: "RANGO Duke", price: "$24.99", category: "rangos-permanentes", note: "Permanente" },
  { slug: "rango-king", name: "RANGO King", price: "$39.99", category: "rangos-permanentes", note: "Permanente" },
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
