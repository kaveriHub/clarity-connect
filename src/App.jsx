import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Forgetpassword from "./pages/Forgetpassword";
import AuthLayout from "./pages/AuthLayout";
import HomePage from "./pages/HomePage/HomePage";
import AdvisorPage from "./pages/AdvisorPage/AdvisorPage";
import LandingPage from "./pages/LandingPage/LandingPage";

export default function App() {
  const authRoutes = [
    { path: "/login", element: <Login /> },
    { path: "/signup", element: <Signup /> },
    { path: "/forgot-password", element: <Forgetpassword /> },
  ];

  return (
    <Router>
      <Routes>
        {/* ✅ Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* ✅ Auth routes */}
        {authRoutes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={<AuthLayout>{route.element}</AuthLayout>}
          />
        ))}

        {/* ✅ Pages (no protection) */}
        <Route path="/home" element={<HomePage />} />
        <Route path="/advisor" element={<AdvisorPage />} />

        {/* Catch all → redirect to landing */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
