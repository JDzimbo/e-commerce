// ============================================================
// JDstore — Product detail page logic
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  const mount = document.getElementById("productDetails");
  if (!mount) return;

  const id = new URLSearchParams(location.search).get("id");
  const p = getProduct(id);

  if (!p) {
    mount.innerHTML = `
      <div class="empty">
        <div class="icon">❓</div>
        <h2>Product not found</h2>
        <a class="btn btn-primary" href="/pages/products.html">Back to shop</a>
      </div>`;
    return;
  }

  const users  = JSON.parse(localStorage.getItem("bm_users") || "[]");
  const seller = users.find(u => u.id === p.sellerId);

  mount.innerHTML = `
    <div class="grid grid-2" style="align-items:start">
      <img src="${p.image}" alt="${p.name}"
           style="border-radius:var(--radius-lg);width:100%">
      <div>
        <span class="cat-tag">${getCategoryName(p.category)} · ${p.sub || ""}</span>
        <h1 style="margin:12px 0">${p.name}</h1>
        <div class="price-lg">${formatPrice(p.price)}</div>
        <p style="margin:16px 0">${p.desc || ""}</p>
        <p><small>Sold by <strong>${seller ? seller.name : "Unknown"}</strong>
           · In stock: ${p.stock}</small></p>
        <div class="flex gap-8 mt-24">
          <input id="qty" type="number" min="1" max="${p.stock}" value="1"
                 class="form-control" style="width:90px">
          <button class="btn btn-primary" id="addBtn">Add to Cart</button>
          <button class="btn btn-outline" id="wishBtn">♡ Wishlist</button>
        </div>
      </div>
    </div>`;

  document.getElementById("addBtn").onclick = () =>
    addToCart(p.id, Math.max(1, Number(document.getElementById("qty").value) || 1));

  document.getElementById("wishBtn").onclick = () => {
    toast("Saved to wishlist", "success");
  };
});