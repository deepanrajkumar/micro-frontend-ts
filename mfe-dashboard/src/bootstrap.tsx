import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

const mount = (el: HTMLElement) => {
  const root = createRoot(el);
  const isStandalone = !window.location.pathname.includes("/dashboard");

  root.render(<App standalone={isStandalone} />);

  return () => {
    root.unmount();
  };
};

// If we are in development and running in isolation
if (process.env.NODE_ENV === "development") {
  const devRoot = document.getElementById("root");
  if (devRoot) {
    mount(devRoot);
  }
}

export { mount };
