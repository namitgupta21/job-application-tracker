import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard"; 
import { ProtectedRoute } from "./components/ui/ProtectedRoutes"; // Ensure this file exists here!
import { Toaster } from "@/components/ui/sonner";

function App() {
  const isAuthenticated = !!localStorage.getItem("token");

  return (
    <>
      <Router>
        <Routes>
          {/* Root redirect logic */}
          <Route
            path="/"
            element={
              isAuthenticated ? (
                <Navigate to="/dashboard" />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* Public Routes */}
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          {/* Protected Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
      
      <Toaster position="top-right" richColors />
    </>
  );
}

export default App;