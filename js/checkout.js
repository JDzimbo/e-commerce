// ============================================================
// JDstore — Orders + Email Confirmation (EmailJS)
// ============================================================

// Initialize EmailJS with your Public Key
if (typeof emailjs !== 'undefined') {
  emailjs.init("GFZCWuAoPGiChiumd");
}

async function placeOrder(shipping) {
  const user = getUser();
  if (!user) throw new Error("Please sign in");

  const cart = getCart();
  if (!cart.length) throw new Error("Your cart is empty");

  const products = await getProducts();
  
  const items = cart.map(c => {
    const p = products.find(x => x.id === c.productId);
    if (!p) throw new Error("A product in your cart is no longer available");
    return { productId: p.id, name: p.name, price: p.price, qty: c.qty, sellerId: p.sellerId };
  });

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = subtotal >= CONFIG.FREE_DELIVERY_OVER ? 0 : CONFIG.DELIVERY_FEE;
  const total = subtotal + delivery;

  const orderData = {
    userId: user.id,
    items, subtotal, delivery, total,
    status: "pending",
    paymentMethod: "Pay on Delivery",
    shipping,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  };

  // 1. Save order to Firestore
  const docRef = await db.collection("orders").add(orderData);
  const orderId = docRef.id;

  // 2. Clear cart
  clearCart();

  // 3. Send confirmation email (non-blocking)
  if (typeof emailjs !== 'undefined') {
    const templateParams = {
      to_name: user.name || "Customer",
      to_email: user.email,
      order_id: orderId.slice(-6).toUpperCase(),
      total: total.toLocaleString(),
      payment_method: "Pay on Delivery",
    };

    emailjs.send("service_gb71yfi", "template_pdubwcn", templateParams)
      .then(() => console.log("✅ Order confirmation email sent"))
      .catch((err) => console.error("❌ Email failed:", err));
  }

  return { id: orderId, ...orderData };
}

async function getOrder(id) {
  const doc = await db.collection("orders").doc(id).get();
  return doc.exists ? { id: doc.id, ...doc.data() } : null;
}

async function getUserOrders(userId) {
  const snapshot = await db.collection("orders")
    .where("userId", "==", userId)
    .get();
    
  let orders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  orders.sort((a, b) => b.createdAt?.toMillis() - a.createdAt?.toMillis());
  return orders;
}

async function updateOrderStatus(orderId, status) {
  await db.collection("orders").doc(orderId).update({ status });
}