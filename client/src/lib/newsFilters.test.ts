import { describe, expect, it } from "vitest";
import { filterNews } from "./newsFilters";

describe("filterNews", () => {
  const items = [
    { title: "Arena PvP", excerpt: "Evento de combate", content: "Detalles del evento", category: "evento" },
    { title: "Nueva scoreboard", excerpt: "Actualización visual", content: "Cambios del servidor", category: "actualizacion" },
  ];
  it("filters by text without case sensitivity", () => {
    expect(filterNews(items, "ARENA", "todas")).toHaveLength(1);
    expect(filterNews(items, "servidor", "todas")).toHaveLength(1);
  });
  it("filters by category and supports all categories", () => {
    expect(filterNews(items, "", "evento")[0]?.title).toBe("Arena PvP");
    expect(filterNews(items, "", "todas")).toHaveLength(2);
  });
});
