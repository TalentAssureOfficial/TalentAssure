import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";

import "./Auth.css";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Signup successful ✅");
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        alert("Account already exists. Please login.");
      } else {
        alert(error.message);
      }
    }
  };

  const provider = new GoogleAuthProvider();

  const signupWithGoogle = async () => {
    try {
      await signInWithPopup(auth, provider);
      alert("Google signup successful ✅");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Signup</h2>

        <input
          type="email"
          placeholder="Email"
         value={email || ""}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="password-box">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
        value={password || ""}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>

        <button onClick={handleSignup}>Signup</button>
        <button onClick={signupWithGoogle}>Signup with Google</button>
      </div>
    </div>
  );
}
