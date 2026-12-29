import { describe, expect, it } from "vitest";
import { storeProducts, storeProductUrl } from "../client/src/lib/storeCatalog";

describe("public store catalog", () => {
  it("contains the public Tip4Serv products with unique purchase links", () => {
    expect(storeProducts).toHaveLength(33);
    expect(new Set(storeProducts.map(product => product.slug)).size).toBe(storeProducts.length);
    expect(storeProductUrl("rango-guardian-30-dias")).toBe("https://legadomc.tip4serv.com/product/rango-guardian-30-dias");
  });
});
