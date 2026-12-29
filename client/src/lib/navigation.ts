export type NavigationAccount = { role: string; authProvider?: "local" | "web" } | null | undefined;

const publicNavigation = [
  { href: "/", label: "Inicio" },
  { href: "/novedades", label: "Novedades" },
  { href: "/guia", label: "Guía" },
  { href: "/eventos", label: "Eventos" },
  { href: "/galeria", label: "Galería" },
  { href: "/normas", label: "Normas" },
  { href: "/votar", label: "Votar" },
  { href: "/tienda", label: "Apoyar" },
] as const;

export function canViewAdministration(account: NavigationAccount) {
  return account?.authProvider === "web" || ["moderador", "administrador", "fundador"].includes(account?.role ?? "");
}

export function primaryNavigation(account: NavigationAccount, accountHref: "/cuenta" | "/mi-cuenta") {
  return [...publicNavigation, ...(canViewAdministration(account) ? [{ href: "/admin", label: "Administración" }] : []), { href: accountHref, label: "Cuenta" }];
}
