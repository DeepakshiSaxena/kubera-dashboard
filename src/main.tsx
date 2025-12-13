import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import App from "./App"                    // Dashboard layout (protected)
import LoginPage from "./components/auth/login-form"
import RegisterPage from "./components/auth/register-form"  // Import register
import "./index.css"

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      {/* Public Routes - No dashboard layout */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Optional: Redirect root to login */}
      <Route path="/" element={<LoginPage />} />

      {/* Protected Routes - Dashboard and all its subpages */}
      <Route path="/dashboard/*" element={<App />} />
      {/* OR if you want dashboard at root after login: */}
      {/* <Route path="/*" element={<App />} />  // Only if you handle initial redirect inside App */}
    </Routes>
  </BrowserRouter>
)
