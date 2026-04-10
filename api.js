export const fetchMetrics = async () => {
  return {
    cpu: (Math.random() * 100).toFixed(2),
    memory: (Math.random() * 100).toFixed(2),
    requests: Math.floor(Math.random() * 1000),
  };
};
