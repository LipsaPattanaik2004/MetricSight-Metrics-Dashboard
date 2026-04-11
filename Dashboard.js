import React, { useState } from "react";
import MetricCard from "./MetricCard";
import ChartComponent from "./ChartComponent";
import { useMetricsData } from "../hooks/useMetrics";

const Dashboard = () => {
  const metrics = useMetricsData() || {};
  const [cpuHistory, setCpuHistory] = useState([]);

  React.useEffect(() => {
    if (metrics.cpu !== undefined) {
      setCpuHistory(prev => [...prev.slice(-9), metrics.cpu]);
    }
  }, [metrics]);

  return (
    <div className="container">
      <div className="cards">
        <MetricCard title="CPU (%)" value={metrics.cpu} />
        <MetricCard title="Memory (%)" value={metrics.memory} />
        <MetricCard title="Requests" value={metrics.requests} />
      </div>

      <div className="chart">
        <ChartComponent dataPoints={cpuHistory} />
      </div>
    </div>
  );
};

export default Dashboard;
