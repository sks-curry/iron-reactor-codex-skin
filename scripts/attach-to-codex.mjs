import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const valueAfter = (flag, fallback) => {
  const index = args.indexOf(flag);
  return index >= 0 ? args[index + 1] : fallback;
};

const port = Number(valueAfter("--port", "9335"));
const remove = args.includes("--remove");
if (!Number.isInteger(port) || port < 1024 || port > 65535) {
  throw new Error("--port must be an integer from 1024 to 65535");
}

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const bundlePath = path.resolve(scriptDir, "..", "dist", "iron-reactor-overlay.bundle.js");
if (!remove && !fs.existsSync(bundlePath)) {
  throw new Error("Missing dist/iron-reactor-overlay.bundle.js. Run scripts/build.ps1 first.");
}

const listUrl = `http://127.0.0.1:${port}/json/list`;
const response = await fetch(listUrl, { redirect: "error", signal: AbortSignal.timeout(3000) });
if (!response.ok) throw new Error(`CDP target list returned HTTP ${response.status}`);
const targets = await response.json();
const pages = targets.filter((target) => target.type === "page" && String(target.url || "").startsWith("app://"));
if (!pages.length) throw new Error("No app:// Codex renderer target found on the selected loopback CDP port.");

const validateWebSocket = (raw) => {
  const url = new URL(raw);
  if (url.protocol !== "ws:" || url.hostname !== "127.0.0.1" || Number(url.port) !== port) {
    throw new Error("Rejected a CDP WebSocket that is not on the selected 127.0.0.1 port.");
  }
  return url.href;
};

const evaluate = (webSocketUrl, expression) => new Promise((resolve, reject) => {
  const socket = new WebSocket(webSocketUrl);
  const timer = setTimeout(() => {
    socket.close();
    reject(new Error("Timed out while waiting for the renderer CDP response."));
  }, 5000);

  socket.addEventListener("open", () => {
    socket.send(JSON.stringify({
      id: 1,
      method: "Runtime.evaluate",
      params: { expression, awaitPromise: true, returnByValue: true },
    }));
  });
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(String(event.data));
    if (message.id !== 1) return;
    clearTimeout(timer);
    socket.close();
    if (message.error || message.result?.exceptionDetails) {
      reject(new Error(JSON.stringify(message.error || message.result.exceptionDetails)));
    } else resolve(message.result?.result?.value);
  });
  socket.addEventListener("error", () => {
    clearTimeout(timer);
    reject(new Error("CDP WebSocket connection failed."));
  });
});

const expression = remove
  ? "window.__IRON_REACTOR_DYNAMIC__?.cleanup?.(); 'removed'"
  : fs.readFileSync(bundlePath, "utf8");

const results = [];
for (const page of pages) {
  const webSocketUrl = validateWebSocket(page.webSocketDebuggerUrl);
  results.push({ id: page.id, url: page.url, result: await evaluate(webSocketUrl, expression) });
}

console.log(JSON.stringify({ mode: remove ? "remove" : "apply", port, targets: results }, null, 2));
