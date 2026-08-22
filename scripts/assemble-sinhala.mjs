import { cp, mkdir, rm, stat } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sourceArgument = process.argv[2];
if (!sourceArgument) throw new Error("Usage: node scripts/assemble-sinhala.mjs <path-to-deploy-app>");

const sourceApp = resolve(sourceArgument);
const publicRoot = join(repositoryRoot, "public");
const landingPage = join(publicRoot, "sinhala", "index.html");
const destinationApp = join(publicRoot, "sinhala", "app");

if (!(await stat(landingPage).catch(() => null))?.isFile()) {
  throw new Error("Hugo must build the /sinhala/ landing page before the app bundle is assembled");
}
if (!(await stat(join(sourceApp, "index.html")).catch(() => null))?.isFile()) {
  throw new Error(`Sinhala deployment bundle is missing: ${sourceApp}`);
}

await rm(destinationApp, { recursive: true, force: true });
await mkdir(dirname(destinationApp), { recursive: true });
await cp(sourceApp, destinationApp, { recursive: true });

console.log(`Assembled Sinhala app at ${relative(repositoryRoot, destinationApp)}`);
