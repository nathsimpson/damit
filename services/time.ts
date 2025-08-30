export const fetchTimestamp = async () => {
  const time = new Date();

  return {
    timestamp: time.toISOString(),
    locale: time.toLocaleString(),
  };
};
