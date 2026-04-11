import React, { useEffect, useState } from "react";
import MetricCard from "./MetricCard";
import ChartComponent from "./ChartComponent";
import { fetchMetrics } from "../api/metricsApi";

const Dashboard = () => {
  const [metrics, setMetrics] = useState({
    cpu: 0,
    memory: 0,
    requests: 0
  });

  const [cpuHistory, setCpuHistory] = useState([]);

  useEffect(() => {
    const interval = setInterval(async () => {
      const data = await fetchMetrics();
      setMetrics(data);

      setCpuHistory(prev => [...prev.slice(-9), data.cpu]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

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
