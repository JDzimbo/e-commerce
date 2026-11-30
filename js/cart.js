// ============================================================
// JDstore — Cart (per user, stored in localStorage)
// ============================================================

function cartKey() {
  const u = getUser();
  return u ? "bm_cart_" + u.id : null;
}
function getCart() {
  const k = cartKey();
  return k ? JSON.parse(localStorage.getItem(k) || "[]") : [];
}
function saveCart(items) {
  const k = cartKey();
  if (k) {
    localStorage.setItem(k, JSON.stringify(items));
    refreshCartBadge();
  }
}
function cartCount() {
  return getCart().reduce((s, i) => s + i.qty, 0);
}

function addToCart(productId, qty = 1) {
  if (!getUser()) {
    toast("Please sign in to add to cart", "error");
    setTimeout(() => location.href = "/pages/login.html", 700);
    return;
  }
  const cart = getCart();
  const row = cart.find(i => i.productId === productId);
  if (row) row.qty += qty;
  else cart.push({ productId, qty });
  saveCart(cart);
  toast("Added to cart", "success");
}
function updateCartQty(productId, qty) {
  saveCart(getCart().map(i =>
    i.productId === productId ? { ...i, qty: Math.max(1, qty) } : i
  ));
}
function removeFromCart(productId) {
  saveCart(getCart().filter(i => i.productId !== productId));
}
function clearCart() {
  saveCart([]);
}

function refreshCartBadge() {
  const badge = document.querySelector(".cart-badge");
  if (!badge) return;
  const n = cartCount();
  badge.textContent = n;
  badge.style.display = n > 0 ? "" : "none";
}