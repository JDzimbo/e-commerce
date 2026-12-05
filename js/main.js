// ============================================================
// JDstore — Shared UI helpers + navbar/footer injection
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

// Detect current folder depth to build relative paths
function pathToRoot() {
  // If we're in /pages/seller or /pages/admin, go 2 levels up
  // If we're in /pages, go 1 level up
  // If we're at root, no prefix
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
          <input name="q" placeholder="Search products…">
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
            <h4>Support</h4>
            <a href="${root}pages/help.html">Help Center</a>
            <a href="${root}pages/contact.html">Contact Us</a>
            <a href="${root}pages/returns.html">Returns</a>
          </div>
        </div>
        <div class="footer-bottom">
          © ${new Date().getFullYear()} JDstore. All rights reserved.
        </div>
      </div>
    </footer>`;
}

document.addEventListener("click", async (e) => {
  if (e.target.matches("[data-logout]")) {
    e.preventDefault();
    await logout();
    toast("Logged out", "info");
    setTimeout(() => location.href = pathToRoot() + "index.html", 500);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  seedDatabase();

  const navMount  = $("[data-navbar]");
  const footMount = $("[data-footer]");
  if (navMount)  navMount.outerHTML  = buildNavbar();
  if (footMount) footMount.outerHTML = buildFooter();
});