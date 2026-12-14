import { useMemo } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { useVendor } from "../hooks/useVendor.js";
import { useAuth } from "../hooks/useAuth.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import MenuList from "../components/MenuList.jsx";
import CategoryFilter from "../components/CategoryFilter.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import { getCategories } from "../features.js";

function VendorContent({ user }) {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [savedCategory, setSavedCategory] = useLocalStorage(
    "ce-category-" + (user ? user.uid : "guest"),
    "All",
  );

  // The URL wins (a shared link), then the user's saved choice, then All.
  const wantedCategory = searchParams.get("cat") ?? savedCategory;
  const { vendor, menu, allMenu, activeCategory, loading, error } = useVendor(
    id,
    wantedCategory,
  );
  // Hooks must stay above the early returns below.
  const categories = useMemo(() => getCategories(allMenu), [allMenu]);

  function handleSelectCategory(category) {
    if (user) setSavedCategory(category);
    if (category === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ cat: category });
    }
  }

  if (loading) return <Loading />;
  if (error)
    return (
      <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    );
  if (!vendor) {
    return (
      <section>
        <h2 className="section-title">Vendor not found</h2>
        <p className="muted">
          There is no vendor called “{id}”. <Link to="/">Back to vendors</Link>
        </p>
      </section>
    );
  }

  // Each cart line must know its vendor, so orders can be split per vendor.
  const items = menu.map((item) => ({
    ...item,
    vendorName: vendor.name,
    vendorOwnerUid: vendor.ownerUid ?? null,
  }));

  return (
    <section>
      <p>
        <Link to="/">← All vendors</Link>
      </p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">
        {vendor.location} · {vendor.openHours}
      </p>
      <CategoryFilter
        categories={categories}
        active={activeCategory}
        onSelect={handleSelectCategory}
      />
      <MenuList items={items} />
    </section>
  );
}

function VendorPage() {
  const { user, loading } = useAuth();
  if (loading) return <Loading />;
  // key = remount when the user changes, so the saved category is read again
  return <VendorContent key={user ? user.uid : "guest"} user={user} />;
}
export default VendorPage;
