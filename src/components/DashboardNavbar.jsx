import { Link } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";


export default function DashboardNavbar() {
  const logout = async () => {
    await signOut(auth);
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <span className="brand">TalentAssure</span>
      </div>

      <div className="nav-right">
        <Link to="/dashboard">Home</Link>
        <Link to="/scorecard">View Scorecard</Link>
        <Link to="/certificate">View Certificate</Link>
        <button onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}
 