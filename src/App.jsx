import React from "react";
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Property from "./pages/Property";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

// Components
import Header from "./components/Header";
import User from "./dashboard/User";
import Admin from "./dashboard/Admin";
import Owner from "./dashboard/Owner";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/property/:id" element={<Property />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/user-dashboard" element={<User />} />
          <Route path="/admin-dashboard" element={<Admin />} />
          <Route path="/owner-dashboard" element={<Owner />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="*" element={<h1 className="text-center mt-10">404 Not Found</h1>} />
        </Routes>
        <Footer/>
      </BrowserRouter>

    </div>
  );
}

export default App;