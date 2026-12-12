// ============================================================
// JDstore — Global Configuration
// ============================================================

const CONFIG = {
  SITE_NAME: "JDstore",
  TAGLINE: "Everything you need, delivered.",
  CURRENCY: "₦",
  LOCALE: "en-NG",
  DELIVERY_FEE: 2000,
  FREE_DELIVERY_OVER: 150000,

  DELIVERY_ZONES: {
    "Lagos":            1500,
    "Abuja":            2000,
    "Port Harcourt":    2500,
    "Ibadan":           2000,
    "Kano":             3000,
    "Kaduna":           3000,
    "Benin City":       2500,
    "Enugu":            2500,
    "Aba":              2800,
    "Onitsha":          2500,
    "Uyo":              2500,
    "Jos":              3000,
    "Maiduguri":        3500,
    "Sokoto":           3500,
    "Abeokuta":         2000,
    "Akure":            2200,
    "Owerri":           2500,
    "Calabar":          2800,
    "Warri":            2500,
    "Asaba":            2500,
  },
};

function getDeliveryFee(city) {
  if (!city) return CONFIG.DELIVERY_FEE;
  const normalized = city.trim().toLowerCase();
  for (const [zoneCity, fee] of Object.entries(CONFIG.DELIVERY_ZONES)) {
    if (zoneCity.toLowerCase() === normalized) return fee;
  }
  return CONFIG.DELIVERY_FEE;
}

function formatPrice(amount) {
  const n = Number(amount) || 0;
  return CONFIG.CURRENCY + n.toLocaleString(CONFIG.LOCALE);
}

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

function getCategory(slug) {
  return CATEGORIES.find(c => c.slug === slug) || null;
}

function getCategoryName(slug) {
  const c = getCategory(slug);
  return c ? c.name : slug;
}