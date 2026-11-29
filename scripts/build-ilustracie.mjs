// Vygeneruje hotové SVG ihriska do brand/ilustracie/ihrisko/ – na šírku a na výšku, svetlá a tmavá téma.
// Zdroj kresby: components/src/pitch-scene-data.ts (rovnaký ako komponent PitchScene). SVG súbor tokeny
// nenačíta, preto sú farby zapečené z tokens/tokens.json. Bez popisov rolí a bez návštevníka („Vy“) –
// na vloženie do slajdov a dokumentov.
// Spustenie: npm run build:ilustracie (Node ≥ 23.6 – načíta .ts priamo). Test tests/ilustracie.test.ts
// kontroluje, že súbory sú aktuálne.
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  PITCH_H,
  PITCH_MARK,
  PITCH_PAINT,
  PITCH_PLAYERS,
  PITCH_ROLES,
  PITCH_SHAPES,
  PITCH_W,
  pitchPoint,
} from "../components/src/pitch-scene-data.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
export const CIEL = "brand/ilustracie/ihrisko";

/** Varianty: názov súboru → orientácia a téma. */
export const VARIANTY = [
  { subor: "ihrisko-na-sirku-svetle.svg", portrait: false, tema: "light" },
  { subor: "ihrisko-na-sirku-tmave.svg", portrait: false, tema: "dark" },
  { subor: "ihrisko-na-vysku-svetle.svg", portrait: true, tema: "light" },
  { subor: "ihrisko-na-vysku-tmave.svg", portrait: true, tema: "dark" },
];

/** Hodnota farebného tokenu v téme; alias {meno} sa rozvinie. */
export function farba(tokens, meno, tema) {
  const t = tokens.color.tokens.find((x) => x.name === meno);
  if (!t) throw new Error(`Token ${meno} neexistuje`);
  const v = typeof t.value === "object" ? (t.value[tema] ?? t.value.light) : t.value;
  const alias = /^\{(.+)\}$/.exec(v);
  return alias ? farba(tokens, alias[1], tema) : v;
}

/** Cesty ikon Lucide z components/src/icons.tsx (súbor obsahuje JSX, preto sa neimportuje). */
export function cestyIkon(zdroj) {
  const blok = /ICON_PATHS[^{]*\{([\s\S]*?)\n\};/.exec(zdroj);
  if (!blok) throw new Error("ICON_PATHS v icons.tsx chýba");
  return Object.fromEntries([...blok[1].matchAll(/^\s+"?([\w-]+)"?:\s*"([^"]+)",?$/gm)].map((m) => [m[1], m[2]]));
}

const n = (v) => Number(v.toFixed(2)).toString();

function tvar(shape, c) {
  const p = PITCH_PAINT[shape.part];
  const a = Object.entries(shape.attrs).map(([k, v]) => `${k}="${v}"`);
  a.push(`fill="${p.fill ? c(p.fill) : "none"}"`);
  if (p.stroke) a.push(`stroke="${c(p.stroke)}"`, `stroke-width="${p.strokeWidth}"`);
  if (p.dash) a.push(`stroke-dasharray="${p.dash}"`);
  if (p.round) a.push(`stroke-linecap="round"`, `stroke-linejoin="round"`);
  if (p.opacity !== undefined) a.push(`opacity="${p.opacity}"`);
  return `<${shape.tag} ${a.join(" ")}/>`;
}

/** Celé SVG jedného variantu ako text. */
export function vytvorSvg(tokens, ikony, { portrait, tema }) {
  const c = (meno) => farba(tokens, meno, tema);
  const [w, h] = portrait ? [PITCH_H, PITCH_W] : [PITCH_W, PITCH_H];
  const r = PITCH_MARK / 2;
  const pismo = tokens.type.families.sans.replaceAll('"', "'");
  const ikona = 0.54 * PITCH_MARK;
  const out = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">`,
    `<!-- SFZ Design System – ihrisko s rolami klubu (${portrait ? "na výšku" : "na šírku"}, ${tema === "dark" ? "tmavá" : "svetlá"} téma). Vygenerované: npm run build:ilustracie. Needitujte ručne. -->`,
    `<g${portrait ? ` transform="translate(${PITCH_H} 0) rotate(90)"` : ""}>`,
    ...PITCH_SHAPES.map((s) => tvar(s, c)),
    `</g>`,
  ];
  for (const [x, y, cislo] of PITCH_PLAYERS) {
    const p = pitchPoint(x, y, portrait);
    out.push(
      `<g transform="translate(${n(p.x)} ${n(p.y)})">` +
        `<circle r="${n(r + 2)}" fill="${c("surface")}"/>` +
        `<circle r="${n(r)}" fill="${c("brand-blue")}"/>` +
        `<text y="${n(0.42 * PITCH_MARK * 0.36)}" text-anchor="middle" font-family="${pismo}" font-size="${n(0.42 * PITCH_MARK)}" font-weight="700" fill="${c("on-brand")}">${cislo}</text>` +
        `</g>`,
    );
  }
  for (const rola of PITCH_ROLES) {
    const p = pitchPoint(rola.x, rola.y, portrait);
    const d = ikony[rola.icon];
    if (!d) throw new Error(`Ikona ${rola.icon} chýba v icons.tsx`);
    out.push(
      `<g transform="translate(${n(p.x)} ${n(p.y)})">` +
        `<circle r="${n(r + 3)}" fill="${c("surface")}"/>` +
        `<circle r="${n(r - 0.75)}" fill="${c("surface")}" stroke="${c("brand-blue-ink")}" stroke-width="1.5"/>` +
        `<path transform="translate(${n(-ikona / 2)} ${n(-ikona / 2)}) scale(${n(ikona / 24)})" d="${d}" fill="none" stroke="${c("brand-blue-ink")}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` +
        `</g>`,
    );
  }
  out.push(`</svg>`);
  return out.join("\n") + "\n";
}

export function vsetkySvg() {
  const tokens = JSON.parse(readFileSync(join(root, "tokens/tokens.json"), "utf8"));
  const ikony = cestyIkon(readFileSync(join(root, "components/src/icons.tsx"), "utf8"));
  return VARIANTY.map((v) => ({ ...v, svg: vytvorSvg(tokens, ikony, v) }));
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  mkdirSync(join(root, CIEL), { recursive: true });
  for (const v of vsetkySvg()) writeFileSync(join(root, CIEL, v.subor), v.svg);
  console.log(`${CIEL}: ${VARIANTY.length} SVG vygenerované`);
}
