// Builds the site, verifies dist/client (local links, images, favicon), zips it, then re-verifies the ZIP.
import { execSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync, mkdtempSync, rmSync } from "node:fs";
import { join, resolve, extname } from "node:path";
import { tmpdir } from "node:os";

const OUT = process.argv[2] || "/mnt/documents/bonan-terraplenagem-site.zip";
const SIG = { ".jpg": [0xff, 0xd8], ".jpeg": [0xff, 0xd8], ".png": [0x89, 0x50], ".webp": [0x52, 0x49], ".ico": [0x00, 0x00], ".svg": null };

function walk(d) { return readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; }); }

export function verify(root) {
  const errors = [];
  const index = join(root, "index.html");
  if (!existsSync(index)) return ["index.html ausente"];
  const files = walk(root);
  const htmlFiles = files.filter((f) => f.endsWith(".html"));
  const cssFiles = files.filter((f) => f.endsWith(".css"));
  const refs = new Set();
  let favicon = false;
  for (const f of htmlFiles) {
    const html = readFileSync(f, "utf8");
    for (const m of html.matchAll(/(?:src|href|content)="([^"]+)"/g)) refs.add(m[1]);
    if (/<link[^>]+rel="(?:shortcut )?icon"[^>]*>/.test(html)) favicon = true;
    for (const m of html.matchAll(/<link[^>]+rel="(?:shortcut )?icon"[^>]+href="([^"]+)"/g)) refs.add(m[1]);
    for (const m of html.matchAll(/href="#([^"]+)"/g)) if (m[1] && !html.includes(`id="${m[1]}"`)) errors.push(`Âncora #${m[1]} sem seção correspondente`);
  }
  for (const f of cssFiles) for (const m of readFileSync(f, "utf8").matchAll(/url\(["']?([^)"']+)["']?\)/g)) refs.add(m[1]);
  // Also scan JS bundles for /images/... references (dynamic srcs)
  for (const f of files.filter((f) => f.endsWith(".js"))) for (const m of readFileSync(f, "utf8").matchAll(/["'`](\/images\/[^"'`$]+\.(?:jpg|jpeg|png|webp|svg))["'`]/g)) refs.add(m[1]);
  if (!favicon) errors.push("Favicon não declarado no index.html");
  for (let r of refs) {
    if (/^(https?:|mailto:|tel:|data:|#|\/\/)/.test(r) || r.startsWith("https://bonanterraplenagem.com.br")) continue;
    if (!r.startsWith("/") && !r.startsWith(".")) continue;
    r = r.split(/[?#]/)[0];
    if (r === "/" || r === "") continue;
    const p = resolve(root, "." + (r.startsWith("/") ? r : "/" + r));
    if (!existsSync(p)) { errors.push(`Arquivo referenciado não existe: ${r}`); continue; }
  }
  for (const f of files) {
    const ext = extname(f).toLowerCase();
    if (!(ext in SIG)) continue;
    const buf = readFileSync(f);
    if (buf.length < 100) errors.push(`Imagem vazia ou corrompida: ${f.slice(root.length)}`);
    else if (SIG[ext] && !SIG[ext].every((b, i) => buf[i] === b)) errors.push(`Imagem com formato inválido: ${f.slice(root.length)}`);
  }
  if (!existsSync(join(root, "favicon.png")) && !existsSync(join(root, "favicon.ico"))) errors.push("Arquivo de favicon ausente");
  return errors;
}

function fail(stage, errs) { console.error(`\n✗ Verificação falhou (${stage}):\n - ` + errs.join("\n - ")); process.exit(1); }

if (import.meta.url === `file://${process.argv[1]}`) {
  execSync("bun run build", { stdio: "inherit" });
  const root = resolve("dist/client");
  let errs = verify(root);
  if (errs.length) fail("build", errs);
  if (existsSync(OUT)) rmSync(OUT);
  execSync(`cd ${root} && zip -qr ${OUT} . -x '*.map'`);
  const tmp = mkdtempSync(join(tmpdir(), "ftpzip-"));
  execSync(`unzip -q ${OUT} -d ${tmp}`);
  errs = verify(tmp);
  rmSync(tmp, { recursive: true });
  if (errs.length) { rmSync(OUT); fail("ZIP", errs); }
  console.log(`\n✓ Links, imagens e favicon verificados. Pacote: ${OUT}`);
}
