import { initializeApp } from "firebase/app";

import {getAuth} from "firebase/auth"
import {getFirestore} from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyD_prCx8UfTsmYD-NvfQqjSI0HkSJzuMno",
  authDomain: "musify-san.firebaseapp.com",
  projectId: "musify-san",
  storageBucket: "musify-san.firebasestorage.app",
  messagingSenderId: "140314755466",
  appId: "1:140314755466:web:72398b60c7ed3d92164873"
};

export const app = initializeApp(firebaseConfig);

export let _Auth= getAuth(app)
export let  _DB= getFirestore(app)