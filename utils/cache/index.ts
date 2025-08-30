const cacheEndpoint = async (service, cache) => {
  const { name, func, params } = service;
  await func(params)
    .then((data) => cache.save(name, data))
    .catch((err) => console.log(`❌ ERROR caching ${name} -`, err.message));
};

export const startCaching = (services, cache) =>
  services.forEach((service) => {
    cacheEndpoint(service, cache);
    setInterval(() => cacheEndpoint(service, cache), service.interval);
  });
