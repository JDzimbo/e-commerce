// ============================================================
// JDstore — Cart (localStorage) + Wishlist (Firestore)
// ============================================================

// ----- CART -----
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
    setTimeout(() => location.href = pathToRoot() + "pages/login.html", 700);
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

// ----- WISHLIST (Firestore) -----
let _wishlistCache = null;

async function getWishlist() {
  const user = getUser();
  if (!user) return [];
  
  if (_wishlistCache) return _wishlistCache;
  
  try {
    const doc = await db.collection("wishlists").doc(user.id).get();
    _wishlistCache = doc.exists ? (doc.data().productIds || []) : [];
    return _wishlistCache;
  } catch (err) {
    console.error("Failed to load wishlist:", err);
    return [];
  }
}

async function saveWishlist(productIds) {
  const user = getUser();
  if (!user) return;
  
  _wishlistCache = productIds;
  
  try {
    await db.collection("wishlists").doc(user.id).set({
      productIds,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  } catch (err) {
    console.error("Failed to save wishlist:", err);
    throw err;
  }
}

async function isInWishlist(productId) {
  const list = await getWishlist();
  return list.includes(productId);
}

async function toggleWishlist(productId) {
  if (!getUser()) {
    toast("Please sign in to save items", "error");
    setTimeout(() => location.href = pathToRoot() + "pages/login.html", 700);
    return false;
  }
  
  try {
    const list = await getWishlist();
    const idx = list.indexOf(productId);
    
    if (idx >= 0) {
      list.splice(idx, 1);
      await saveWishlist(list);
      toast("Removed from wishlist", "info");
      return false;
    } else {
      list.push(productId);
      await saveWishlist(list);
      toast("Saved to wishlist ♡", "success");
      return true;
    }
  } catch (err) {
    toast("Failed to update wishlist", "error");
    return false;
  }
}