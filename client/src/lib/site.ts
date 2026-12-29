export const SERVER_IP = "ext3.bytte.cloud:8742";
export const DISCORD_URL = "https://discord.gg/D4Ah4prfxN";
export const HERO_IMAGE = `${import.meta.env.BASE_URL}storage/legadomc-aventura_143642f5.jpeg`;
export const ISLAND_IMAGE = `${import.meta.env.BASE_URL}storage/legadomc-isla_1d327a93.jpeg`;

export const missionPaths = [
  { title: "Misiones de mobs", text: "Enfrenta criaturas y cumple metas de combate a tu propio ritmo." },
  { title: "Pesca y cultivo", text: "Encuentra un progreso más tranquilo entre cañas, semillas y paciencia." },
  { title: "Minería", text: "Reúne recursos en la mina segura o arriesga más en la mina PvP." },
  { title: "Actividad y rangos", text: "Recibe recompensas por tus horas dentro del reino y tus avances." },
];

export const ruleGroups = [
  {
    title: "Juega limpio",
    body: "No uses hacks, autoclickers, modificaciones de ventaja ni métodos para alterar el juego de forma injusta.",
  },
  {
    title: "Respeta a la comunidad",
    body: "No acoses, insultes, discrimines ni compartas información privada. El respeto es parte de construir un buen reino.",
  },
  {
    title: "Cuida las zonas",
    body: "Respeta las protecciones, construcciones y espacios de otros jugadores. El PvP solo pertenece a las áreas señaladas.",
  },
  {
    title: "Consulta al staff",
    body: "Si algo sale mal o tienes dudas, utiliza el Discord oficial. El equipo revisará cada caso de forma responsable.",
  },
];

export const minecraftRules = [
  { title: "Respeto hacia todos", body: "Prohibido insultar, acosar o discriminar a jugadores o staff." },
  { title: "Sin spam ni flood", body: "No repitas mensajes, uses mayúsculas excesivas ni publicidad no autorizada." },
  { title: "Lenguaje apropiado", body: "Nada de lenguaje ofensivo, vulgar o de odio." },
  { title: "Prohibido hacks o trampas", body: "Nada de x-ray, fly, speed, autoclicker o clientes no permitidos. Solo Labymod, Optifine o Badlion." },
  { title: "Nada de griefear ni explotar bugs", body: "Prohibido destruir lo ajeno, duplicar o abusar de fallos del servidor. Reporta bugs al staff." },
  { title: "PvP con consentimiento", body: "Solo en zonas habilitadas o con mutuo acuerdo. Nada de atacar AFK, en construcción o con tpakill." },
  { title: "Respetar zonas protegidas", body: "No construyas ni rompas en spawn o zonas marcadas como protegidas." },
  { title: "Granjas y rendimiento", body: "Permitidas mientras no generen lag. Si lo hacen, se reducen o eliminan." },
  { title: "Sin multicuenta", body: "Una sola cuenta por jugador. Prohibido usar alts para evadir sanciones." },
  { title: "Estafas y robos", body: "Prohibido estafar en intercambios o ventas entre jugadores." },
  { title: "Conductas graves", body: "DDoS, doxing, links maliciosos o máquinas de lag implican ban inmediato." },
  { title: "Nada de hacerse pasar por staff", body: "Si no tienes el rol, no des órdenes ni finjas ser mod. Reporta por ticket." },
  { title: "Normas oficiales de Minecraft", body: "También aplican los Términos de Uso de Minecraft." },
  { title: "Seguí al staff", body: "Sus decisiones son finales. Las apelaciones se realizan por canales oficiales, con respeto." },
];

export const discordRules = [
  { title: "Respeto ante todo", body: "Tratá a todos con educación. Se prohíben insultos, burlas y discriminación por género, raza, religión u orientación sexual." },
  { title: "Sin spam o flood", body: "No repitas mensajes ni inundes los canales. Evitá mandar muchos mensajes cortos seguidos que podrían enviarse en uno solo." },
  { title: "Sin publicidad no autorizada", body: "Queda prohibido compartir links de otros servidores, productos o redes sociales sin aprobación del staff de LegadoMC." },
  { title: "Usá cada canal para su propósito", body: "Publicá en el canal correspondiente. Los mensajes fuera de lugar serán eliminados o movidos sin previo aviso." },
  { title: "Contenido apropiado para todas las edades", body: "No se permite contenido NSFW, gore, violento o perturbador." },
  { title: "Prohibido compartir información personal ajena", body: "El doxing o difusión de datos privados de otros usuarios resulta en ban permanente e inmediato." },
  { title: "Comportamiento en canales de voz", body: "Evitá ruidos molestos, música sin permiso o micrófono con mucho ruido de fondo. El earape está prohibido." },
  { title: "Sin suplantación de identidad", body: "Está prohibido hacerse pasar por otro miembro, streamer, staff de LegadoMC o cualquier persona real mediante el uso de avatar." },
  { title: "Seguí las indicaciones del staff", body: "Los moderadores tienen la última palabra. Podés apelar decisiones de forma respetuosa por mensaje privado." },
];

export const categoryLabels = {
  actualizacion: "Actualización",
  evento: "Evento",
  importante: "Aviso importante",
  comunidad: "Comunidad",
} as const;

export const categoryStyles = {
  actualizacion: "bg-sky-400/15 text-sky-200 ring-sky-300/20",
  evento: "bg-[#ffd36b]/15 text-[#ffdf90] ring-[#ffd36b]/25",
  importante: "bg-orange-400/15 text-orange-200 ring-orange-300/25",
  comunidad: "bg-emerald-400/15 text-emerald-200 ring-emerald-300/25",
} as const;
