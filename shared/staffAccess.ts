export const permissionDefinitions = [
  { key: "panel.view", label: "Entrar al panel", group: "Panel" },
  { key: "announcements.manage", label: "Crear y editar anuncios", group: "Contenido" },
  { key: "announcements.publish", label: "Publicar y archivar anuncios", group: "Contenido" },
  { key: "members.view", label: "Ver cuentas registradas", group: "Miembros" },
  { key: "members.assign_roles", label: "Asignar rangos por correo", group: "Miembros" },
  { key: "permissions.manage", label: "Cambiar permisos por rango", group: "Miembros" },
  { key: "support.respond", label: "Gestionar soporte y tickets", group: "Comunidad" },
  { key: "events.manage", label: "Gestionar eventos comunitarios", group: "Comunidad" },
  { key: "developer.tools", label: "Gestionar herramientas técnicas", group: "Técnico" },
  { key: "audit.view", label: "Consultar actividad administrativa", group: "Seguridad" },
  { key: "ai.permissions.suggest", label: "Usar IA para sugerir permisos", group: "IA" },
  { key: "founder.all", label: "Todos los permisos", group: "Fundador" },
] as const;

export const permissionKeys = permissionDefinitions.map(item => item.key) as [
  "panel.view", "announcements.manage", "announcements.publish", "members.view", "members.assign_roles", "permissions.manage", "support.respond", "events.manage", "developer.tools", "audit.view", "ai.permissions.suggest", "founder.all",
];

export type PermissionKey = (typeof permissionKeys)[number];

export const staffRoleDefinitions = [
  { key: "fundador", label: "Fundador", description: "Propietario con control total.", legacyRole: "fundador", permissions: permissionKeys },
  { key: "fundadora", label: "Fundadora", description: "Propietaria con control total.", legacyRole: "fundador", permissions: permissionKeys },
  { key: "co_fundador", label: "Co_Fundador", description: "Dirección superior del servidor.", legacyRole: "fundador", permissions: permissionKeys },
  { key: "head_manager", label: "Head Manager", description: "Coordinación general de equipo.", legacyRole: "administrador", permissions: ["panel.view", "announcements.manage", "announcements.publish", "members.view", "members.assign_roles", "permissions.manage", "support.respond", "events.manage", "audit.view", "ai.permissions.suggest"] },
  { key: "manager", label: "Manager", description: "Gestión operativa de comunidad.", legacyRole: "administrador", permissions: ["panel.view", "announcements.manage", "announcements.publish", "members.view", "members.assign_roles", "support.respond", "events.manage", "ai.permissions.suggest"] },
  { key: "developer_dc", label: "Developer DC", description: "Desarrollo técnico de Discord.", legacyRole: "administrador", permissions: ["panel.view", "developer.tools", "announcements.manage", "audit.view"] },
  { key: "developer_mc", label: "Developer MC", description: "Desarrollo técnico de Minecraft.", legacyRole: "administrador", permissions: ["panel.view", "developer.tools", "announcements.manage", "audit.view"] },
  { key: "sr_admin", label: "Sr.Admin", description: "Administración superior.", legacyRole: "administrador", permissions: ["panel.view", "announcements.manage", "announcements.publish", "members.view", "members.assign_roles", "support.respond", "events.manage", "ai.permissions.suggest"] },
  { key: "admin", label: "Admin", description: "Administración del servidor.", legacyRole: "administrador", permissions: ["panel.view", "announcements.manage", "announcements.publish", "members.view", "members.assign_roles", "support.respond"] },
  { key: "sr_mod", label: "Sr.Mod", description: "Moderación superior.", legacyRole: "moderador", permissions: ["panel.view", "announcements.manage", "members.view", "support.respond", "events.manage"] },
  { key: "builder", label: "Builder", description: "Construcción y contenido visual.", legacyRole: "moderador", permissions: ["panel.view", "announcements.manage"] },
  { key: "disenador", label: "Diseñador", description: "Diseño y creatividad del servidor.", legacyRole: "moderador", permissions: ["panel.view", "announcements.manage"] },
  { key: "mod", label: "Mod", description: "Moderación de comunidad.", legacyRole: "moderador", permissions: ["panel.view", "support.respond", "members.view"] },
  { key: "helper", label: "Helper", description: "Ayuda inicial a jugadores.", legacyRole: "moderador", permissions: ["panel.view", "support.respond"] },
  { key: "soporte", label: "Soporte", description: "Atención de consultas y soporte.", legacyRole: "moderador", permissions: ["panel.view", "support.respond"] },
  { key: "tickets_team", label: "Tickets Team", description: "Equipo especializado en tickets.", legacyRole: "moderador", permissions: ["panel.view", "support.respond"] },
  { key: "equipo_administracion", label: "Equipo de Administración", description: "Equipo administrativo en formación.", legacyRole: "moderador", permissions: ["panel.view", "members.view", "support.respond"] },
  { key: "equipo_moderacion", label: "Equipo de Moderación", description: "Equipo de moderación en formación.", legacyRole: "moderador", permissions: ["panel.view", "support.respond"] },
  { key: "postulante", label: "Postulante", description: "Persona en proceso de postulación.", legacyRole: "miembro", permissions: [] },
  { key: "partner", label: "Partner", description: "Colaborador o aliado del servidor.", legacyRole: "miembro", permissions: [] },
  { key: "beta_tester", label: "Beta Tester", description: "Pruebas previas de nuevas funciones.", legacyRole: "miembro", permissions: [] },
  { key: "amigos", label: "Amig@s", description: "Amistades de la comunidad.", legacyRole: "miembro", permissions: [] },
  { key: "miembros", label: "Miembros", description: "Rango inicial de toda cuenta registrada.", legacyRole: "miembro", permissions: [] },
] as const;

export const staffRoleKeys = staffRoleDefinitions.map(item => item.key) as [
  "fundador", "fundadora", "co_fundador", "head_manager", "manager", "developer_dc", "developer_mc", "sr_admin", "admin", "sr_mod", "builder", "disenador", "mod", "helper", "soporte", "tickets_team", "equipo_administracion", "equipo_moderacion", "postulante", "partner", "beta_tester", "amigos", "miembros",
];
export type StaffRoleKey = (typeof staffRoleKeys)[number];

export function getStaffRole(key: StaffRoleKey) {
  return staffRoleDefinitions.find(role => role.key === key) ?? staffRoleDefinitions[staffRoleDefinitions.length - 1];
}

export function legacyRoleForStaffRole(key: StaffRoleKey) {
  return getStaffRole(key).legacyRole;
}

export function isFounderStaffRole(key: StaffRoleKey) {
  return ["fundador", "fundadora", "co_fundador"].includes(key);
}

export function parsePermissionKeys(value: string | null | undefined): PermissionKey[] {
  try {
    const parsed = JSON.parse(value ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((item): item is PermissionKey => typeof item === "string" && (permissionKeys as readonly string[]).includes(item)) : [];
  } catch {
    return [];
  }
}
