// ============================================================
// JDstore — Products (Firestore, no cache)
// ============================================================

async function getProducts() {
  const snapshot = await db.collection("products").get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

async function getProduct(id) {
  const doc = await db.collection("products").doc(id).get();
  return doc.exists ? { id: doc.id, ...doc.data() } : null;
}

async function addProduct(data) {
  const docRef = await db.collection("products").add({
    ...data,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  });
  return docRef.id;
}

async function updateProduct(id, patch) {
  await db.collection("products").doc(id).update(patch);
}

async function deleteProduct(id) {
  await db.collection("products").doc(id).delete();
}

async function filterProducts({ q = "", cat = "all", sort = "default" } = {}) {
  let list = await getProducts();
  if (cat && cat !== "all") list = list.filter(p => p.category === cat);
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

function productCardHTML(p) {
  const ratingHTML = p.ratingCount > 0
    ? `<div style="margin:4px 0;font-size:0.85rem">${starHTML(p.ratingAvg, "0.8rem")} <small class="muted">(${p.ratingCount})</small></div>`
    : "";
  
  return `
    <article class="product-card">
      <a href="${pathToRoot ? pathToRoot() : ''}pages/product.html?id=${p.id}" class="thumb">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </a>
      <div class="body">
        <span class="cat-tag">${getCategoryName(p.category)}</span>
        <h3><a href="${pathToRoot ? pathToRoot() : ''}pages/product.html?id=${p.id}">${p.name}</a></h3>
        ${ratingHTML}
        <div class="price">${formatPrice(p.price)}</div>
      </div>
    </article>`;
}