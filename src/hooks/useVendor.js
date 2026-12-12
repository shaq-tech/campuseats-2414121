import { useEffect, useState } from "react";
import { subscribeToVendor, subscribeToMenu } from "../services/vendors.js";

// One vendor plus its menu, all live.
// The category filter runs INSIDE the Firestore query: a new category = a new query.
export function useVendor(vendorId, category = "All") {
  const [vendor, setVendor] = useState(undefined); // undefined = loading, null = not found
  const [allMenu, setAllMenu] = useState([]); // the whole menu: the category buttons come from it
  const [menu, setMenu] = useState([]); // the menu we show (filtered by the query)
  const [error, setError] = useState(null);

  // Listeners for the vendor and its whole menu.
  useEffect(() => {
    const stopVendor = subscribeToVendor(vendorId, setVendor, (err) =>
      setError(err.message),
    );
    const stopAll = subscribeToMenu(vendorId, setAllMenu, (err) =>
      setError(err.message),
    );
    return () => {
      stopVendor();
      stopAll();
    };
  }, [vendorId]);

  // A saved or shared category this shop doesn't sell falls back to All.
  const known =
    category === "All" ||
    allMenu.length === 0 ||
    allMenu.some((item) => item.category === category);
  const activeCategory = known ? category : "All";

  // The menu we show. When activeCategory changes, the old listener stops
  // and a new query starts.
  useEffect(() => {
    return subscribeToMenu(
      vendorId,
      setMenu,
      (err) => setError(err.message),
      activeCategory,
    );
  }, [vendorId, activeCategory]);

  return {
    vendor,
    menu,
    allMenu,
    activeCategory,
    loading: vendor === undefined && !error,
    error,
  };
}
