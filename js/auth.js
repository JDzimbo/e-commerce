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

async function signup({ 
  name, email, phone, password, 
  role = "buyer", 
  businessName = "", businessAddress = "",
  bankName = "", accountNumber = "", accountName = ""
}) {
  try {
    const userCredential = await auth.createUserWithEmailAndPassword(email, password);
    const user = userCredential.user;

    await user.sendEmailVerification();

    const userData = {
      id: user.uid,
      name, email, phone, role,
      status: role === "seller" ? "pending" : "active",
      businessName, businessAddress,
      bankName, accountNumber, accountName,   // ← new
      paystackSubaccountCode: "",              // ← filled in later when admin creates subaccount
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    await db.collection("users").doc(user.uid).set(userData);

    await auth.signOut();
    setUser(null);
    
    return userData;
  } catch (err) {
    throw new Error(err.message);
  }
}
async function login(email, password) {
  try {
    const userCredential = await auth.signInWithEmailAndPassword(email, password);
    const user = userCredential.user;

    // 3. Block login if email is not verified
    if (!user.emailVerified) {
      await auth.signOut();
      throw new Error("Please check your email and click the verification link before logging in.");
    }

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
    throw new Error(err.message || "Invalid email or password");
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

// --- ACCOUNT ACTIONS ---

async function updateProfile(patch) {
  const user = getUser();
  if (!user) throw new Error("Not signed in");
  
  await db.collection("users").doc(user.id).update(patch);
  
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
  
  user.role = "seller";
  user.status = "pending";
  setUser(user);

  toast("You're now a seller! 🎉", "success");
  setTimeout(() => location.href = "seller/dashboard.html", 900);
}