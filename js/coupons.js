// ============================================================
// JDstore — Coupon Codes
// ============================================================

// Validate and calculate discount for a coupon
async function validateCoupon(code, subtotal) {
  if (!code) throw new Error("Please enter a coupon code");

  const normalized = code.trim().toUpperCase();
  
  const snap = await db.collection("coupons")
    .where("code", "==", normalized)
    .get();

  if (snap.empty) throw new Error("Invalid coupon code");

  const doc = snap.docs[0];
  const coupon = { id: doc.id, ...doc.data() };

  if (!coupon.active) throw new Error("This coupon is no longer active");

  if (coupon.expiresAt) {
    const expiry = coupon.expiresAt.toDate ? coupon.expiresAt.toDate() : new Date(coupon.expiresAt);
    if (new Date() > expiry) throw new Error("This coupon has expired");
  }

  if (coupon.usageLimit && coupon.usageCount >= coupon.usageLimit) {
    throw new Error("This coupon has been fully redeemed");
  }

  if (coupon.minOrder && subtotal < coupon.minOrder) {
    throw new Error(`Minimum order of ₦${coupon.minOrder.toLocaleString()} required for this coupon`);
  }

  let discount = 0;
  if (coupon.type === "percentage") {
    discount = Math.round(subtotal * (coupon.value / 100));
  } else {
    discount = Math.min(coupon.value, subtotal);
  }

  return {
    couponId: coupon.id,
    code: coupon.code,
    type: coupon.type,
    value: coupon.value,
    discount,
    description: coupon.description || ""
  };
}

// Increment usage count when a coupon is used
async function recordCouponUsage(couponId) {
  if (!couponId) return;
  try {
    const ref = db.collection("coupons").doc(couponId);
    const doc = await ref.get();
    if (!doc.exists) return;
    const current = doc.data().usageCount || 0;
    await ref.update({ usageCount: current + 1 });
  } catch (err) {
    console.error("Failed to record coupon usage:", err);
  }
}

// List all coupons (admin only, but rules should handle access)
async function getAllCoupons() {
  const snap = await db.collection("coupons").get();
  return snap.docs
    .map(d => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (b.createdAt?.toMillis() || 0) - (a.createdAt?.toMillis() || 0));
}