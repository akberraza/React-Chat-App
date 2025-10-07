import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCrLB4XO5_A2Q7SUCeGyqn-ZGJjs2WY4UU",
  authDomain: "hackathon-7c3a5.firebaseapp.com",
  databaseURL:
    "https://hackathon-7c3a5-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "hackathon-7c3a5",
  storageBucket: "hackathon-7c3a5.appspot.com",
  messagingSenderId: "482702748399",
  appId: "1:482702748399:web:5ccc1d43eec496d215891a",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
