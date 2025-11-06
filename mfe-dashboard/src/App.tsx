import React from "react";
import { Routes, Route, Link, BrowserRouter } from "react-router-dom";
import { AppProps } from "./types";

export default function App({ standalone = false }: AppProps) {
  const Component = (
    <div style={{ padding: 16 }}>
      <h2>Dashboard MFE</h2>
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/analytics" element={<Analytics />} />
      </Routes>
    </div>
  );

  if (standalone) {
    return <BrowserRouter>{Component}</BrowserRouter>;
  }

  return Component;
}

function Overview() {
  return (
    <div>
      <h3>Overview Page</h3>
      <Link to="/dashboard/analytics">Go to Analytics</Link>
    </div>
  );
}

function Analytics() {
  return (
    <div>
      <h3>Analytics Page</h3>
      <Link to="/dashboard">Back to Overview</Link>
    </div>
  );
}
