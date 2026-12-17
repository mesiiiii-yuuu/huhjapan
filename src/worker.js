// Huh?! Japan: static site + tiny "Huh?! / Knew it" vote API backed by D1.
import { IDS } from "./ids.js";

const VOTER = /^[a-z0-9-]{16,64}$/i;
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

async function counts(env, ids) {
  const out = {};
  for (const id of ids) out[id] = { huh: 0, knew: 0 };
  if (!ids.length) return out;
  const marks = ids.map(() => "?").join(",");
  const { results } = await env.DB.prepare(
    `SELECT item, v, COUNT(*) AS n FROM votes WHERE item IN (${marks}) GROUP BY item, v`
  ).bind(...ids).all();
  for (const r of results) out[r.item][r.v] = r.n;
  return out;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    try {
      if (url.pathname === "/api/votes" && request.method === "GET") {
        const ids = (url.searchParams.get("ids") || "").split(",").filter((id) => IDS.has(id)).slice(0, 50);
        return json(await counts(env, ids));
      }
      if (url.pathname === "/api/vote" && request.method === "POST") {
        if (!(request.headers.get("content-type") || "").includes("application/json")) return json({ error: "bad request" }, 400);
        const body = await request.json().catch(() => null);
        const id = body && body.id, v = body && body.v, voter = body && body.voter;
        if (!IDS.has(id) || (v !== "huh" && v !== "knew") || !VOTER.test(voter || "")) return json({ error: "bad request" }, 400);
        await env.DB.prepare(
          "INSERT INTO votes (item, voter, v, ts) VALUES (?, ?, ?, ?) ON CONFLICT(item, voter) DO UPDATE SET v = excluded.v, ts = excluded.ts"
        ).bind(id, voter, v, Date.now()).run();
        return json((await counts(env, [id]))[id]);
      }
      return json({ error: "not found" }, 404);
    } catch (e) {
      return json({ error: "server error" }, 500);
    }
  },
};
