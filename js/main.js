// ============================================================
// JDstore — Shared UI helpers + navbar/footer + WhatsApp + Autocomplete + PWA
// Load AFTER config.js, auth.js, cart.js, products.js
// ============================================================

const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function toast(message, type = "info", ms = 2600) {
  let stack = document.querySelector(".toast-stack");
  if (!stack) {
    stack = document.createElement("div");
    stack.className = "toast-stack";
    document.body.appendChild(stack);
  }
  const t = document.createElement("div");
  t.className = `toast ${type}`;
  t.textContent = message;
  stack.appendChild(t);
  setTimeout(() => t.remove(), ms);
}

function pathToRoot() {
  const path = window.location.pathname;
  if (path.includes("/pages/seller/") || path.includes("/pages/admin/")) return "../../";
  if (path.includes("/pages/")) return "../";
  return "";
}

function buildNavbar() {
  const user  = getUser();
  const count = cartCount();
  const root  = pathToRoot();

  const links = [
    `<a href="${root}index.html">Home</a>`,
    `<a href="${root}pages/products.html">Shop</a>`,
  ];
  if (user?.role === "seller") links.push(`<a href="${root}pages/seller/dashboard.html">Seller</a>`);
  if (user?.role === "admin")  links.push(`<a href="${root}pages/admin/dashboard.html">Admin</a>`);

  const account = user
    ? `<a href="${root}pages/account.html">Hi, ${user.name.split(" ")[0]}</a>
       <a href="#" data-logout>Logout</a>`
    : `<a href="${root}pages/login.html">Login</a>
       <a href="${root}pages/signup.html" class="btn btn-primary btn-sm">Sign up</a>`;

  return `
    <header class="navbar">
      <div class="container navbar-inner">
        <a href="${root}index.html" class="logo">JD<span>store</span></a>
        <form class="search-bar"
              onsubmit="event.preventDefault(); location.href='${root}pages/products.html?q='+encodeURIComponent(this.q.value)">
          <input name="q" id="searchInput" placeholder="Search products…" autocomplete="off" oninput="handleSearchInput(this.value)">
          <div id="searchSuggestions" class="search-suggestions" style="display:none"></div>
          <button type="submit">🔍</button>
        </form>
        <nav class="nav-links">
          ${links.join("")}
          <a href="${root}pages/wishlist.html" title="Wishlist">♡</a>
          <a href="${root}pages/cart.html" class="cart-link" title="Cart">🛒
            <span class="cart-badge" style="display:${count > 0 ? "" : "none"}">${count}</span>
          </a>
          ${account}
        </nav>
      </div>
    </header>`;
}

function buildFooter() {
  const root = pathToRoot();
  const catLinks = CATEGORIES.slice(0, 6).map(c =>
    `<a href="${root}pages/products.html?cat=${c.slug}">${c.name}</a>`).join("");

  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <h4>JDstore</h4>
            <p style="color:#c9d8d2;font-size:0.9rem;">${CONFIG.TAGLINE}</p>
          </div>
          <div><h4>Shop</h4>${catLinks}</div>
          <div>
            <h4>Account</h4>
            <a href="${root}pages/account.html">My Account</a>
            <a href="${root}pages/orders.html">My Orders</a>
            <a href="${root}pages/wishlist.html">Wishlist</a>
            <a href="${root}pages/cart.html">Cart</a>
          </div>
          <div>
            <h4>Company & Support</h4>
            <a href="${root}pages/about.html">About Us</a>
            <a href="${root}pages/contact.html">Contact Us</a>
            <a href="${root}pages/help.html">Help Center</a>
            <a href="${root}pages/returns.html">Returns</a>
            <a href="${root}pages/terms.html">Terms of Service</a>
            <a href="${root}pages/privacy.html">Privacy Policy</a>
          </div>
        </div>
        <div class="footer-bottom">
          © ${new Date().getFullYear()} JDstore. All rights reserved.
        </div>
      </div>
    </footer>`;
}

// Floating WhatsApp button
function injectWhatsAppButton() {
  const phone = "2348140755356";

  if (location.pathname.includes("/admin/") || location.pathname.includes("/seller/")) {
    return;
  }

  let message = "Hi JDstore, I'd like to make an enquiry.";
  if (location.pathname.includes("product.html")) {
    const id = new URLSearchParams(location.search).get("id");
    if (id) {
      message = `Hi JDstore, I'm interested in this product: ${location.href}`;
    }
  }

  const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  const btn = document.createElement("a");
  btn.href = waUrl;
  btn.target = "_blank";
  btn.rel = "noopener noreferrer";
  btn.className = "whatsapp-float";
  btn.setAttribute("aria-label", "Chat on WhatsApp");
  btn.innerHTML = `
    <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  `;
  document.body.appendChild(btn);
}

// ============================================================
// Search Autocomplete
// ============================================================

let searchTimeout;
let cachedProductsForSearch = null;

async function handleSearchInput(query) {
  clearTimeout(searchTimeout);
  const box = document.getElementById("searchSuggestions");
  if (!box) return;

  const q = query.trim();
  if (q.length < 2) {
    box.style.display = "none";
    return;
  }

  searchTimeout = setTimeout(async () => {
    try {
      if (!cachedProductsForSearch) {
        cachedProductsForSearch = await getProducts();
      }

      const matches = cachedProductsForSearch
        .filter(p => 
          p.name.toLowerCase().includes(q.toLowerCase()) ||
          (p.desc || "").toLowerCase().includes(q.toLowerCase())
        )
        .slice(0, 6);

      if (!matches.length) {
        box.innerHTML = `<div class="suggestion-empty">No products found</div>`;
        box.style.display = "block";
        return;
      }

      box.innerHTML = matches.map(p => `
        <a href="${pathToRoot()}pages/product.html?id=${p.id}" class="suggestion-item">
          <div class="suggestion-image">
            ${p.image 
              ? `<img src="${p.image}" alt="">` 
              : `<div style="font-size:1.2rem;opacity:0.4">📦</div>`}
          </div>
          <div class="suggestion-info">
            <div class="suggestion-name">${p.name}</div>
            <div class="suggestion-price">${formatPrice(p.price)}</div>
          </div>
        </a>
      `).join("");
      box.style.display = "block";
    } catch (err) {
      console.error("Search failed:", err);
    }
  }, 250);
}

// Close suggestions when clicking outside
document.addEventListener("click", (e) => {
  const box = document.getElementById("searchSuggestions");
  const input = document.getElementById("searchInput");
  if (box && input && !input.contains(e.target) && !box.contains(e.target)) {
    box.style.display = "none";
  }
});

// Logout handler
document.addEventListener("click", async (e) => {
  if (e.target.matches("[data-logout]")) {
    e.preventDefault();
    await logout();
    toast("Logged out", "info");
    setTimeout(() => location.href = pathToRoot() + "index.html", 500);
  }
});

// ============================================================
// PWA Service Worker Registration
// ============================================================

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/e-commerce/service-worker.js")
        .then(reg => console.log("✅ Service worker registered"))
        .catch(err => console.warn("Service worker failed:", err));
    });
  }
}

// ============================================================
// Init
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  const navMount  = $("[data-navbar]");
  const footMount = $("[data-footer]");
  if (navMount)  navMount.outerHTML  = buildNavbar();
  if (footMount) footMount.outerHTML = buildFooter();
  injectWhatsAppButton();
  registerServiceWorker();
});