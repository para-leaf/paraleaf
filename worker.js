const DEADLINE_MS = Date.parse("2027-01-08T23:59:59+08:00");
const DEADLINE_ISO = "2027-01-08T23:59:59+08:00";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/founder-pass") {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return new Response("Method Not Allowed", { status: 405 });
      }
      const now = Date.now();
      const active = now <= DEADLINE_MS;
      const body = JSON.stringify({
        active,
        badge: "founder_2027",
        deadline: DEADLINE_ISO,
        serverTime: now,
      });
      return new Response(request.method === "HEAD" ? null : body, {
        status: 200,
        headers: {
          "content-type": "application/json; charset=utf-8",
          "cache-control": "no-store, no-cache, must-revalidate",
          "x-content-type-options": "nosniff",
        },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
