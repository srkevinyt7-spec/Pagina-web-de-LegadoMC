// Anuncios locales para el modo estatico (GitHub Pages).
// Solo se usan cuando no hay servidor disponible; en la version completa
// mandan los anuncios reales publicados por el staff en la base de datos.
export type StaticAnnouncement = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: "actualizacion" | "evento" | "importante" | "comunidad";
  imageUrl: string | null;
  imageSpoiler: boolean;
  isFeatured: boolean;
  publishedAt: string;
};

export const STATIC_ANNOUNCEMENTS: StaticAnnouncement[] = [
  {
    id: -1,
    slug: "sitio-web-oficial",
    title: "El sitio se renovó: crea tu cuenta y participa",
    excerpt:
      "Nueva versión de la web de LegadoMC: contenido actualizado, tienda al día y cuentas para comentar las novedades.",
    content:
      "Renovamos el sitio web de LegadoMC Network: textos actualizados, reglas claras y simples, tienda sincronizada con Tip4Serv y una sección de Novedades que por fin se puede comentar.\n\nEn esta versión (GitHub Pages) tu cuenta se guarda únicamente en este navegador: puedes registrarte, iniciar sesión, editar tu perfil y comentar novedades desde aquí. Las cuentas del servidor con base de datos llegarán con la versión completa. Mientras tanto, entra al reino, vota por LegadoMC para ganar Vote Key y XP, y únete al Discord oficial.",
    category: "importante",
    imageUrl: `${import.meta.env.BASE_URL}storage/legadomc-navidad.jpg`,
    imageSpoiler: false,
    isFeatured: true,
    publishedAt: "2026-12-28T12:00:00.000Z",
  },
  {
    id: -2,
    slug: "guia-de-inicio",
    title: "Empieza bien: entra, reclama Paladin gratis y crea tu cuenta",
    excerpt:
      "Los primeros pasos en LegadoMC: conéctate, escribe /vipgratis, abre /quests y registra tu cuenta web para comentar.",
    content:
      "Si llegas por primera vez (Java o Bedrock): entra al servidor y aparecerás en el spawn. Escribe /vipgratis en el chat para reclamar el rango Paladin gratis por 15 días, y usa /quests para ver tus misiones y objetivos.\n\nDespués crea tu cuenta en esta web desde el menú “Cuenta”: te servirá para comentar las novedades y dar Me gusta mientras se publica la versión completa. Y no olvides votar por LegadoMC en las listas de servidores: cada voto suma Vote Key y XP.",
    category: "actualizacion",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-27T12:00:00.000Z",
  },
  {
    id: -3,
    slug: "tienda-actualizada",
    title: "Tienda actualizada: rangos Knight, Lord, Paladin, Duke y King",
    excerpt:
      "La tienda oficial estrenó rangos: desde Knight permanente por $4.99 hasta King. Revisa el catálogo y apoya al servidor en Tip4Serv.",
    content:
      "La tienda oficial de Tip4Serv se renovó: los rangos ahora son Knight, Lord, Paladin, Duke y King, en versión temporal de 30 días y permanente. El Knight permanente empieza en $4.99 y el King permanente está en $39.99.\n\nEl resto del catálogo sigue: dinero del juego, protecciones, comandos como /fly y /hat, y spawners para tus granjas. El pago y la entrega se completan de forma segura en Tip4Serv; verifica el importe final antes de pagar.",
    category: "actualizacion",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-26T12:00:00.000Z",
  },
  {
    id: -4,
    slug: "normas-actualizadas",
    title: "Normas claras y simples (actualización importante)",
    excerpt:
      "Repasamos las normas de Minecraft y Discord: cortas, directas y sin letra pequeña. Léelas antes de tu próxima sesión.",
    content:
      "Actualizamos la página de Normas: ahora son cortas y directas. En el servidor: nada de trampas, respeta construcciones y zonas protegidas, PvP solo donde está permitido, una cuenta por jugador y cero estafas.\n\nEn Discord: respeto ante todo, sin spam, nada de publicidad sin permiso y cero contenido NSFW o datos personales ajenos. La lista completa está en la sección Normas de este sitio.",
    category: "importante",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-24T12:00:00.000Z",
  },
  {
    id: -5,
    slug: "mina-segura-y-mina-pvp",
    title: "Spawn, mundo principal y minería: así está organizado el servidor",
    excerpt:
      "Tres mundos reales: el spawn para empezar, el mundo principal en difícil para construir tu base y el mundo de minería para conseguir recursos.",
    content:
      "El servidor está organizado en mundos reales: apareces en el spawn, tu aventura principal ocurre en el mundo principal (playworld, Survival en difícil) y el mundo de minería (mining) guarda los recursos para quienes quieren buscarlos fuera del spawn.\n\nEn el mundo principal progresas con misiones, empleos (Jobs) y habilidades (AuraSkills), proteges tu terreno y juegas en equipo. Java y Bedrock juegan juntos en el mismo servidor: entra desde PC, consola o móvil.",
    category: "actualizacion",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-20T12:00:00.000Z",
  },
  {
    id: -6,
    slug: "eventos-en-discord",
    title: "Los eventos se confirman en Discord y se ven aquí",
    excerpt:
      "Cuando el staff confirma una actividad, el anuncio aparece en Discord y queda publicado en Eventos con todos los detalles.",
    content:
      "Nada de fechas inventadas: la agenda del reino se alimenta de anuncios reales. Cuando el staff confirma un evento, lo publica en Discord y también queda registrado en la sección de Eventos de este sitio.\n\nSi no quieres perderte ninguna actividad, únete al Discord oficial y sigue también la cuenta de X (@LegadoMCNetwork). Y cuando haya una novedad publicada, entra con tu cuenta web y deja tu comentario.",
    category: "evento",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-18T12:00:00.000Z",
  },
];

export function findStaticAnnouncement(slug: string): StaticAnnouncement | undefined {
  return STATIC_ANNOUNCEMENTS.find((item) => item.slug === slug);
}
