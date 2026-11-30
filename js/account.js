// ============================================================
// JDstore — Account actions
// ============================================================

function updateProfile(patch) {
  const user = getUser();
  if (!user) throw new Error("Not signed in");
  const users = JSON.parse(localStorage.getItem("bm_users") || "[]");
  const idx = users.findIndex(u => u.id === user.id);
  users[idx] = { ...users[idx], ...patch };
  localStorage.setItem("bm_users", JSON.stringify(users));
  toast("Profile updated", "success");
}

function changePassword(current, next) {
  const user = getUser();
  if (!user) throw new Error("Not signed in");
  if (user.password !== current) throw new Error("Current password is incorrect");
  if (next.length < 6) throw new Error("New password must be at least 6 characters");
  updateProfile({ password: next });
  toast("Password changed", "success");
}

function becomeSeller(data) {
  updateProfile({ role: "seller", ...data });
  toast("You're now a seller! 🎉", "success");
  setTimeout(() => location.href = "/pages/seller/dashboard.html", 900);
}