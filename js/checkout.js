// ============================================================
// JDstore — Orders + Emails + GA4 + Delivery Zones + Coupons + Stock
// ============================================================

if (typeof emailjs !== 'undefined') {
  emailjs.init("GFZCWuAoPGiChiumd");
}

async function placeOrder(shipping, coupon = null) {
  const user = getUser();
  if (!user) throw new Error("Please sign in");

  const cart = getCart();
  if (!cart.length) throw new Error("Your cart is empty");

  const products = await getProducts();
  
  const items = cart.map(c => {
    const p = products.find(x => x.id === c.productId);
    if (!p) throw new Error("A product in your cart is no longer available");
    if (p.stock < c.qty) throw new Error(`Only ${p.stock} of ${p.name} left in stock`);
    return { productId: p.id, name: p.name, price: p.price, qty: c.qty, sellerId: p.sellerId };
  });

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const cityFee = getDeliveryFee(shipping.city);
  const delivery = subtotal >= CONFIG.FREE_DELIVERY_OVER ? 0 : cityFee;
  const discount = coupon ? coupon.discount : 0;
  const total = subtotal + delivery - discount;

  const sellerIds = [...new Set(items.map(i => i.sellerId))];

  const orderData = {
    userId: user.id,
    items, subtotal, delivery, discount, total,
    sellerIds,
    deliveryCity: shipping.city,
    couponCode: coupon ? coupon.code : null,
    couponId: coupon ? coupon.couponId : null,
    status: "pending",
    paymentMethod: "Pay on Delivery",
    shipping,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  };

  // 1. Save order
  const docRef = await db.collection("orders").add(orderData);
  const orderId = docRef.id;
  const shortId = orderId.slice(-6).toUpperCase();

  // 2. HIDDEN FIX: Deduct Stock
  for (const item of items) {
    try {
      const productRef = db.collection("products").doc(item.productId);
      // Use increment to safely subtract from the current stock
      await productRef.update({
        stock: firebase.firestore.FieldValue.increment(-item.qty)
      });
    } catch (err) {
      console.error("Failed to deduct stock for " + item.name, err);
    }
  }

  // 3. Record coupon usage
  if (coupon && coupon.couponId) {
    await recordCouponUsage(coupon.couponId);
  }

  // 4. Clear cart
  clearCart();

  // 5. Buyer email
  if (typeof emailjs !== 'undefined') {
    const buyerParams = {
      to_name: user.name || "Customer",
      to_email: user.email,
      order_id: shortId,
      total: total.toLocaleString(),
      payment_method: "Pay on Delivery",
    };

    emailjs.send("service_xmv3r2h", "template_pdubwcn", buyerParams)
      .then(() => console.log("✅ Buyer email sent"))
      .catch((err) => console.error("❌ Buyer email failed:", err));
  }

  // 6. Seller emails
  if (typeof emailjs !== 'undefined' && sellerIds.length) {
    for (const sellerId of sellerIds) {
      try {
        const sellerDoc = await db.collection("users").doc(sellerId).get();
        if (!sellerDoc.exists) continue;

        const seller = sellerDoc.data();
        if (!seller.email) continue;

        const sellerItems = items.filter(i => i.sellerId === sellerId);
        const sellerGross = sellerItems.reduce((s, i) => s + i.price * i.qty, 0);
        const sellerEarnings = sellerGross - Math.round(sellerGross * 0.05);
        
        const itemsList = sellerItems
          .map(i => `- ${i.name} × ${i.qty} = ₦${(i.price * i.qty).toLocaleString()}`)
          .join("\n");

        const sellerParams = {
          seller_name: seller.businessName || seller.name || "Seller",
          seller_email: seller.email,
          order_id: shortId,
          buyer_name: user.name || "Customer",
          buyer_phone: shipping.phone || user.phone || "",
          shipping_address: shipping.address,
          shipping_city: shipping.city,
          items_list: itemsList,
          seller_earnings: `₦${sellerEarnings.toLocaleString()}`,
        };

        emailjs.send("service_xmv3r2h", "template_kdefo6j", sellerParams)
          .then(() => console.log(`✅ Seller email sent to ${seller.email}`))
          .catch((err) => console.error(`❌ Seller email failed for`, err));
          
      } catch (err) {
        console.error("❌ Error notifying seller:", err);
      }
    }
  }

  // 7. GA4 purchase event
  if (typeof gtag !== 'undefined') {
    gtag('event', 'purchase', {
      transaction_id: shortId,
      value: total,
      currency: 'NGN',
      tax: 0,
      shipping: delivery,
      coupon: coupon ? coupon.code : undefined,
      items: items.map(i => ({
        item_id: i.productId,
        item_name: i.name,
        price: i.price,
        quantity: i.qty
      }))
    });
    console.log("✅ GA4 purchase event sent");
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
  // 1. Get the order first to check the old status
  const orderDoc = await db.collection("orders").doc(orderId).get();
  if (!orderDoc.exists) throw new Error("Order not found");
  
  const order = orderDoc.data();
  const oldStatus = order.status;

  // 2. Update the order status
  await db.collection("orders").doc(orderId).update({ status });

  // 3. If changing to 'cancelled', restore the stock
  if (status === "cancelled" && oldStatus !== "cancelled") {
    for (const item of order.items) {
      try {
        await db.collection("products").doc(item.productId).update({
          stock: firebase.firestore.FieldValue.increment(item.qty)
        });
        console.log(`✅ Restored ${item.qty} of ${item.name}`);
      } catch (err) {
        console.error(`Failed to restore stock for ${item.name}:`, err);
      }
    }
  }
}