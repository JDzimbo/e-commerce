// ============================================================
// JDstore — Firebase Authentication & Roles
// ============================================================

function getUser() {
  const u = localStorage.getItem("bm_user");
  return u ? JSON.parse(u) : null;
}

function setUser(userData) {
  if (userData) {
    localStorage.setItem("bm_user", JSON.stringify(userData));
  } else {
    localStorage.removeItem("bm_user");
  }
}

async function signup({ name, email, phone, password, role = "buyer", businessName = "", businessAddress = "" }) {
  try {
    const userCredential = await auth.createUserWithEmailAndPassword(email, password);
    const user = userCredential.user;

    const userData = {
      id: user.uid,
      name, email, phone, role,
      status: role === "seller" ? "pending" : "active",
      businessName, businessAddress,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    // Save to Firestore
    await db.collection("users").doc(user.uid).set(userData);

    // Save to local session for quick UI reads
    setUser(userData);
    return userData;
  } catch (err) {
    throw new Error(err.message);
  }
}

async function login(email, password) {
  try {
    const userCredential = await auth.signInWithEmailAndPassword(email, password);
    const user = userCredential.user;

    // Fetch role from Firestore
    const doc = await db.collection("users").doc(user.uid).get();
    if (doc.exists) {
      const data = doc.data();
      setUser({
        id: user.uid,
        name: data.name,
        email: user.email,
        role: data.role,
        status: data.status,
        businessName: data.businessName,
        businessAddress: data.businessAddress
      });
      return data;
    } else {
      throw new Error("User data not found in database");
    }
  } catch (err) {
    throw new Error("Invalid email or password");
  }
}

async function logout() {
  await auth.signOut();
  localStorage.removeItem("bm_user");
  const user = getUser();
  if (user) localStorage.removeItem("bm_cart_" + user.id);
}

function requireRole(roles) {
  const arr = Array.isArray(roles) ? roles : [roles];
  const u = getUser();
  if (!u || !arr.includes(u.role)) {
    toast("Please sign in to continue", "error");
    setTimeout(() => location.href = "../login.html", 700);
    return false;
  }
  return true;
}

function dashboardFor(role) {
  return role === "admin"  ? "admin/dashboard.html"
       : role === "seller" ? "seller/dashboard.html"
       : "account.html";
}

// --- ACCOUNT ACTIONS (Moved here so they are always available) ---

async function updateProfile(patch) {
  const user = getUser();
  if (!user) throw new Error("Not signed in");
  
  // Update Firestore
  await db.collection("users").doc(user.id).update(patch);
  
  // Update local session
  const updatedUser = { ...user, ...patch };
  setUser(updatedUser);
  
  toast("Profile updated", "success");
}

async function changePassword(current, next) {
  const user = getUser();
  if (!user) throw new Error("Not signed in");
  
  const authUser = auth.currentUser;
  if (!authUser) throw new Error("Not signed in");
  
  try {
    await authUser.updatePassword(next);
    toast("Password changed", "success");
  } catch (err) {
    if (err.code === "auth/requires-recent-login") {
      throw new Error("Please log out and log back in to change your password.");
    }
    throw new Error(err.message);
  }
}

async function becomeSeller(data) {
  const user = getUser();
  if (!user) throw new Error("Not signed in");
  
  await updateProfile({ role: "seller", ...data });
  
  // Update local user object
  user.role = "seller";
  user.status = "pending"; // New sellers need approval
  setUser(user);

  toast("You're now a seller! 🎉", "success");
  setTimeout(() => location.href = "seller/dashboard.html", 900);
}