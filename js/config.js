// ============================================================
// JDstore — Global Configuration
// Change site name, currency, or categories in ONE place.
// ============================================================

const CONFIG = {
  SITE_NAME: "JDstore",
  TAGLINE: "Everything you need, delivered.",
  CURRENCY: "₦",
  LOCALE: "en-NG",
  DELIVERY_FEE: 2000,          // flat delivery fee in Naira
  FREE_DELIVERY_OVER: 150000,  // free delivery for orders above this
};

// ----- Categories & subcategories -----
const CATEGORIES = [
  { slug: "electronics", name: "Electronics",        icon: "📱",
    subs: ["Phones", "Laptops", "TVs & Audio", "Accessories", "Home Appliances"] },
  { slug: "fashion",     name: "Fashion",            icon: "👗",
    subs: ["Men's Wear", "Women's Wear", "Shoes", "Bags", "Watches & Jewelry"] },
  { slug: "home",        name: "Home & Living",      icon: "🛋️",
    subs: ["Furniture", "Kitchen & Dining", "Bedding", "Decor", "Storage"] },
  { slug: "building",    name: "Building Materials", icon: "🧱",
    subs: ["Electrical", "Plumbing", "Tiling & Flooring", "Cement & Concrete",
           "Paint & Finishes", "Tools & Hardware", "Roofing", "Doors & Windows"] },
  { slug: "solar",       name: "Solar & Generators", icon: "☀️",
    subs: ["Inverters", "Solar Panels", "Generators", "Batteries"] },
  { slug: "health",      name: "Health & Beauty",    icon: "💄",
    subs: ["Skincare", "Hair Care", "Makeup", "Fragrance"] },
  { slug: "groceries",   name: "Groceries & Food",   icon: "🛒",
    subs: ["Staples", "Snacks", "Beverages", "Cooking Oil"] },
  { slug: "sports",      name: "Sports & Outdoors",  icon: "⚽",
    subs: ["Footwear", "Fitness", "Outdoor Gear", "Team Sports"] },
  { slug: "baby",        name: "Baby & Kids",        icon: "🍼",
    subs: ["Strollers", "Clothing", "Toys", "Feeding"] },
  { slug: "automotive",  name: "Automotive",         icon: "🚗",
    subs: ["Car Accessories", "Parts", "Tools", "Care"] },
];

// ----- Helpers -----
function formatPrice(amount) {
  const n = Number(amount) || 0;
  return CONFIG.CURRENCY + n.toLocaleString(CONFIG.LOCALE);
}

function getCategory(slug) {
  return CATEGORIES.find(c => c.slug === slug) || null;
}

function getCategoryName(slug) {
  const c = getCategory(slug);
  return c ? c.name : slug;
}