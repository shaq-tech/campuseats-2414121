import { describe, it, expect } from "vitest";
import { getCategories, resolveCategory } from "../features.js";

const menu = [
  { id: "a", category: "Curries" },
  { id: "b", category: "Breads" },
  { id: "c", category: "Curries" },
];

describe("getCategories", () => {
  it("puts All first, then each category once", () => {
    expect(getCategories(menu)).toEqual(["All", "Curries", "Breads"]);
  });

  it("ignores items without a category", () => {
    expect(getCategories([{ id: "x" }, ...menu])).toEqual([
      "All",
      "Curries",
      "Breads",
    ]);
  });
});

describe("resolveCategory", () => {
  it("keeps a category this shop sells", () => {
    expect(resolveCategory("Breads", menu)).toBe("Breads");
  });

  it("keeps All", () => {
    expect(resolveCategory("All", menu)).toBe("All");
  });

  it("falls back to All for an unknown category", () => {
    expect(resolveCategory("Sushi", menu)).toBe("All");
  });

  it("keeps the wanted category while the menu is still loading", () => {
    expect(resolveCategory("Breads", [])).toBe("Breads");
  });
});
