import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync } from "fs";

const manifest = JSON.parse(readFileSync("./plugins/CustomBadges/manifest.json", "utf-8"));

mkdirSync(`./dist/CustomBadges`, { recursive: true });

await build({
  entryPoints: ["./plugins/CustomBadges/index.ts"],
  bundle: true,
  outfile: `./dist/CustomBadges/index.js`,
  format: "iife",
  globalName: "plugin",
  external: ["@vendetta/*"],
});

writeFileSync(
  `./dist/CustomBadges/manifest.json`,
  JSON.stringify(manifest, null, 2)
);

console.log("Built CustomBadges!");
