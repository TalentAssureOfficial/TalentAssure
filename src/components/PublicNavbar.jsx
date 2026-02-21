import { Link } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";

import "./Navbar.css";

export default function  PublicNavbar() {
  const handleLogout = async () => {
    await signOut(auth);
    alert("Logged out successfully");
  };

  return (
    <nav className="navbar">
      {/* LEFT */}
      <div className="nav-left">
        <span className="brand">TalentAssure</span>
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}
