import React from "react";
import { Routes, Route, Link, BrowserRouter } from "react-router-dom";
import { AppProps } from "./types";

export default function App({ standalone = false }: AppProps) {
  const Component = (
    <div style={{ padding: 16 }}>
      <h2>Auth MFE</h2>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );

  if (standalone) {
    return <BrowserRouter>{Component}</BrowserRouter>;
  }

  return Component;
}

function Login() {
  return (
    <div>
      <h3>Login Page</h3>
      <Link to="/auth/register">Go to Register</Link>
    </div>
  );
}

function Register() {
  return (
    <div>
      <h3>Register Page</h3>
      <Link to="/auth">Go to Login</Link>
    </div>
  );
}
