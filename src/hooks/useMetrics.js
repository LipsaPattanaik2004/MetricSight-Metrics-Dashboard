import { useEffect } from "react";
import { fetchMetrics } from "../api/metricsApi";
import { useMetrics } from "../context/MetricsContext";

export const useMetricsData = () => {
  const { metrics, setMetrics } = useMetrics();

  useEffect(() => {
    const interval = setInterval(async () => {
      const data = await fetchMetrics();
      setMetrics(data);
    }, 2000);

    return () => clearInterval(interval);
  }, [setMetrics]);

  return metrics;
};
