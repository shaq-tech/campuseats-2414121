// Pure functions for the category filter: no React, no Firebase.

// ["All", then every category once, in menu order]
export function getCategories(items) {
  return [
    "All",
    ...new Set(items.map((item) => item.category).filter(Boolean)),
  ];
}

// The category to really use. A saved or shared category this shop does not sell
// falls back to "All". While the menu is still loading (empty), keep what was asked.
export function resolveCategory(wanted, items) {
  if (wanted === "All" || items.length === 0) return wanted;
  return items.some((item) => item.category === wanted) ? wanted : "All";
}
