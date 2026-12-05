// ============================================================
// JDstore — Orders (Firebase Firestore)
// ============================================================

async function placeOrder(shipping) {
  const user = getUser();
  if (!user) throw new Error("Please sign in");

  const cart = getCart();
  if (!cart.length) throw new Error("Your cart is empty");

  const products = await getProducts(); // Fetch fresh product data
  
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

  // Save to Firestore
  const docRef = await db.collection("orders").add(orderData);
  
  clearCart();
  return { id: docRef.id, ...orderData };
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
  // Sort manually because Firestore requires a composite index for where + orderBy
  orders.sort((a, b) => b.createdAt?.toMillis() - a.createdAt?.toMillis());
  return orders;
}

async function updateOrderStatus(orderId, status) {
  await db.collection("orders").doc(orderId).update({ status });
}