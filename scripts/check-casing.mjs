import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd(), 'src');
const exts = ['.ts', '.tsx', '.js', '.jsx', '.mjs', '.css', '.json'];

function walk(dir) {
  let out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(full));
    else if (/\.(ts|tsx|js|jsx|mjs)$/.test(entry.name)) out.push(full);
  }
  return out;
}

function exactExists(targetPath) {
  const parts = path.resolve(targetPath).split(path.sep);
  let cur = parts[0] + path.sep;
  for (let i = 1; i < parts.length; i++) {
    if (!parts[i]) continue;
    if (!fs.existsSync(cur)) return false;
    const entries = fs.readdirSync(cur);
    if (!entries.includes(parts[i])) return false;
    cur = path.join(cur, parts[i]);
  }
  return true;
}

function resolveExact(fromFile, spec) {
  let base;
  if (spec.startsWith('@/')) base = path.join(ROOT, spec.slice(2));
  else if (spec.startsWith('.')) base = path.resolve(path.dirname(fromFile), spec);
  else return { ok: true };

  const candidates = [
    base,
    ...exts.map((e) => base + e),
    ...exts.map((e) => path.join(base, 'index' + e)),
  ];
  const existsLoose = candidates.find((c) => fs.existsSync(c));
  if (!existsLoose) return { ok: false, reason: 'missing', base };
  if (exactExists(existsLoose)) return { ok: true };
  return { ok: false, reason: 'casing-mismatch', base: existsLoose };
}

const files = walk(ROOT);
const errors = [];
const re = /(?:from|import)\s+['"]([^'"]+)['"]/g;

for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  let m;
  while ((m = re.exec(text)) !== null) {
    const res = resolveExact(file, m[1]);
    if (!res.ok) errors.push({ file: path.relative(process.cwd(), file), spec: m[1], ...res });
  }
}

if (errors.length > 0) {
  console.error('Import casing / resolution issues found:');
  for (const e of errors) console.error(`  ${e.file}: "${e.spec}" (${e.reason})`);
  process.exit(1);
}
console.log(`OK: Checked ${files.length} source files with zero casing or resolution issues.`);
