import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getFirestore, doc, setDoc, getDoc, collection, getDocs, deleteDoc } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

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
const db = getFirestore(app);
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

onAuthStateChanged(auth, async user => {
  if (user) {
    window.gpSetCurrentUser?.(user.uid);
    $("loginGate").style.display = "none";
    $("appShell").style.display = "block";
    $("signedInAs").textContent = "লগইন: " + (user.email || user.displayName);
    try {\n      const cloudProfile = await window.gpCloud.loadProfile();\n      if (cloudProfile) window.gpApplyCloudProfile?.(cloudProfile);\n      const cloudRecords = await window.gpCloud.loadRecords();\n      window.gpReplaceRecordsFromCloud?.(cloudRecords);\n    } catch (error) {\n      message("অনলাইন তথ্য পঢ়াত সমস্যা: " + error.message);\n    }\n    window.gpLoadCloudRecords?.();
  } else {
    window.gpSetCurrentUser?.(null);
    $("appShell").style.display = "none";
    $("loginGate").style.display = "block";
  }
});

window.gpCloud = {
  async saveProfile(profile) {
    const user = auth.currentUser;
    if (!user) throw new Error("প্ৰথমে Google একাউণ্টেৰে প্ৰৱেশ কৰা।");
    await setDoc(doc(db, "users", user.uid, "profile", "main"), profile);
    window.gpLocalSet?.("gp_profile", JSON.stringify(profile));
  },
  async loadProfile() {
    const user = auth.currentUser;
    if (!user) return null;
    const snap = await getDoc(doc(db, "users", user.uid, "profile", "main"));
    return snap.exists() ? snap.data() : null;
  },
  async saveRecord(record) {
    const user = auth.currentUser;
    if (!user) throw new Error("প্ৰথমে Google একাউণ্টেৰে প্ৰৱেশ কৰা।");
    await setDoc(doc(db, "users", user.uid, "records", String(record.id)), record);
  },
  async loadRecords() {
    const user = auth.currentUser;
    if (!user) return [];
    const snap = await getDocs(collection(db, "users", user.uid, "records"));
    return snap.docs.map(item => item.data()).sort((a,b) => String(b.savedAt||"").localeCompare(String(a.savedAt||"")));
  },
  async deleteRecord(recordId) {
    const user = auth.currentUser;
    if (!user) throw new Error("প্ৰথমে Google একাউণ্টেৰে প্ৰৱেশ কৰা।");
    await deleteDoc(doc(db, "users", user.uid, "records", String(recordId)));
  }
};
