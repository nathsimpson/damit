import figlet from "figlet";
import toMs from "to-ms";

import { sayWelcome } from "./utils";
import { fetchPhotoOfTheDay } from "./services/nasa";
import { fetchTimestamp } from "./services/time";
import { fetchFireDanger } from "./services/fire-danger";
import * as fileSystem from "./utils/cache/fileSystem";
import { startCaching } from "./utils/cache";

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

// const cache = process.env.NODE_ENV === "production" ? S3 : fileSystem;
const cache = fileSystem;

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

      const data = await cache.read(service).catch((err) => {
        return new Response(`Error: ${err.message}`, { status: 500 });
      });

      return Response.json(data);
    },
  },
  fetch() {
    const body = figlet.textSync("Bun!");
    return new Response(body);
  },
});

sayWelcome(server.port);
startCaching(services, cache);
