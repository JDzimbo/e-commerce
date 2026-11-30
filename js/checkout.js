// ============================================================
// JDstore — Orders & checkout
// ============================================================

function getOrders()      { return JSON.parse(localStorage.getItem("bm_orders") || "[]"); }
function saveOrders(list) { localStorage.setItem("bm_orders", JSON.stringify(list)); }
function getOrder(id)     { return getOrders().find(o => o.id === id); }

function placeOrder(shipping) {
  const user = getUser();
  if (!user) throw new Error("Please sign in");
  const cart = getCart();
  if (!cart.length) throw new Error("Your cart is empty");

  const products = getProducts();
  const items = cart.map(c => {
    const p = products.find(x => x.id === c.productId);
    if (!p) throw new Error("A product in your cart is no longer available");
    return { productId: p.id, name: p.name, price: p.price, qty: c.qty, sellerId: p.sellerId };
  });

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = subtotal >= CONFIG.FREE_DELIVERY_OVER ? 0 : CONFIG.DELIVERY_FEE;
  const total = subtotal + delivery;

  const order = {
    id: "ORD-" + Date.now().toString().slice(-6),
    userId: user.id,
    items, subtotal, delivery, total,
    status: "pending",
    paymentMethod: "Pay on Delivery",
    shipping,
    createdAt: new Date().toISOString(),
  };
  const orders = getOrders();
  orders.unshift(order);
  saveOrders(orders);
  clearCart();
  return order;
}

function updateOrderStatus(orderId, status) {
  saveOrders(getOrders().map(o => o.id === orderId ? { ...o, status } : o));
}

function userOrders(userId) {
  return getOrders().filter(o => o.userId === userId);
}

function sellerOrders(sellerId) {
  return getOrders()
    .map(o => ({ ...o, items: o.items.filter(i => i.sellerId === sellerId) }))
    .filter(o => o.items.length > 0);
}