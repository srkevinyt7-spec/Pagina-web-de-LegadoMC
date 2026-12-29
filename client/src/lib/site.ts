export const SERVER_IP = "ext3.bytte.cloud:8742";
export const DISCORD_URL = "https://discord.gg/D4Ah4prfxN";
export const X_URL = "https://x.com/LegadoMCNetwork";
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
    body: "Nada de hacks ni ventajas injustas. Lo que ganes, gánalo jugando.",
  },
  {
    title: "Respeta a la comunidad",
    body: "Sin insultos ni acoso. El respeto también es parte del juego.",
  },
  {
    title: "Cuida las zonas",
    body: "Respeta construcciones y protecciones ajenas. PvP solo donde está permitido.",
  },
  {
    title: "Habla con el staff",
    body: "Dudas o problemas: usa el Discord oficial y deja que el equipo revise tu caso.",
  },
];

export const minecraftRules = [
  { title: "Respeta a todos", body: "Prohibido insultar, acosar, discriminar o burlarse de otros jugadores o del staff." },
  { title: "Nada de trampas", body: "Sin hacks, x-ray, fly, speed, autoclickers ni clientes que den ventaja. Solo mods visuales permitidos (Labymod, Optifine, Badlion)." },
  { title: "No destruyas lo ajeno", body: "Prohibido griefear, robar construcciones y explotar bugs. Si encuentras un fallo, repórtalo al staff." },
  { title: "PvP con reglas", body: "Solo en zonas habilitadas o con acuerdo entre jugadores. Nada de atacar AFK, en construcción o con tpakill." },
  { title: "Respeta las zonas protegidas", body: "No construyas ni rompas en el spawn ni en terrenos protegidos de otros jugadores." },
  { title: "Una cuenta por jugador", body: "Prohibido usar multicuentas para evadir sanciones o acumular ventajas." },
  { title: "Sin estafas ni robos", body: "Prohibido estafar en intercambios, ventas o servicios entre jugadores." },
  { title: "Granjas con rendimiento", body: "Granjas y máquinas permitidas mientras no generen lag. Si lo hacen, el staff puede reducirlas o eliminarlas." },
  { title: "No te hagas pasar por staff", body: "Si no tienes el rol, no des órdenes ni finjas ser moderador. Reporta por los canales oficiales." },
  { title: "Chat limpio", body: "Nada de spam, flood, publicidad no autorizada ni lenguaje ofensivo o de odio." },
];

export const discordRules = [
  { title: "Respeto ante todo", body: "Trata a todos con educación. Insultos, burlas y discriminación están prohibidos." },
  { title: "Sin spam ni flood", body: "No repitas mensajes ni inundas los canales. Junta tus ideas en un solo mensaje cuando puedas." },
  { title: "Nada de publicidad sin permiso", body: "Links de otros servidores, productos o redes solo con aprobación del staff." },
  { title: "Cada tema en su canal", body: "Publica en el canal que corresponde. Los mensajes fuera de lugar pueden moverse o borrarse." },
  { title: "Contenido para todos", body: "Nada de NSFW, gore, violencia gráfica ni contenido perturbador." },
  { title: "Privacidad primero", body: "No compartas información personal tuya ni de otros. El doxing lleva ban permanente." },
  { title: "Voz con respeto", body: "Sin ruidos, gritos ni earrape en los canales de voz. Cuida el oído de los demás." },
  { title: "Sin suplantaciones", body: "Nada de hacerse pasar por otro miembro o por el staff. Dudas y apelaciones, por ticket o DM oficial." },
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
