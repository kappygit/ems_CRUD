// / Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth}from "firebase/auth"
import {getFirestore} from "firebase/firestore"



// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
apiKey: "AIzaSyDmIWVzEDy7jG0W7m17ls0pKc3IHX1EsDE",
  authDomain: "crud-ems-a0357.firebaseapp.com",
  projectId: "crud-ems-a0357",
  storageBucket: "crud-ems-a0357.firebasestorage.app",
  messagingSenderId: "712823974360",
  appId: "1:712823974360:web:b214f694319c52824b2aad"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
export let __AUTH = getAuth(firebaseApp)
export let __DB = getFirestore(firebaseApp)

export default firebaseApp;
