
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAyN5gppRSscSt-Ja490eYOdwUUafbcRb4",
  authDomain: "projecttasksapp-e7bbc.firebaseapp.com",
  projectId: "projecttasksapp-e7bbc",
  storageBucket: "projecttasksapp-e7bbc.firebasestorage.app",
  messagingSenderId: "481611688827",
  appId: "1:481611688827:web:46ae7fa30c0b2041222bde"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);