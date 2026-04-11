import React from "react";
import Dashboard from "./components/Dashboard";
import { MetricsProvider } from "./context/MetricsContext";

function App() {
  return (
    <MetricsProvider>
      <h1 className="title">MetricSight Dashboard</h1>
      <Dashboard />
    </MetricsProvider>
  );
}

export default App;
