// ============================================================
// JDstore — Shared UI helpers + navbar/footer injection
// Load AFTER config.js, auth.js, cart.js, products.js
// ============================================================

const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// ----- Toast -----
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

// ----- Navbar -----
function buildNavbar() {
  const user  = getUser();
  const count = cartCount();

  const links = [
    `<a href="/index.html">Home</a>`,
    `<a href="/pages/products.html">Shop</a>`,
  ];
  if (user?.role === "seller") links.push(`<a href="/pages/seller/dashboard.html">Seller</a>`);
  if (user?.role === "admin")  links.push(`<a href="/pages/admin/dashboard.html">Admin</a>`);

  const account = user
    ? `<a href="/pages/account.html">Hi, ${user.name.split(" ")[0]}</a>
       <a href="#" data-logout>Logout</a>`
    : `<a href="/pages/login.html">Login</a>
       <a href="/pages/signup.html" class="btn btn-primary btn-sm">Sign up</a>`;

  return `
    <header class="navbar">
      <div class="container navbar-inner">
        <a href="/index.html" class="logo">JD<span>store</span></a>
        <form class="search-bar"
              onsubmit="event.preventDefault(); location.href='/pages/products.html?q='+encodeURIComponent(this.q.value)">
          <input name="q" placeholder="Search products…">
          <button type="submit">🔍</button>
        </form>
        <nav class="nav-links">
          ${links.join("")}
          <a href="/pages/wishlist.html" title="Wishlist">♡</a>
          <a href="/pages/cart.html" class="cart-link" title="Cart">🛒
            <span class="cart-badge" style="display:${count > 0 ? "" : "none"}">${count}</span>
          </a>
          ${account}
        </nav>
      </div>
    </header>`;
}

// ----- Footer -----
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
        <div class="footer-bottom">
          © ${new Date().getFullYear()} JDstore. All rights reserved.
        </div>
      </div>
    </footer>`;
}

// ----- Logout handler -----
document.addEventListener("click", (e) => {
  if (e.target.matches("[data-logout]")) {
    e.preventDefault();
    logout();
    toast("Logged out", "info");
    setTimeout(() => location.href = "/index.html", 500);
  }
});

// ----- Auto-init -----
document.addEventListener("DOMContentLoaded", () => {
  seedDatabase();

  const navMount  = $("[data-navbar]");
  const footMount = $("[data-footer]");
  if (navMount)  navMount.outerHTML  = buildNavbar();
  if (footMount) footMount.outerHTML = buildFooter();
});
