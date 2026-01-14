import { auth, db } from "./firebase-cdn.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

/* ================= REGISTER ================= */
async function register() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const fullname = document.getElementById("fullname").value;
  const phone = document.getElementById("phone").value;
  const description = document.getElementById("description").value;

  try {
    // 1. Create account
    const cred = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = cred.user;

    // 2. Save profile to Firestore
    await setDoc(doc(db, "users", user.uid), {
      email,
      fullname,
      phone,
      description,
      createdAt: new Date(),
    });

    window.location.href = "home.html";
  } catch (err) {
    alert(err.message);
  }
}

/* ================= LOGIN ================= */
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "home.html";
  } catch (err) {
    alert(err.message);
  }
}

/* ================= AUTH GUARD ================= */
onAuthStateChanged(auth, (user) => {
  if (
    !user &&
    (location.href.includes("home") || location.href.includes("edit"))
  ) {
    window.location.href = "index.html";
  }
});

/* ================= LOAD PROFILE ================= */
async function loadProfile() {
  const user = auth.currentUser;
  if (!user) return;

  const snap = await getDoc(doc(db, "users", user.uid));
  if (!snap.exists()) return;

  const data = snap.data();

  document.getElementById("email").value = data.email || "";
  document.getElementById("fullname").value = data.fullname || "";
  document.getElementById("phone").value = data.phone || "";
  document.getElementById("description").value = data.description || "";
}

/* ================= UPDATE PROFILE ================= */
async function updateProfile() {
  const user = auth.currentUser;
  if (!user) return;

  const fullname = document.getElementById("fullname").value;
  const phone = document.getElementById("phone").value;
  const description = document.getElementById("description").value;

  try {
    await updateDoc(doc(db, "users", user.uid), {
      fullname,
      phone,
      description,
      updatedAt: new Date(),
    });

    alert("Profile updated successfully 😎");
  } catch (err) {
    alert(err.message);
  }
}

/* ================= LOGOUT ================= */
document.getElementById("logoutBtn")?.addEventListener("click", () => {
  signOut(auth).then(() => (window.location.href = "index.html"));
});

/* ================= EVENT LISTENERS ================= */
document.getElementById("register")?.addEventListener("click", (e) => {
  e.preventDefault();
  register();
});

document.getElementById("login")?.addEventListener("click", (e) => {
  e.preventDefault();
  login();
});

document
  .getElementById("updateProfile")
  ?.addEventListener("click", (e) => {
    e.preventDefault();
    updateProfile();
  });

/* ================= INITIALIZE ================= */
if (location.pathname.includes("home")) {
  loadProfile();
}
