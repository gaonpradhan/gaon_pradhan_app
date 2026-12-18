import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut,
  setPersistence,
  browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyC-4EqbqI2cba6jGjUYzjc2bdztFXeQ2X0",
  authDomain: "gaon-pradhan.firebaseapp.com",
  projectId: "gaon-pradhan",
  storageBucket: "gaon-pradhan.firebasestorage.app",
  messagingSenderId: "753877864978",
  appId: "1:753877864978:web:0b46320c470c31e2f2becb",
  measurementId: "G-YRV1DDJ3J5"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const $ = id => document.getElementById(id);

function message(text) {
  if ($("authMsg")) $("authMsg").textContent = text;
}

$("googleLoginBtn").onclick = async () => {
  try {
    $("googleLoginBtn").disabled = true;
    message("Google-ৰে প্ৰৱেশ কৰি থকা হৈছে...");

    await setPersistence(auth, browserLocalPersistence);
    await signInWithPopup(auth, provider);

  } catch (error) {
    message("প্ৰৱেশত সমস্যা: " + error.code + " — " + error.message);
    $("googleLoginBtn").disabled = false;
  }
};

window.gpLogout = () => signOut(auth);

onAuthStateChanged(auth, user => {
  if (user) {
    window.gpSetCurrentUser?.(user.uid);
    $("loginGate").style.display = "none";
    $("appShell").style.display = "block";
    $("signedInAs").textContent = "লগইন: " + (user.email || user.displayName);
    window.gpLoadCloudRecords?.();
  } else {
    window.gpSetCurrentUser?.(null);
    $("appShell").style.display = "none";
    $("loginGate").style.display = "block";
  }
});

window.gpCloud = {
  async saveProfile(profile) {
    if (!auth.currentUser) throw new Error("প্ৰথমে Google একাউণ্টেৰে প্ৰৱেশ কৰা।");
    window.gpSetCurrentUser?.(auth.currentUser.uid);
    localStorage.setItem("gp_user_" + auth.currentUser.uid + "_gp_profile", JSON.stringify(profile));
  }
};
