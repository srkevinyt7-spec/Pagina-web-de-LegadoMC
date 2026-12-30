// Anuncios locales para el modo estatico (GitHub Pages).
// Solo se usan cuando no hay servidor disponible; en la version completa
// mandan los anuncios reales publicados por el staff en la base de datos.
export type StaticAnnouncement = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: "servidor" | "web" | "tienda" | "actualizacion" | "evento" | "comunidad" | "importante";
  imageUrl: string | null;
  imageSpoiler: boolean;
  isFeatured: boolean;
  publishedAt: string;
};

export const STATIC_ANNOUNCEMENTS: StaticAnnouncement[] = [
  {
    id: -15,
    slug: "autoclicker-de-legadomc-para-pc",
    title: "Auto Clicker de LegadoMC para PC (descarga gratuita)",
    excerpt:
      "Te regalamos nuestro Auto Clicker para PC: intervalo personalizable, desfase aleatorio, grabar y reproducir clics, y atajo F6. Descárgalo desde el botón de la portada.",
    content:
      "Publicamos el Auto Clicker oficial de LegadoMC para PC, gratis desde esta web (botón «Descargar Auto Clicker» en la portada). Es el mismo estilo del OP Auto Clicker: intervalo por horas/minutos/segundos/milisegundos, clic simple o doble, botón izquierdo/derecho/medio, repetir hasta detener o un número fijo de veces, posición actual o fija, desfase aleatorio y grabación/reproducción de tus clics.\n\nSe controla con F6 para iniciar/detener (puedes cambiarlo en Configurar atajo), y la grabación se controla con CTRL+1 (reproducir) y CTRL+3 (grabar). Úsalo con responsabilidad: respeta las reglas de cada juego.",
    category: "web",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-30T02:00:00.000Z",
  },
  {
    id: -14,
    slug: "sistema-de-votos-en-la-web",
    title: "Nuevo sistema de votos en la web",
    excerpt: "Vota por LegadoMC desde la sección Votar: 3 sitios, registro diario y progreso x/3 con Vote Key + XP en el servidor.",
    content: "Estrenamos el sistema de votos de la web: entra a la sección Votar, elige uno de los 3 sitios (Minecraft-MP, MinecraftServers.org y Minecraft-Server-List), vota y marca tu progreso del día.\n\nCada voto cuenta dentro del servidor: recibes Vote Key y XP, igual que con /votar en el juego. Tu registro diario se guarda en tu navegador y se reinicia cada día. ¡A votar!",
    category: "web",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-29T21:00:00.000Z",
  },
  {
    id: -1,
    slug: "tema-amarillo-e-imagenes-nuevas",
    title: "Tema amarillo e imágenes nuevas en el sitio",
    excerpt:
      "La web cambió de verde a dorado y estrenó imágenes: nuevo fondo al atardecer, isla oficial y banner de la tienda.",
    content:
      "Renovamos la imagen del sitio: el tema verde se fue y ahora todo es ámbar y dorado, desde los fondos hasta los botones.\n\nTambién estrenamos imágenes oficiales: un nuevo fondo panorámico al atardecer para la portada (sin texto pegado), la isla oficial al atardecer en la sección El origen, el banner de Tienda Oficial en la tienda y el arte navideño en las novedades. Todo optimizado para que cargue rápido.",
    category: "web",
    imageUrl: `${import.meta.env.BASE_URL}storage/legadomc-hero-atardecer.jpeg`,
    imageSpoiler: false,
    isFeatured: true,
    publishedAt: "2026-12-29T20:00:00.000Z",
  },
  {
    id: -2,
    slug: "origen-de-sr-kevinyt",
    title: "El origen, contado por Sr_KevinYT",
    excerpt:
      "Reescribimos la historia del servidor en primera persona, con los mundos y sistemas reales de hoy: sin zonas inventadas.",
    content:
      "Soy Sr_KevinYT, fundador de LegadoMC Network. Reescribí la sección El origen de la web contando cómo nació este proyecto y cómo es hoy de verdad.\n\nEl servidor tiene tres mundos reales: el spawn para empezar, el mundo principal (Survival en difícil) para tu base y el mundo de minería para conseguir recursos. No hay mundos PvP separados: el mundo de minería es para minar y progresar. Avanzas con misiones (/quests), empleos y habilidades, economía con subastas, protecciones y equipos — y Java y Bedrock juegan juntos en el mismo mundo.",
    category: "comunidad",
    imageUrl: `${import.meta.env.BASE_URL}storage/legadomc-isla-atardecer.jpeg`,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-29T19:00:00.000Z",
  },
  {
    id: -3,
    slug: "datos-reales-servidor-en-la-web",
    title: "La web ahora muestra los datos reales del servidor",
    excerpt:
      "Revisamos el servidor en el host y la web se sincronizó: estado en vivo con ícono y MOTD, versión Purpur y mundos reales.",
    content:
      "Fuimos directo al panel del servidor y trajimos la verdad a la web: el servidor corre Purpur 1.21.11, en modo Survival difícil, con 100 huecos, y mundos spawn, principal y de minería.\n\nLa tarjeta de estado ahora muestra el ícono real del servidor, su MOTD y la versión con el software en vivo (se actualiza cada minuto). La portada, la guía y esta sección de novedades quedaron alineadas con los sistemas reales: misiones, empleos, habilidades, economía, equipos y crossplay Java + Bedrock.",
    category: "servidor",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-29T18:00:00.000Z",
  },
  {
    id: -4,
    slug: "comandos-reales-vipgratis-y-quests",
    title: "Comandos verificados: /vipgratis da Paladin y el real es /quests",
    excerpt:
      "Probamos los comandos en la consola del servidor: /vipgratis entrega Paladin por 15 días; /misiones no existe, usa /quests.",
    content:
      "Verificamos los comandos en el servidor real y corregimos la web. /vipgratis SÍ funciona: entrega el rango Paladin gratis por 15 días, y al terminar el plazo puedes volver a reclamarlo (antes la web decía Guardian, eso ya no va).\n\nY ojo: /misiones no existe. El comando real de misiones es /quests, donde ves tus misiones activas, categorías y objetivos. Actualizamos la portada, la guía y los anuncios con estos comandos correctos.",
    category: "servidor",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-29T17:00:00.000Z",
  },
  {
    id: -5,
    slug: "sitio-web-oficial",
    title: "El sitio se renovó: crea tu cuenta y participa",
    excerpt:
      "Nueva versión de la web de LegadoMC: contenido actualizado, tienda al día y cuentas para comentar las novedades.",
    content:
      "Renovamos el sitio web de LegadoMC Network: textos actualizados, reglas claras y simples, tienda sincronizada con Tip4Serv y una sección de Novedades que por fin se puede comentar.\n\nEn esta versión (GitHub Pages) tu cuenta se guarda únicamente en este navegador: puedes registrarte, iniciar sesión, editar tu perfil y comentar novedades desde aquí. Las cuentas del servidor con base de datos llegarán con la versión completa. Mientras tanto, entra al reino, vota por LegadoMC para ganar Vote Key y XP, y únete al Discord oficial.",
    category: "web",
    imageUrl: `${import.meta.env.BASE_URL}storage/legadomc-navidad.jpg`,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-29T16:00:00.000Z",
  },
  {
    id: -6,
    slug: "crossplay-java-bedrock",
    title: "Java y Bedrock juntos en el mismo servidor",
    excerpt:
      "Entra desde PC, consola o móvil: LegadoMC acepta Java y Bedrock a la vez, con las mismas misiones, economía y equipos.",
    content:
      "Dato real del servidor: LegadoMC es crossplay. Los jugadores de Java y de Bedrock (consola y móvil) comparten el mismo mundo, las mismas misiones, la misma economía y los mismos equipos.\n\nSi vienes de Bedrock, entras con la dirección del servidor igual que en Java y tu progreso cuenta igual. Si vienes de Java, también ves a los jugadores de Bedrock dentro del reino.",
    category: "servidor",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-29T15:00:00.000Z",
  },
  {
    id: -7,
    slug: "servidor-online-purpur-12111",
    title: "Servidor online: Purpur 1.21.11, Survival difícil, 100 huecos",
    excerpt:
      "El servidor está en vivo y la tarjeta de estado se actualiza cada minuto con jugadores, versión e ícono del servidor.",
    content:
      "Estado real verificado en el host: LegadoMC Network está online corriendo Purpur 1.21.11 en modo Survival difícil, con capacidad para 100 jugadores.\n\nEn la portada y en la guía ves el estado en vivo (jugadores conectados, versión, MOTD e ícono) con actualización automática cada minuto. Entra, reclama tu Paladin gratis con /vipgratis y elige tu ruta.",
    category: "servidor",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-29T14:00:00.000Z",
  },
  {
    id: -8,
    slug: "web-en-github-pages",
    title: "La web vive en GitHub Pages, abierta las 24 horas",
    excerpt:
      "El sitio se publica automáticamente desde GitHub Pages: cada cambio que subimos al repositorio se despliega solo.",
    content:
      "La web de LegadoMC ahora vive en GitHub Pages, publicada desde el repositorio Pagina-web-de-LegadoMC. Cada vez que subimos un cambio, el sitio se actualiza solo en minutos, sin servidores intermedios.\n\nEsta versión pública muestra todo el contenido del reino y permite cuentas locales en tu navegador para comentar. El panel del staff y las cuentas compartidas entre dispositivos llegarán con la versión completa del servidor web.",
    category: "web",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-29T13:00:00.000Z",
  },
  {
    id: -9,
    slug: "guia-de-inicio",
    title: "Empieza bien: entra, reclama Paladin gratis y crea tu cuenta",
    excerpt:
      "Los primeros pasos en LegadoMC: conéctate, escribe /vipgratis, abre /quests y registra tu cuenta web para comentar.",
    content:
      "Si llegas por primera vez (Java o Bedrock): entra al servidor y aparecerás en el spawn. Escribe /vipgratis en el chat para reclamar el rango Paladin gratis por 15 días, y usa /quests para ver tus misiones y objetivos.\n\nDespués crea tu cuenta en esta web desde el menú “Cuenta”: te servirá para comentar las novedades y dar Me gusta mientras se publica la versión completa. Y no olvides votar por LegadoMC en las listas de servidores: cada voto suma Vote Key y XP.",
    category: "servidor",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-27T12:00:00.000Z",
  },
  {
    id: -10,
    slug: "tienda-actualizada",
    title: "Tienda actualizada: rangos Knight, Lord, Paladin, Duke y King",
    excerpt:
      "La tienda oficial estrenó rangos: desde Knight permanente por $4.99 hasta King. Revisa el catálogo y apoya al servidor en Tip4Serv.",
    content:
      "La tienda oficial de Tip4Serv se renovó: los rangos ahora son Knight, Lord, Paladin, Duke y King, en versión temporal de 30 días y permanente. El Knight permanente empieza en $4.99 y el King permanente está en $39.99.\n\nEl resto del catálogo sigue: dinero del juego, protecciones, comandos como /fly y /hat, y spawners para tus granjas. El pago y la entrega se completan de forma segura en Tip4Serv; verifica el importe final antes de pagar.",
    category: "tienda",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-26T12:00:00.000Z",
  },
  {
    id: -11,
    slug: "normas-actualizadas",
    title: "Normas claras y simples (actualización importante)",
    excerpt:
      "Repasamos las normas de Minecraft y Discord: cortas, directas y sin letra pequeña. Léelas antes de tu próxima sesión.",
    content:
      "Actualizamos la página de Normas: ahora son cortas y directas. En el servidor: nada de trampas, respeta construcciones y zonas protegidas, una cuenta por jugador y cero estafas.\n\nEn Discord: respeto ante todo, sin spam, nada de publicidad sin permiso y cero contenido NSFW o datos personales ajenos. La lista completa está en la sección Normas de este sitio.",
    category: "importante",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-24T12:00:00.000Z",
  },
  {
    id: -12,
    slug: "mundos-del-servidor",
    title: "Spawn, mundo principal y minería: así está organizado el servidor",
    excerpt:
      "Tres mundos reales: el spawn para empezar, el mundo principal en difícil para construir tu base y el mundo de minería para conseguir recursos.",
    content:
      "El servidor está organizado en mundos reales: apareces en el spawn, tu aventura principal ocurre en el mundo principal (playworld, Survival en difícil) y el mundo de minería (mining) guarda los recursos para quienes quieren buscarlos fuera del spawn.\n\nEn el mundo principal progresas con misiones, empleos (Jobs) y habilidades (AuraSkills), proteges tu terreno y juegas en equipo. Java y Bedrock juegan juntos en el mismo servidor: entra desde PC, consola o móvil.",
    category: "servidor",
    imageUrl: null,
    imageSpoiler: false,
    isFeatured: false,
    publishedAt: "2026-12-20T12:00:00.000Z",
  },
  {
    id: -13,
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
