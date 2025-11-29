import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import ErrorBoundary from "./ErrorBoundary.jsx";
import "./index.css";

console.log("main.jsx: Starting React app...");
console.log("main.jsx: React version:", React.version);
console.log("main.jsx: App component type:", typeof App);

const rootElement = document.getElementById("root");

if (!rootElement) {
  console.error("Root element not found!");
  document.body.innerHTML = '<div style="padding:20px;color:red;background:#fee;">ERROR: Root element not found!</div>';
} else {
  console.log("main.jsx: Root element found, rendering...");
  
  try {
    ReactDOM.createRoot(rootElement).render(
      <React.StrictMode>
        <ErrorBoundary>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </ErrorBoundary>
      </React.StrictMode>
    );
    console.log("main.jsx: React app rendered successfully");
  } catch (error) {
    console.error("main.jsx: Error rendering React app:", error);
    rootElement.innerHTML = `<div style="padding:20px;color:red;background:#fee;font-family:monospace;">ERROR: ${error.message}<br/><pre style="font-size:12px;">${error.stack}</pre></div>`;
  }
}
