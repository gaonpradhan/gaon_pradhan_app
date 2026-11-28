
import {
  initializeApp
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithRedirect,
  getRedirectResult,
  onAuthStateChanged,
  signOut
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

// Google-ৰে প্ৰৱেশ
$("googleLoginBtn").onclick = async () => {
  try {
    $("googleLoginBtn").disabled = true;
    await signInWithRedirect(auth, provider);
  } catch (error) {
    message("প্ৰৱেশত সমস্যা: " + error.message);
    $("googleLoginBtn").disabled = false;
  }
};

// লগইন ফলাফল পৰীক্ষা
getRedirectResult(auth).catch(error => {
  message("Google Login সমস্যা: " + error.message);
});

// লগআউট
window.gpLogout = () => signOut(auth);

// লগইনৰ অৱস্থা
onAuthStateChanged(auth, user => {
  if (user) {
    $("loginGate").style.display = "none";
    $("appShell").style.display = "block";
    $("signedInAs").textContent =
      "লগইন: " + (user.email || user.displayName || "Google Account");
    window.gpLoadCloudRecords?.();
  } else {
    $("appShell").style.display = "none";
    $("loginGate").style.display = "block";
  }
});

// পঞ্জীয়ন তথ্য কেৱল নিজৰ মোবাইলত ৰাখিব
window.gpCloud = {
  async saveProfile(profile) {
    localStorage.setItem("gp_profile", JSON.stringify(profile));
  }
};
