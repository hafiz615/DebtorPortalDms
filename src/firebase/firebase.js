import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC3gNzF8ULrLyTuQbOuW_iNI22xUV-cPTI",
  authDomain: "dms-debtor-portal.firebaseapp.com",
  projectId: "dms-debtor-portal",
  storageBucket: "dms-debtor-portal.appspot.com",
  messagingSenderId: "1065770135720",
  appId: "1:1065770135720:web:0092ec2b397eba2eb6929d",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export const db = getFirestore(app);
export default app;
