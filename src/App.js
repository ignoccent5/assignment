// App.js
import React from "react";
import { AppProvider } from "./context/AppContext";
import Dashboard from "./components/Dashboard";
import "./styles.css";

export default function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  );
}