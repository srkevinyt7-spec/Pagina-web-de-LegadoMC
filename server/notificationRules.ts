export type AnnouncementCategory = "actualizacion" | "evento" | "importante" | "comunidad";

export type DeliveryPreferences = {
  wantsNotifications: boolean;
  important: boolean;
  updates: boolean;
  events: boolean;
  community: boolean;
};

/** Determina si una preferencia voluntaria coincide con la categoría de un anuncio. */
export function shouldDeliverAnnouncement(category: AnnouncementCategory, preferences: DeliveryPreferences) {
  if (!preferences.wantsNotifications) return false;
  if (category === "importante") return preferences.important;
  if (category === "actualizacion") return preferences.updates;
  if (category === "evento") return preferences.events;
  return preferences.community;
}

/** Los anuncios publicados son los únicos que pueden ser visibles para el público. */
export function isPublicAnnouncement(status: "borrador" | "publicado" | "archivado") {
  return status === "publicado";
}
