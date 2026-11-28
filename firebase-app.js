import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import {getAuth,RecaptchaVerifier,signInWithPhoneNumber,onAuthStateChanged,signOut} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import {getFirestore,collection,addDoc,getDocs,query,orderBy,deleteDoc,doc,setDoc,getDoc} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
const firebaseConfig={apiKey:"AIzaSyC-4EqbqI2cba6jGjUYzjc2bdztFXeQ2X0",authDomain:"gaon-pradhan.firebaseapp.com",projectId:"gaon-pradhan",storageBucket:"gaon-pradhan.firebasestorage.app",messagingSenderId:"753877864978",appId:"1:753877864978:web:0b46320c470c31e2f2becb",measurementId:"G-YRV1DDJ3J5"};
const app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app);
const $=id=>document.getElementById(id);let confirmation=null,recaptcha=null,user=null;
function message(t){$('authMsg').textContent=t;}
$('sendOtpBtn').onclick=async()=>{try{const phone=$('authPhone').value.trim();if(!/^\+[1-9]\d{7,14}$/.test(phone)){message('দেশৰ ক’ডসহ ম’বাইল নম্বৰ লিখা। উদাহৰণ: +9198XXXXXXXX');return;}$('sendOtpBtn').disabled=true;if(!recaptcha)recaptcha=new RecaptchaVerifier(auth,'recaptcha-container',{size:'normal'});confirmation=await signInWithPhoneNumber(auth,phone,recaptcha);$('otpArea').style.display='block';message('OTP পঠিওৱা হৈছে।');}catch(e){message('OTP পঠিওৱাত সমস্যা: '+e.code);if(recaptcha){recaptcha.clear();recaptcha=null;}}finally{$('sendOtpBtn').disabled=false;}};
$('verifyOtpBtn').onclick=async()=>{try{if(!confirmation)throw Error('আগতে OTP পঠিয়াওক');await confirmation.confirm($('authOtp').value.trim());}catch(e){message('OTP নিশ্চিত নহ’ল: '+(e.code||e.message));}};
window.gpLogout=()=>signOut(auth);
window.gpCloud={async saveProfile(profile){if(user)await setDoc(doc(db,'users',user.uid,'profile','main'),profile);}};
onAuthStateChanged(auth,async u=>{user=u;if(u){$('loginGate').style.display='none';$('appShell').style.display='block';$('signedInAs').textContent='লগইন: '+u.phoneNumber;try{const p=await getDoc(doc(db,'users',u.uid,'profile','main'));if(p.exists()){Object.entries(p.data()).forEach(([k,v])=>{if($(k))$(k).value=v;});window.updatePreview?.();}window.gpLoadCloudRecords?.();}catch(e){alert('অনলাইন তথ্য আনিব পৰা নগ’ল। Firebase Rules পৰীক্ষা কৰা।');}}else{$('appShell').style.display='none';$('loginGate').style.display='block';}});
