import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, "..");
const dist = path.join(root, "dist");
const staticDir = path.join(dist, "Iron-Reactor-Static-Theme");

fs.mkdirSync(dist, { recursive: true });
fs.rmSync(staticDir, { recursive: true, force: true });
fs.mkdirSync(staticDir, { recursive: true });

const interaction = fs.readFileSync(path.join(root, "src", "interaction.js"), "utf8");
const overlayTemplate = fs.readFileSync(path.join(root, "src", "overlay.template.js"), "utf8");
const blueprintPath = path.join(root, "assets", "armor-blueprint-front.png");
const blueprintDataUrl = `data:image/png;base64,${fs.readFileSync(blueprintPath).toString("base64")}`;
const backgroundPath = path.join(root, "assets", "background.png");
const backgroundDataUrl = `data:image/png;base64,${fs.readFileSync(backgroundPath).toString("base64")}`;
const overlay = overlayTemplate
  .replace("__BLUEPRINT_DATA_URL__", JSON.stringify(blueprintDataUrl))
  .replace("__BACKGROUND_DATA_URL__", JSON.stringify(backgroundDataUrl));
fs.writeFileSync(path.join(dist, "iron-reactor-overlay.bundle.js"), `${interaction}\n${overlay}\n`, "utf8");

fs.copyFileSync(path.join(root, "assets", "background.png"), path.join(staticDir, "background.png"));
fs.copyFileSync(path.join(root, "codex", "theme.json"), path.join(staticDir, "theme.json"));
fs.copyFileSync(path.join(root, "codex", "theme.css"), path.join(staticDir, "theme.css"));

const summary = {
  overlayBytes: fs.statSync(path.join(dist, "iron-reactor-overlay.bundle.js")).size,
  themeFiles: fs.readdirSync(staticDir).sort(),
};
console.log(JSON.stringify(summary, null, 2));
