let cachedData = null;
let lastFetchTime = 0;

export const fetchMetrics = async () => {
  const now = Date.now();

  if (cachedData && now - lastFetchTime < 3000) {
    return cachedData;
  }

  const data = {
    cpu: Math.floor(Math.random() * 100),
    memory: Math.floor(Math.random() * 100),
    requests: Math.floor(Math.random() * 1000)
  };

  cachedData = data;
  lastFetchTime = now;

  return data;
};
