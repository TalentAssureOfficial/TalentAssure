import { Routes, Route, Navigate } from "react-router-dom";


import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase/firebaseConfig";


import PublicNavbar from "./components/PublicNavbar";
import DashboardNavbar from "./components/DashboardNavbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Scorecard from "./pages/Scorecard";
import Certificate from "./pages/Certificate";

import TestTypes from "./pages/TestTypes";
import TestRules from "./pages/TestRules";

import TestEngine from "./pages/TestEngine";
import TestComplete from "./pages/TestComplete";



import AdminPanel from "./pages/AdminPanel";



function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  if (loading) return null;

  return (
    <div className="app-layout">
      {user ? <DashboardNavbar /> : <PublicNavbar />}

      <main className="app-content">
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
          <Route path="/signup" element={user ? <Navigate to="/dashboard" /> : <Signup />} />

          {/* Protected */}
          <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/scorecard" element={user ? <Scorecard /> : <Navigate to="/login" />} />
          <Route path="/certificate" element={user ? <Certificate /> : <Navigate to="/login" />} />

          {/* Test Flow */}
          <Route path="/test-types" element={user ? <TestTypes /> : <Navigate to="/login" />} />
          <Route path="/test-rules" element={user ? <TestRules /> : <Navigate to="/login" />} />
        
         <Route path="/test" element={<TestEngine />} />
         <Route path="/test-engine" element={<TestEngine />} />


          <Route path="/test-complete" element={user ? <TestComplete /> : <Navigate to="/login" />} />

          <Route path="*" element={<Navigate to="/" />} />
          {/* TalentAssure Core Routes */}



<Route
  path="/ta/admin"
  element={user ? <AdminPanel /> : <Navigate to="/login" />}
/>

<Route
  path="/ta/scorecard/:testId"
  element={user ? <Scorecard /> : <Navigate to="/login" />}
/>

        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
