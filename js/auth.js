// ============================================================
// JDstore — Authentication & session (buyer + seller signup)
// ============================================================

function getSession() {
  try { return JSON.parse(localStorage.getItem("bm_session")) || null; }
  catch { return null; }
}

function getUser() {
  const s = getSession();
  if (!s) return null;
  const users = JSON.parse(localStorage.getItem("bm_users") || "[]");
  return users.find(u => u.id === s.userId) || null;
}

function signup({ name, email, phone, password, role = "buyer", businessName = "", businessAddress = "" }) {
  const users = JSON.parse(localStorage.getItem("bm_users") || "[]");
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error("Email already registered");
  }

  const user = {
    id: "u_" + Date.now(),
    name, email, phone, password,
    role,
    status: role === "seller" ? "pending" : "active",
    businessName: role === "seller" ? businessName : "",
    businessAddress: role === "seller" ? businessAddress : "",
    address: "",
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  localStorage.setItem("bm_users", JSON.stringify(users));
  localStorage.setItem("bm_session", JSON.stringify({ userId: user.id }));
  return user;
}

function login(email, password) {
  const users = JSON.parse(localStorage.getItem("bm_users") || "[]");
  const user = users.find(u =>
    u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) throw new Error("Invalid email or password");
  if (user.status === "suspended") throw new Error("Account suspended — contact support");
  localStorage.setItem("bm_session", JSON.stringify({ userId: user.id }));
  return user;
}

function logout() {
  localStorage.removeItem("bm_session");
}

function requireRole(roles) {
  const arr = Array.isArray(roles) ? roles : [roles];
  const u = getUser();
  if (!u || !arr.includes(u.role)) {
    const back = encodeURIComponent(location.pathname + location.search);
    toast("Please sign in to continue", "error");
    setTimeout(() => location.href = "/pages/login.html?redirect=" + back, 700);
    return false;
  }
  return true;
}

function dashboardFor(role) {
  return role === "admin"  ? "/pages/admin/dashboard.html"
       : role === "seller" ? "/pages/seller/dashboard.html"
       : "/pages/account.html";
}

// Approve a pending seller (used by admin panel)
function approveSeller(userId) {
  const users = JSON.parse(localStorage.getItem("bm_users") || "[]");
  const idx = users.findIndex(u => u.id === userId && u.role === "seller");
  if (idx === -1) throw new Error("Seller not found");
  users[idx].status = "active";
  localStorage.setItem("bm_users", JSON.stringify(users));
}

function suspendSeller(userId) {
  const users = JSON.parse(localStorage.getItem("bm_users") || "[]");
  const idx = users.findIndex(u => u.id === userId && u.role === "seller");
  if (idx === -1) throw new Error("Seller not found");
  users[idx].status = "suspended";
  localStorage.setItem("bm_users", JSON.stringify(users));
}