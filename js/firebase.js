// ============================================================
// JDstore — Firebase Init (App, Auth, Firestore, Storage)
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyDNdc-F0DbBENGPAuKEvNWjt4gAHlJ82j8",
  authDomain: "jdstore-d7cb4.firebaseapp.com",
  projectId: "jdstore-d7cb4",
  storageBucket: "jdstore-d7cb4.firebasestorage.app",
  messagingSenderId: "933381548881",
  appId: "1:933381548881:web:bfe4796a79989eb825c170"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const db   = firebase.firestore();

// Storage is optional (only works on pages that load firebase-storage-compat.js)
const storage = typeof firebase.storage === "function" ? firebase.storage() : null;