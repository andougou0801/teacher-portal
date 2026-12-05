// 図の 検査ハーネス（tools-dev/figure-check.html）が 読む 単元の 名ぼを 作る。
//
//   使いかた： node scripts/make-units-list.mjs
//
// ★なぜ いるか
//   検査は ブラウザの 中で やる（SVGの 大きさは ブラウザに 描かせないと 測れない）。
//   ブラウザからは フォルダの 中みが 見えないので、名ぼを ファイルに 書いて おく。
import { readdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "docs", "study-game", "questions", "units");
const list = readdirSync(dir).filter((n) => n.endsWith(".json") && n !== "_list.json").sort();
writeFileSync(join(dir, "_list.json"), JSON.stringify(list), "utf8");
console.log(`${list.length}本の 名ぼを 書きました`);
