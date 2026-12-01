// Erzeugt screenshots/ansichten.png für die README: zwei Handy-Ansichten aus der Demo,
// nebeneinander mit Beschriftung, transparenter Hintergrund (passt zu hellem und dunklem GitHub).
// Läuft in einem eigenen Headless-Chrome mit leerem Profil, zeigt also nichts vom eigenen Desktop.
//
// Aufruf: node dev/make-readme-image.mjs   (braucht Node >= 22 und google-chrome)

import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { readFile, writeFile, mkdtemp, rm, mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, extname, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OUT = join(ROOT, "screenshots", "ansichten.png");
const PHONE = { width: 390, height: 800 };
const VIEWS = [
  { profile: "bike", theme: "dark", caption: "Fahrrad, Nachtmodus" },
  { profile: "car", theme: "light", caption: "Auto, Tagmodus" },
];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// Kleiner Webserver für den Repo-Ordner (localhost zählt für Chrome als sicher)
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".svg": "image/svg+xml",
  ".png": "image/png", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json" };
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
  try {
    const body = await readFile(join(ROOT, path.endsWith("/") ? path + "index.html" : path));
    res.writeHead(200, { "content-type": TYPES[extname(path) || ".html"] || "application/octet-stream" });
    res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const BASE = `http://localhost:${server.address().port}/`;

// Headless-Chrome mit Wegwerf-Profil
const profileDir = await mkdtemp(join(tmpdir(), "paceometer-readme-"));
const port = 9400 + Math.floor(Math.random() * 400);
const chrome = spawn("google-chrome", ["--headless=new", `--remote-debugging-port=${port}`,
  `--user-data-dir=${profileDir}`, "--no-first-run", "--hide-scrollbars", "about:blank"], { stdio: "ignore" });

let ver;
for (let i = 0; i < 50 && !ver; i++) {
  try { ver = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); } catch { await wait(200); }
}
const ws = new WebSocket(ver.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0;
const pending = new Map();
ws.addEventListener("message", (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
});
const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
  const i = ++id;
  pending.set(i, (msg) => (msg.error ? rej(new Error(`${method}: ${msg.error.message}`)) : res(msg.result)));
  ws.send(JSON.stringify({ id: i, method, params, sessionId }));
});
const { targetId } = await send("Target.createTarget", { url: "about:blank" });
const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
const page = (m, p) => send(m, p, sessionId);
await page("Page.enable");

const shots = [];
try {
  await page("Emulation.setDeviceMetricsOverride", { ...PHONE, deviceScaleFactor: 2, mobile: true });
  for (const v of VIEWS) {
    // Einstellung setzen, bevor die App lädt (die App speichert beim Verlassen selbst und würde sie überschreiben)
    const { identifier } = await page("Page.addScriptToEvaluateOnNewDocument", { source:
      `localStorage.setItem("paceometer.v1", JSON.stringify({ profile: "${v.profile}", theme: "${v.theme}" }))` });
    await page("Page.navigate", { url: "about:blank" });
    await page("Page.navigate", { url: BASE + "index.html#demo" });
    await page("Page.removeScriptToEvaluateOnNewDocument", { identifier });
    await wait(23000);                      // Demo fährt an; nach 20 s Fahrt gibt es auch Ø-Werte
    const { data } = await page("Page.captureScreenshot", { format: "png" });
    shots.push({ ...v, data });
  }

  // Zusammensetzen im Browser: Bilder nebeneinander, Beschriftung darunter
  const html = `<!doctype html><html><head><style>
    html, body { margin: 0; background: transparent; }
    .row { display: flex; gap: 40px; padding: 8px; width: max-content; }
    figure { margin: 0; text-align: center; }
    img { display: block; width: ${PHONE.width}px; height: ${PHONE.height}px; border-radius: 22px;
          box-shadow: 0 0 0 1px rgb(128 128 128 / .45); }
    figcaption { margin-top: 12px; font: 600 18px system-ui, sans-serif; color: #8b8f94; }
  </style></head><body><div class="row">${shots.map((s) =>
    `<figure><img src="data:image/png;base64,${s.data}"><figcaption>${s.caption}</figcaption></figure>`).join("")}
  </div></body></html>`;
  await page("Emulation.setDeviceMetricsOverride", { width: 1000, height: 900, deviceScaleFactor: 2, mobile: false });
  await page("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });
  const frameId = (await page("Page.getFrameTree")).frameTree.frame.id;
  await page("Page.setDocumentContent", { frameId, html });
  await wait(500);
  const { result } = await page("Runtime.evaluate", { returnByValue: true, expression:
    `(() => { const r = document.querySelector(".row").getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; })()` });
  const { data } = await page("Page.captureScreenshot", { format: "png", clip: { ...result.value, scale: 1 } });
  await mkdir(join(ROOT, "screenshots"), { recursive: true });
  await writeFile(OUT, Buffer.from(data, "base64"));
  console.log(`geschrieben: ${OUT}`);
} finally {
  ws.close();
  chrome.kill();
  server.close();
  await wait(300);
  await rm(profileDir, { recursive: true, force: true });
}
