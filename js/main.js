// ============================================================
// JDstore — Shared helpers + navbar/footer injection
// ============================================================

// ----- Short selectors -----
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// ----- Session (auth.js will provide signup/login; here we just read) -----
function getSession() {
  try { return JSON.parse(localStorage.getItem("bm_session")) || null; }
  catch { return null; }
}
function getUser() {
  const s = getSession();
  if (!s) return null;
  const users = JSON.parse(localStorage.getItem("bm_users") || "[]");
  return users.find(u => u.id === s.userId) || null;
}

// ----- Toast -----
function toast(message, type = "info", ms = 2600) {
  let stack = $(".toast-stack");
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

// ----- Role guard -----
// Call at the top of protected pages: requireRole("seller") or ["seller","admin"]
function requireRole(roles) {
  const arr = Array.isArray(roles) ? roles : [roles];
  const user = getUser();
  if (!user || !arr.includes(user.role)) {
    const back = encodeURIComponent(location.pathname + location.search);
    toast("Please sign in to continue", "error");
    setTimeout(() => location.href = `/pages/login.html?redirect=${back}`, 800);
    return false;
  }
  return true;
}

// ----- Navbar HTML (role-aware) -----
function buildNavbar() {
  const user = getUser();
  const cartCount = getCartCount();
  const links = [
    `<a href="/index.html">Home</a>`,
    `<a href="/pages/products.html">Shop</a>`,
  ];
  if (user?.role === "seller") links.push(`<a href="/pages/seller/dashboard.html">Seller</a>`);
  if (user?.role === "admin")  links.push(`<a href="/pages/admin/dashboard.html">Admin</a>`);

  const accountLink = user
    ? `<a href="/pages/account.html">Hi, ${user.name.split(" ")[0]}</a>
       <a href="#" data-logout>Logout</a>`
    : `<a href="/pages/login.html">Login</a>
       <a href="/pages/signup.html" class="btn btn-primary btn-sm">Sign up</a>`;

  return `
    <header class="navbar">
      <div class="container navbar-inner">
        <a href="/index.html" class="logo">JD<span>store</span></a>
        <form class="search-bar" onsubmit="event.preventDefault(); location.href='/pages/products.html?q='+encodeURIComponent(this.q.value)">
          <input name="q" placeholder="Search products…" />
          <button type="submit">🔍</button>
        </form>
        <nav class="nav-links">
          ${links.join("")}
          <a href="/pages/wishlist.html">♡</a>
          <a href="/pages/cart.html" class="cart-link">🛒
            ${cartCount > 0 ? `<span class="cart-badge">${cartCount}</span>` : ""}
          </a>
          ${accountLink}
        </nav>
      </div>
    </header>
  `;
}

// ----- Footer HTML -----
function buildFooter() {
  const catLinks = CATEGORIES.slice(0, 6).map(c =>
    `<a href="/pages/products.html?cat=${c.slug}">${c.name}</a>`).join("");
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
            <a href="/pages/account.html">My Account</a>
            <a href="/pages/orders.html">My Orders</a>
            <a href="/pages/wishlist.html">Wishlist</a>
          </div>
          <div>
            <h4>Support</h4>
            <a href="#">Help Center</a>
            <a href="#">Contact Us</a>
            <a href="#">Returns</a>
          </div>
        </div>
        <div class="footer-bottom">© ${new Date().getFullYear()} JDstore. All rights reserved.</div>
      </div>
    </footer>
  `;
}

// ----- Cart count helper (cart.js will define full cart ops) -----
function getCartCount() {
  const user = getUser();
  if (!user) return 0;
  try {
    const cart = JSON.parse(localStorage.getItem("bm_cart_" + user.id) || "[]");
    return cart.reduce((s, i) => s + i.qty, 0);
  } catch { return 0; }
}

// ----- Logout handler -----
document.addEventListener("click", (e) => {
  if (e.target.matches("[data-logout]")) {
    e.preventDefault();
    localStorage.removeItem("bm_session");
    toast("Logged out", "info");
    setTimeout(() => location.href = "/index.html", 500);
  }
});

// ----- Auto-inject navbar & footer -----
document.addEventListener("DOMContentLoaded", () => {
  const navMount = $("[data-navbar]");
  if (navMount) navMount.outerHTML = buildNavbar();
  const footMount = $("[data-footer]");
  if (footMount) footMount.outerHTML = buildFooter();
});