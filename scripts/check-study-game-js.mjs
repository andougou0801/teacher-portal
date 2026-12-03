// ゲームの JavaScript に 文法の まちがいが ないかを 見る。
//
//   使いかた： node scripts/check-study-game-js.mjs
//
// ★なぜ いるか
//   `npm run lint` と `npm run build` は public/ の中を 見ていない。
//   だから public/study-game/ の js に 文法の まちがいが あっても 両方とも 通る。
//   じっさい、同じ名前の const を 2回 書いただけで アプリ ぜんたいが
//   まっ白に なったのに、lint も build も 気づかなかった。
import { readdirSync, statSync, readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const base = join(root, "public", "study-game");

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (name.endsWith(".js")) out.push(p);
  }
  return out;
}

const files = walk(base);
const tmp = mkdtempSync(join(tmpdir(), "sgjs-"));
const bad = [];

for (const f of files) {
  // node --check は 拡張子で 見かたを 決める。
  // .js は むかしの 書きかた あつかいに なり import/export で 落ちるので、
  // .mjs に うつしてから 見る。
  const copy = join(tmp, "x.mjs");
  writeFileSync(copy, readFileSync(f, "utf8"), "utf8");
  try {
    execFileSync(process.execPath, ["--check", copy], { stdio: "pipe" });
  } catch (err) {
    const msg = String(err.stderr || err.message)
      .split("\n")
      .filter((l) => l.includes("Error") || l.includes("^"))
      .slice(0, 2)
      .join(" / ");
    bad.push(`${relative(root, f)}: ${msg}`);
  }
}
rmSync(tmp, { recursive: true, force: true });

// ★オフラインの ための 一覧（sw.js の CORE）に 入れ わすれると、
//   ネットが つながって いる ときは 動くのに、**オフラインだけ まっ白**に なる。
//   じっさい figure5.js と moya-art-g2c.js を 入れ わすれた。
//   手で 気づくのは むりなので 機械で 見る。
const sw = readFileSync(join(base, "sw.js"), "utf8");
const core = new Set([...sw.matchAll(/"(js\/[^"]+)"/g)].map((m) => m[1]));
const notCached = files
  .map((f) => relative(base, f).split("\\").join("/"))
  .filter((p) => p.startsWith("js/") && !core.has(p));

console.log(`見たファイル：${files.length}`);
if (bad.length) {
  console.log(`\n■ 文法の まちがい：${bad.length}件`);
  for (const b of bad) console.log("  ×" + b);
  process.exit(1);
}
if (notCached.length) {
  console.log(`\n■ sw.js の CORE に 入って いない js：${notCached.length}件`);
  for (const p of notCached) console.log("  ×" + p);
  console.log("  （このままだと オフラインで 動かない。sw.js の CORE に 足して、VERSION も 上げること）");
  process.exit(1);
}

// ★まちの データ（content.js）の かぶりしらべ。
//   しょうごうの id が かぶると、**かたほうを とった だけで もう かたほうも
//   とった ことに なる**（きろくは id で おぼえて いる）。
//   じっさい t-zu が u19 と v18 で かぶって いた（2026-12-03）。
//   たてものの id が かぶると、**どちらか 1つしか たたない**。
const content = readFileSync(join(base, "js", "content.js"), "utf8");
const dupes = [];
const look = (re, what, pick) => {
  const list = [...content.matchAll(re)].map(pick);
  const seen = new Set();
  const bad = new Set();
  for (const v of list) (seen.has(v) ? bad : seen).add(v);
  for (const v of bad) dupes.push(`${what}が かぶって いる「${v}」`);
};
look(/{ id: "(t-[a-z0-9-]+)", name: "([^"]+)", unit:/g, "しょうごうの id", (m) => m[1]);
look(/{ id: "t-[a-z0-9-]+", name: "([^"]+)", unit:/g, "しょうごうの 名まえ", (m) => m[1]);
look(/{ id: "([a-z0-9]+)", name: "[^"]*", unit: "[a-z0-9]+", shape:/g, "たてものの id", (m) => m[1]);
look(/{ id: "[a-z0-9]+", name: "([^"]*)", unit: "[a-z0-9]+", shape:/g, "たてものの 名まえ", (m) => m[1]);
if (dupes.length) {
  console.log(`
■ content.js の かぶり：${dupes.length}件`);
  for (const d of dupes) console.log("  ×" + d);
  process.exit(1);
}

console.log("文法の まちがい なし／オフラインの 一覧も かぶりも なし");
