// ============================================================
// JDstore — Product Reviews
// ============================================================

// Get all reviews for a product
async function getProductReviews(productId) {
  const snap = await db.collection("reviews")
    .where("productId", "==", productId)
    .get();
  
  return snap.docs
    .map(doc => ({ id: doc.id, ...doc.data() }))
    .sort((a, b) => (b.createdAt?.toMillis() || 0) - (a.createdAt?.toMillis() || 0));
}

// Check if user has already reviewed this product
async function hasUserReviewed(userId, productId) {
  const snap = await db.collection("reviews")
    .where("userId", "==", userId)
    .where("productId", "==", productId)
    .get();
  return !snap.empty;
}

// Check if user has purchased this product (delivered order)
async function hasUserPurchased(userId, productId) {
  const snap = await db.collection("orders")
    .where("userId", "==", userId)
    .where("status", "==", "delivered")
    .get();
  
  for (const doc of snap.docs) {
    const order = doc.data();
    if (order.items && order.items.some(i => i.productId === productId)) {
      return true;
    }
  }
  return false;
}

// Submit a review
async function submitReview({ productId, userId, userName, rating, title, comment }) {
  // Verify purchase
  const purchased = await hasUserPurchased(userId, productId);
  if (!purchased) throw new Error("You can only review products you've purchased and received.");

  // Check duplicate
  const exists = await hasUserReviewed(userId, productId);
  if (exists) throw new Error("You've already reviewed this product.");

  // Save review
  await db.collection("reviews").add({
    productId,
    userId,
    userName: userName || "Anonymous",
    rating: Number(rating),
    title: title || "",
    comment: comment || "",
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  });

  // Update product's average rating and count
  await updateProductRating(productId);

  return true;
}

// Recalculate average rating for a product
async function updateProductRating(productId) {
  const snap = await db.collection("reviews")
    .where("productId", "==", productId)
    .get();
  
  const reviews = snap.docs.map(d => d.data());
  const count = reviews.length;
  const avg = count > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / count
    : 0;

  await db.collection("products").doc(productId).update({
    ratingAvg: Math.round(avg * 10) / 10,
    ratingCount: count
  });
}

// Star display helper
function starHTML(rating, size = "1rem") {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return `
    <span class="stars" style="font-size:${size};color:#f5b400;letter-spacing:1px">
      ${"★".repeat(full)}${half ? "⯨" : ""}${"☆".repeat(empty)}
    </span>`;
}