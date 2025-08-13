import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import { Home } from "./pages/Home";
import { Dashboard } from "./pages/Dashboard";
import ProtectedRoute from "./utils/ProtectedRoute";

const AppContent = ({ isAuthenticated, login, logout }) => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home login={login} />} />
        <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
          <Route path="/dashboard" element={<Dashboard logout={logout} />} />
        </Route>
      </Routes>
    </>
  );
};

export const AppRoutes = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem("isAuthenticated") === "true";
  });

  const login = () => {
    setIsAuthenticated(true);
    localStorage.setItem("isAuthenticated", "true");
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("isAuthenticated");
  };

  return (
    <Router>
      <AppContent
        isAuthenticated={isAuthenticated}
        login={login}
        logout={logout}
      />
    </Router>
  );
};
