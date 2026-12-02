// ============================================================
// JDstore — Seed data, product catalog, filter/sort, card HTML
// ============================================================

const SEED_USERS = [
  { id: "u_admin",   name: "JDstore Admin",           email: "admin@jdstore.com",  password: "admin123",  role: "admin",  phone: "+234 800 000 0001", address: "Lagos, NG",  status: "active",  businessName: "", businessAddress: "", createdAt: "2026-01-01" },
  { id: "u_seller1", name: "Derick Supplies Ltd",     email: "seller@jdstore.com", password: "seller123", role: "seller", phone: "+234 800 000 0002", address: "Lagos, NG",  status: "active",  businessName: "Derick Supplies Ltd",     businessAddress: "14 Trade Fair, Lagos",  createdAt: "2026-01-02" },
  { id: "u_seller2", name: "Apex Retail & Materials", email: "apex@jdstore.com",   password: "seller123", role: "seller", phone: "+234 800 000 0003", address: "Abuja, NG",  status: "active",  businessName: "Apex Retail & Materials", businessAddress: "Wuse II, Abuja",        createdAt: "2026-01-03" },
  { id: "u_seller3", name: "Chidi Electronics",       email: "chidi@jdstore.com",  password: "seller123", role: "seller", phone: "+234 800 000 0005", address: "Port Harcourt, NG", status: "pending", businessName: "Chidi Electronics Hub", businessAddress: "Aba Road, Port Harcourt", createdAt: "2026-11-28" },
  { id: "u_buyer",   name: "John Derick",             email: "buyer@jdstore.com",  password: "buyer123",  role: "buyer",  phone: "+234 800 000 0004", address: "Lagos, NG",  status: "active",  businessName: "", businessAddress: "", createdAt: "2026-01-04" },
];

const SEED_PRODUCTS = [
  // Electronics
  { id: "p01", name: "Samsung Galaxy A15 (128GB)",       price: 185000, category: "electronics", sub: "Phones",            sellerId: "u_seller2", stock: 20,  image: "https://picsum.photos/seed/galaxy/400/300",     desc: "6.5-inch AMOLED, 50MP camera, 5000mAh battery." },
  { id: "p02", name: "HP Pavilion 15 Laptop",             price: 620000, category: "electronics", sub: "Laptops",           sellerId: "u_seller1", stock: 8,   image: "https://picsum.photos/seed/laptop/400/300",     desc: "Intel i5, 8GB RAM, 512GB SSD, Windows 11." },
  { id: "p03", name: "32-inch Smart LED TV",              price: 145000, category: "electronics", sub: "TVs & Audio",       sellerId: "u_seller2", stock: 15,  image: "https://picsum.photos/seed/tv/400/300",         desc: "HD Smart TV with WiFi, Netflix, YouTube." },
  { id: "p04", name: "Wireless Earbuds Pro",              price: 22500,  category: "electronics", sub: "Accessories",       sellerId: "u_seller1", stock: 60,  image: "https://picsum.photos/seed/earbuds/400/300",    desc: "Bluetooth 5.3, noise cancellation, 24hr battery." },

  // Fashion
  { id: "p05", name: "Men's Slim-Fit Denim Jacket",       price: 28000,  category: "fashion",     sub: "Men's Wear",        sellerId: "u_seller1", stock: 40,  image: "https://picsum.photos/seed/jacket/400/300",     desc: "Classic denim, slim cut, durable stitching." },
  { id: "p06", name: "Women's Ankara Maxi Dress",         price: 22000,  category: "fashion",     sub: "Women's Wear",      sellerId: "u_seller2", stock: 50,  image: "https://picsum.photos/seed/dress/400/300",      desc: "Vibrant African print, floor length, 100% cotton." },
  { id: "p07", name: "Leather Oxford Shoes",              price: 45000,  category: "fashion",     sub: "Shoes",             sellerId: "u_seller1", stock: 25,  image: "https://picsum.photos/seed/shoes/400/300",      desc: "Genuine leather, formal, sizes 40-46." },
  { id: "p08", name: "Classic Quartz Wristwatch",         price: 35000,  category: "fashion",     sub: "Watches & Jewelry", sellerId: "u_seller2", stock: 30,  image: "https://picsum.photos/seed/watch/400/300",      desc: "Stainless steel, water resistant, gift boxed." },

  // Home & Living
  { id: "p09", name: "3-Seater Fabric Sofa",              price: 320000, category: "home",        sub: "Furniture",         sellerId: "u_seller2", stock: 5,   image: "https://picsum.photos/seed/sofa/400/300",       desc: "Comfortable, easy-clean fabric, sturdy frame." },
  { id: "p10", name: "12-Piece Dinner Set",               price: 38000,  category: "home",        sub: "Kitchen & Dining",  sellerId: "u_seller1", stock: 30,  image: "https://picsum.photos/seed/dinner/400/300",     desc: "Porcelain, microwave safe, dishwasher safe." },
  { id: "p11", name: "Queen Duvet Set (4pcs)",            price: 42000,  category: "home",        sub: "Bedding",           sellerId: "u_seller2", stock: 25,  image: "https://picsum.photos/seed/duvet/400/300",      desc: "Duvet, bedsheet, and 2 pillowcases. Cotton blend." },
  { id: "p12", name: "Wall Art Canvas (Set of 3)",        price: 18000,  category: "home",        sub: "Decor",             sellerId: "u_seller1", stock: 40,  image: "https://picsum.photos/seed/art/400/300",        desc: "Modern abstract prints, ready to hang." },

  // Building Materials
  { id: "p13", name: "2.5mm Copper Cable (100m)",         price: 42000,  category: "building",    sub: "Electrical",        sellerId: "u_seller1", stock: 25,  image: "https://picsum.photos/seed/cable/400/300",      desc: "Pure copper, 2.5mm2, 100m roll, PVC insulated." },
  { id: "p14", name: "13A Double Wall Socket",            price: 3500,   category: "building",    sub: "Electrical",        sellerId: "u_seller2", stock: 120, image: "https://picsum.photos/seed/socket/400/300",     desc: "Standard 13A, durable plastic, easy install." },
  { id: "p15", name: "1000L Water Storage Tank",          price: 135000, category: "building",    sub: "Plumbing",          sellerId: "u_seller2", stock: 8,   image: "https://picsum.photos/seed/tank/400/300",       desc: "Food-grade plastic, UV resistant, 1000L." },
  { id: "p16", name: "60x60 Porcelain Floor Tile (Box)",  price: 9800,   category: "building",    sub: "Tiling & Flooring", sellerId: "u_seller1", stock: 200, image: "https://picsum.photos/seed/tile/400/300",       desc: "Polished porcelain, 4 tiles per box, 60x60cm." },
  { id: "p17", name: "50kg Dangote Cement",               price: 8500,   category: "building",    sub: "Cement & Concrete", sellerId: "u_seller2", stock: 300, image: "https://picsum.photos/seed/cement/400/300",     desc: "Grade 42.5R, 50kg bag, fast-setting." },
  { id: "p18", name: "18V Cordless Drill",                price: 62000,  category: "building",    sub: "Tools & Hardware",  sellerId: "u_seller1", stock: 15,  image: "https://picsum.photos/seed/drill/400/300",      desc: "18V Li-ion, 2 batteries, carry case." },

  // Solar & Generators
  { id: "p19", name: "1.5KVA Solar Inverter",             price: 285000, category: "solar",       sub: "Inverters",         sellerId: "u_seller2", stock: 10,  image: "https://picsum.photos/seed/inverter/400/300",   desc: "Pure sine wave, MPPT, LCD display." },
  { id: "p20", name: "200W Solar Panel",                  price: 95000,  category: "solar",       sub: "Solar Panels",      sellerId: "u_seller1", stock: 20,  image: "https://picsum.photos/seed/panel/400/300",      desc: "Monocrystalline, 200W, weatherproof." },
  { id: "p21", name: "2.5KVA Petrol Generator",           price: 320000, category: "solar",       sub: "Generators",        sellerId: "u_seller2", stock: 6,   image: "https://picsum.photos/seed/generator/400/300",  desc: "2.5KVA, manual start, low fuel consumption." },

  // Health & Beauty
  { id: "p22", name: "Shea Butter Body Lotion (500ml)",   price: 6500,   category: "health",      sub: "Skincare",          sellerId: "u_seller1", stock: 100, image: "https://picsum.photos/seed/lotion/400/300",     desc: "Pure shea, natural, for all skin types." },
  { id: "p23", name: "Hair Dryer 2000W",                  price: 18500,  category: "health",      sub: "Hair Care",         sellerId: "u_seller2", stock: 30,  image: "https://picsum.photos/seed/dryer/400/300",      desc: "2000W, 2 speeds, cool shot button." },

  // Groceries
  { id: "p24", name: "5kg Premium Rice",                  price: 9500,   category: "groceries",   sub: "Staples",           sellerId: "u_seller2", stock: 200, image: "https://picsum.photos/seed/rice/400/300",       desc: "Long-grain parboiled, stone-free, 5kg." },

  // Sports
  { id: "p25", name: "Nike Running Shoes",                price: 55000,  category: "sports",      sub: "Footwear",          sellerId: "u_seller1", stock: 20,  image: "https://picsum.photos/seed/running/400/300",    desc: "Lightweight, breathable, sizes 39-45." },
  { id: "p26", name: "Yoga Mat (6mm)",                    price: 9500,   category: "sports",      sub: "Fitness",           sellerId: "u_seller2", stock: 40,  image: "https://picsum.photos/seed/yoga/400/300",       desc: "Non-slip, 6mm, carrying strap included." },

  // Baby & Kids
  { id: "p27", name: "Baby Stroller (Foldable)",          price: 85000,  category: "baby",        sub: "Strollers",         sellerId: "u_seller2", stock: 10,  image: "https://picsum.photos/seed/stroller/400/300",   desc: "Foldable, adjustable canopy, storage basket." },

  // Automotive
  { id: "p28", name: "Car Phone Holder",                  price: 4500,   category: "automotive",  sub: "Car Accessories",   sellerId: "u_seller1", stock: 100, image: "https://picsum.photos/seed/holder/400/300",     desc: "Universal, 360° rotation, dashboard mount." },
];

const SEED_ORDERS = [
  {
    id: "ORD-1001", userId: "u_buyer",
    items: [
      { productId: "p14", name: "13A Double Wall Socket", price: 3500, qty: 2, sellerId: "u_seller2" },
      { productId: "p04", name: "Wireless Earbuds Pro",   price: 22500, qty: 1, sellerId: "u_seller1" },
    ],
    subtotal: 29500, delivery: 2000, total: 31500,
    status: "delivered", paymentMethod: "Pay on Delivery",
    shipping: { name: "John Derick", phone: "+234 800 000 0004", address: "12 Admiralty Way", city: "Lekki, Lagos" },
    createdAt: "2026-10-10T10:00:00Z",
  },
  {
    id: "ORD-1002", userId: "u_buyer",
    items: [
      { productId: "p01", name: "Samsung Galaxy A15 (128GB)", price: 185000, qty: 1, sellerId: "u_seller2" },
    ],
    subtotal: 185000, delivery: 0, total: 185000,
    status: "shipped", paymentMethod: "Pay on Delivery",
    shipping: { name: "John Derick", phone: "+234 800 000 0004", address: "12 Admiralty Way", city: "Lekki, Lagos" },
    createdAt: "2026-10-15T14:30:00Z",
  },
  {
    id: "ORD-1003", userId: "u_buyer",
    items: [
      { productId: "p11", name: "Queen Duvet Set (4pcs)",     price: 42000, qty: 1, sellerId: "u_seller2" },
      { productId: "p12", name: "Wall Art Canvas (Set of 3)", price: 18000, qty: 1, sellerId: "u_seller1" },
    ],
    subtotal: 60000, delivery: 2000, total: 62000,
    status: "pending", paymentMethod: "Pay on Delivery",
    shipping: { name: "John Derick", phone: "+234 800 000 0004", address: "12 Admiralty Way", city: "Lekki, Lagos" },
    createdAt: "2026-10-20T09:15:00Z",
  },
];

// ----- Seed (idempotent) -----
function seedDatabase() {
  if (!localStorage.getItem("bm_users"))    localStorage.setItem("bm_users",    JSON.stringify(SEED_USERS));
  if (!localStorage.getItem("bm_products")) localStorage.setItem("bm_products", JSON.stringify(SEED_PRODUCTS));
  if (!localStorage.getItem("bm_orders"))   localStorage.setItem("bm_orders",   JSON.stringify(SEED_ORDERS));
}

// ----- Product CRUD -----
function getProducts()      { return JSON.parse(localStorage.getItem("bm_products") || "[]"); }
function saveProducts(list) { localStorage.setItem("bm_products", JSON.stringify(list)); }
function getProduct(id)     { return getProducts().find(p => p.id === id); }

function addProduct(data) {
  const products = getProducts();
  const p = { id: "p_" + Date.now(), ...data, createdAt: new Date().toISOString() };
  products.unshift(p);
  saveProducts(products);
  return p;
}
function updateProduct(id, patch) {
  saveProducts(getProducts().map(p => p.id === id ? { ...p, ...patch } : p));
}
function deleteProduct(id) {
  saveProducts(getProducts().filter(p => p.id !== id));
}

// ----- Filter/sort/search -----
function filterProducts({ q = "", cat = "all", sub = "all", sort = "default" } = {}) {
  let list = getProducts();
  if (cat && cat !== "all")  list = list.filter(p => p.category === cat);
  if (sub && sub !== "all")  list = list.filter(p => p.sub === sub);
  if (q) {
    const s = q.toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(s) || (p.desc || "").toLowerCase().includes(s));
  }
  if (sort === "low")  list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

// ----- Card HTML (used by every grid) -----
function productCardHTML(p) {
  return `
    <article class="product-card">
      <a href="/pages/product.html?id=${p.id}" class="thumb">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </a>
      <div class="body">
        <span class="cat-tag">${getCategoryName(p.category)}</span>
        <h3><a href="/pages/product.html?id=${p.id}">${p.name}</a></h3>
        <div class="price">${formatPrice(p.price)}</div>
      </div>
    </article>`;
}