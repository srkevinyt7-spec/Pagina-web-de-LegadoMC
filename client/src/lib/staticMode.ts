// Modo estatico: la version publicada en GitHub Pages no tiene servidor
// (ni Express/tRPC ni MySQL), asi que las consultas a la API se desactivan
// y la web usa datos locales + servicios publicos directos (estado del MC).
// En local y en el servidor real esto queda en false y todo funciona igual.
export const STATIC_MODE =
  import.meta.env.VITE_STATIC_MODE === "true" ||
  (typeof window !== "undefined" && window.location.hostname.endsWith("github.io"));

export const API_ENABLED = !STATIC_MODE;
