// Cek konten yang belum final di src/content: placeholder todo(...), gambar src: null, dan file gambar yang hilang.
// Pakai: pnpm content:check   (exit code 1 kalau masih ada yang belum selesai)
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const contentDir = join(root, "src", "content");
const skip = new Set(["todo.ts", "types.ts", "features-screens.ts"]);

const findings = [];
for (const file of readdirSync(contentDir)) {
  if (!file.endsWith(".ts") || skip.has(file)) continue;
  const path = join(contentDir, file);
  readFileSync(path, "utf8")
    .split(/\r?\n/)
    .forEach((line, i) => {
      const where = `${relative(root, path)}:${i + 1}`;
      for (const m of line.matchAll(/todo\("([^"]*)"\)/g)) findings.push([where, "TEKS", m[1]]);
      if (/\bsrc:\s*null\b/.test(line)) findings.push([where, "GAMBAR", "src masih null"]);
      for (const m of line.matchAll(/src:\s*"(\/[^"]+)"/g)) {
        if (!existsSync(join(root, "public", m[1]))) findings.push([where, "FILE HILANG", `public${m[1]}`]);
      }
    });
}

if (findings.length === 0) {
  console.log("✓ Semua konten terisi.");
  process.exit(0);
}

const counts = findings.reduce((acc, [, kind]) => ((acc[kind] = (acc[kind] ?? 0) + 1), acc), {});
for (const [where, kind, detail] of findings) console.log(`${where.padEnd(34)} ${kind.padEnd(12)} ${detail}`);
console.log(
  `\n${findings.length} item belum selesai (${Object.entries(counts)
    .map(([k, v]) => `${k}: ${v}`)
    .join(", ")}).`,
);
process.exit(1);
