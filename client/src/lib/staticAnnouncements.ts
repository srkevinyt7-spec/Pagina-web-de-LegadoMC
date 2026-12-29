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
    title: "LegadoMC ya tiene su sitio web oficial",
    excerpt:
      "Te damos la bienvenida a la nueva casa del reino: novedades, guia de inicio, eventos, normas y tienda oficial en un solo lugar.",
    content:
      "Ya esta disponible el sitio web oficial de LegadoMC Network. Desde aqui podras enterarte de las actualizaciones y eventos del reino, revisar las normas, consultar la guia de inicio y visitar la tienda oficial.\n\nTodo lo que se publique en el apartado de Novedades lo prepara el staff del servidor. Si eres nuevo, empieza por la Guia: explica como entrar al reino, reclamar tu rango Guardian de bienvenida y elegir tu primera ruta de progreso.",
    category: "importante",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: true,
    publishedAt: "2026-12-20T12:00:00.000Z",
  },
  {
    id: -2,
    slug: "mina-segura-y-mina-pvp",
    title: "Mina segura y Mina PvP: dos formas de progresar",
    excerpt:
      "Progresa con calma en la mina segura o arriesga todo a cambio de mejores recompensas en la mina PvP. Tu eliges el ritmo.",
    content:
      "En LegadoMC no hay una unica forma de avanzar. La mina segura es el sitio para empezar, conseguir recursos y entender el ritmo del servidor sin combate entre jugadores.\n\nLa Mina PvP guarda vetas de mayor valor para quienes aceptan que el peligro tambien forma parte de la recompensa. Y si lo tuyo es el combate voluntario, el Warp PvP es el espacio para demostrar tu habilidad frente a otros jugadores.",
    category: "actualizacion",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-18T12:00:00.000Z",
  },
  {
    id: -3,
    slug: "eventos-en-discord",
    title: "Los eventos se anuncian en Discord y en la web",
    excerpt:
      "Cuando el staff confirma una actividad, el anuncio aparece en Discord y queda publicado aqui con su categoria de Evento.",
    content:
      "La agenda del reino se alimenta de anuncios reales: nada de fechas inventadas. Cuando el staff confirma un evento, lo publica en Discord y tambien queda registrado en la seccion de Eventos de este sitio.\n\nSi no quieres perderte ninguna actividad, unete al Discord oficial y revisa el canal de anuncios. Tambien puedes volver a esta pagina de vez en cuando para ver que se prepara.",
    category: "evento",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-15T12:00:00.000Z",
  },
  {
    id: -4,
    slug: "guia-de-inicio",
    title: "Guia de inicio: entra al reino y reclama Guardian",
    excerpt:
      "Conectate al servidor, escribe /vipgratis para recibir tu rango de bienvenida y usa /misiones para ver tus primeros objetivos.",
    content:
      "Si llegas por primera vez, sigue estos pasos: conectate al servidor y apareceras en el spawn. Luego escribe /vipgratis en el chat para reclamar el rango Guardian, tu recompensa de bienvenida.\n\nDespues usa /misiones para ver objetivos de varias categorias: mobs, pesca, cultivo, mineria y mas. La Guia de inicio de este sitio explica cada paso con calma para que no te pierdas nada.",
    category: "actualizacion",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-12T12:00:00.000Z",
  },
  {
    id: -5,
    slug: "comunidad-en-discord",
    title: "La comunidad tambien vive en Discord",
    excerpt:
      "El reino no termina en el servidor: en el Discord oficial compartes con la comunidad, resuelves dudas y te enteras de los avisos.",
    content:
      "LegadoMC es una aventura para jugar acompañado. En el Discord oficial puedes hablar con otros jugadores, enterarte de los avisos del staff y pedir ayuda cuando la necesites.\n\nRecuerda que en Discord tambien aplican las normas de la comunidad: respeto ante todo, nada de spam y cada mensaje en su canal. El enlace de invitacion esta en el menu de este sitio.",
    category: "comunidad",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-10T12:00:00.000Z",
  },
  {
    id: -6,
    slug: "normas-actualizadas",
    title: "Normas del reino: repaso rapido",
    excerpt:
      "Juega limpio, respeta a la comunidad y cuida las zonas de otros. El PvP solo pertenece a las areas señaladas.",
    content:
      "Un buen reino se construye entre todos. Las reglas esenciales son simples: nada de hacks o ventajas injustas, respeto hacia otros jugadores y staff, y cuidado con las construcciones y zonas protegidas.\n\nEl PvP solo esta permitido en las zonas habilitadas o con acuerdo entre jugadores. La lista completa y detallada esta en la seccion de Normas de este sitio; vale la pena leerla antes de tu primera sesion.",
    category: "importante",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-08T12:00:00.000Z",
  },
];

export function findStaticAnnouncement(slug: string): StaticAnnouncement | undefined {
  return STATIC_ANNOUNCEMENTS.find((item) => item.slug === slug);
}
