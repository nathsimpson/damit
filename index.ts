import { RedisClient } from "bun";
import figlet from "figlet";
import toMs from "to-ms";

import { sayWelcome } from "./utils/welcome";
import { fetchPhotoOfTheDay } from "./services/nasa";
import { fetchTimestamp } from "./services/time";
import { fetchFireDanger } from "./services/fire-danger";

const services = [
  {
    name: "nasa",
    func: fetchPhotoOfTheDay,
    interval: toMs.hours(24),
  },
  {
    name: "time",
    func: fetchTimestamp,
    interval: toMs.minutes(1),
  },
  {
    name: "fire-danger",
    func: fetchFireDanger,
    interval: toMs.hours(3),
  },
];

const redisUrl = `redis://:${process.env.REDIS_PASSWORD}@${process.env.REDIS_HOST}:${process.env.REDIS_PORT}`;

const redis = new RedisClient(redisUrl);

// https://bun.com/docs/api/http
const server = Bun.serve({
  port: process.env.PORT,
  routes: {
    // Health checks
    "/health": new Response("OK"),
    "/ready": new Response("Ready", {
      headers: {
        "X-Ready": "1",
      },
    }),

    "/get/:service": async (req) => {
      const { service } = req.params;

      try {
        const data = await redis.get(service);

        if (!data) {
          return Response.json(
            { error: "Service data not found" },
            { status: 404 },
          );
        }

        const parsed = JSON.parse(data);

        return Response.json(parsed);
      } catch (err) {
        console.error(`❌ Error retrieving ${service}:`, err);
        return new Response(
          `Error: ${err instanceof Error ? err.message : String(err)}`,
          {
            status: 500,
          },
        );
      }
    },
  },
  fetch() {
    const body = figlet.textSync("Bun!");
    return new Response(body);
  },
});

sayWelcome(server.port);

services.forEach((service) => {
  const { name, func, interval } = service;

  const cacheEndpoint = async () => {
    await func()
      .then((data) => {
        return redis.set(name, JSON.stringify(data));
      })
      .then(() => console.log(`✅ saved ${name} to redis`))
      .catch((err) => console.log(`❌ ERROR caching ${name} -`, err.message));
  };

  cacheEndpoint();
  setInterval(cacheEndpoint, interval);
});
