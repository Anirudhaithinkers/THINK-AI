import { initializeApp } from "firebase/app";
import { getAuth, GithubAuthProvider, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "think-ai-5471d.firebaseapp.com",
  projectId: "think-ai-5471d",
  storageBucket: "think-ai-5471d.firebasestorage.app",
  messagingSenderId: "158294771055",
  appId: "1:158294771055:web:34e84a96a80966385ed49a"

};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();
