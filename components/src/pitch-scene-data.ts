/**
 * Kresba štadióna pre PitchScene a hotové SVG v brand/ilustracie/ihrisko/ (scripts/build-ilustracie.mjs).
 * Jeden zdroj: komponent kreslí tvary s triedami sfz-pitch__<časť> (bundle.css), generátor ich vyplní
 * hodnotami tokenov svetlej alebo tmavej témy podľa PITCH_PAINT. Čistý TypeScript bez JSX a importov,
 * aby ho Node (≥ 23.6) načítal priamo zo skriptu.
 *
 * Schválený návrh „Ihrisko – pozadie a 404“ (Ján Letko, 29. 11. 2026), prevzaté z aplikácie Rozvoj klubu.
 */

/** Rozmer kresby na šírku; na výšku sa strany vymenia. */
export const PITCH_W = 1200;
export const PITCH_H = 820;

export type PitchPart =
  | "wall"
  | "seat"
  | "gate"
  | "gate-line"
  | "box"
  | "apron"
  | "grass"
  | "stripes"
  | "line"
  | "dot"
  | "tech"
  | "bench"
  | "ball"
  | "trail";

export interface PitchShape {
  part: PitchPart;
  tag: "rect" | "path" | "circle";
  attrs: Record<string, string | number>;
}

/** Tvary štadióna v poradí kreslenia (súradnice kresby na šírku). */
export const PITCH_SHAPES: readonly PitchShape[] = [
  { part: "wall", tag: "rect", attrs: { x: 20, y: 20, width: 1160, height: 720, rx: 64 } },
  { part: "seat", tag: "path", attrs: { d: "M120 40H1080M120 56H1080M120 72H1080" } },
  { part: "seat", tag: "path", attrs: { d: "M120 702H1080M120 716H1080M120 730H1080" } },
  { part: "seat", tag: "path", attrs: { d: "M48 110V650M72 110V650M96 110V650M120 110V650" } },
  {
    part: "seat",
    tag: "path",
    attrs: { d: "M1080 110V330M1104 110V330M1128 110V330M1152 110V330M1080 430V650M1104 430V650M1128 430V650M1152 430V650" },
  },
  { part: "gate", tag: "rect", attrs: { x: 1040, y: 338, width: 152, height: 84 } },
  { part: "gate-line", tag: "path", attrs: { d: "M1040 338H1184M1040 422H1184" } },
  { part: "box", tag: "rect", attrs: { x: 530, y: 28, width: 140, height: 50, rx: 12 } },
  { part: "apron", tag: "rect", attrs: { x: 160, y: 90, width: 880, height: 596, rx: 20 } },
  { part: "grass", tag: "rect", attrs: { x: 180, y: 108, width: 840, height: 544 } },
  {
    part: "stripes",
    tag: "path",
    attrs: { d: "M250 108h70v544h-70zM390 108h70v544h-70zM530 108h70v544h-70zM670 108h70v544h-70zM810 108h70v544h-70zM950 108h70v544h-70z" },
  },
  { part: "line", tag: "rect", attrs: { x: 180, y: 108, width: 840, height: 544 } },
  { part: "line", tag: "path", attrs: { d: "M600 108V652" } },
  { part: "line", tag: "circle", attrs: { cx: 600, cy: 380, r: 73.2 } },
  { part: "dot", tag: "circle", attrs: { cx: 600, cy: 380, r: 3.5 } },
  {
    part: "line",
    tag: "path",
    attrs: { d: "M180 218.7H312V541.3H180M180 306.7H224V453.3H180M1020 218.7H888V541.3H1020M1020 306.7H976V453.3H1020" },
  },
  { part: "dot", tag: "circle", attrs: { cx: 268, cy: 380, r: 3 } },
  { part: "dot", tag: "circle", attrs: { cx: 932, cy: 380, r: 3 } },
  { part: "line", tag: "path", attrs: { d: "M312 321.5A73.2 73.2 0 0 1 312 438.5M888 321.5A73.2 73.2 0 0 0 888 438.5" } },
  { part: "line", tag: "path", attrs: { d: "M180 350.7H164V409.3H180M1020 350.7H1036V409.3H1020" } },
  {
    part: "line",
    tag: "path",
    attrs: { d: "M188 108A8 8 0 0 1 180 116M1012 108A8 8 0 0 0 1020 116M180 644A8 8 0 0 1 188 652M1020 644A8 8 0 0 0 1012 652" },
  },
  { part: "tech", tag: "rect", attrs: { x: 416, y: 656, width: 128, height: 26, rx: 4 } },
  { part: "tech", tag: "rect", attrs: { x: 656, y: 656, width: 128, height: 26, rx: 4 } },
  { part: "bench", tag: "rect", attrs: { x: 436, y: 688, width: 88, height: 10, rx: 5 } },
  { part: "bench", tag: "rect", attrs: { x: 676, y: 688, width: 88, height: 10, rx: 5 } },
  { part: "ball", tag: "circle", attrs: { cx: 786, cy: 398, r: 7 } },
];

/** Stopa návštevníka, ktorý zablúdil – z brány von zo štadióna (len pri `lost`). */
export const PITCH_TRAIL: PitchShape = {
  part: "trail",
  tag: "path",
  attrs: { d: "M1120 380C1190 380 1196 560 1176 680S1150 760 1150 786" },
};

export interface PitchPaint {
  /** Názov tokenu výplne (bez `--`). */
  fill?: string;
  /** Názov tokenu ťahu (bez `--`). */
  stroke?: string;
  strokeWidth?: number;
  dash?: string;
  round?: boolean;
  opacity?: number;
}

/** Farby častí z tokenov. Rovnaké hodnoty má bundle.css (.sfz-pitch__<časť>); test ich porovnáva. */
export const PITCH_PAINT: Record<PitchPart, PitchPaint> = {
  wall: { fill: "surface-raised", stroke: "hairline", strokeWidth: 1.5 },
  seat: { stroke: "border-strong", strokeWidth: 2.5, dash: "0.5 9", round: true, opacity: 0.6 },
  gate: { fill: "surface" },
  "gate-line": { stroke: "brand-blue-ink", strokeWidth: 2, round: true, opacity: 0.35 },
  box: { fill: "brand-blue-tint", stroke: "brand-blue-ink", strokeWidth: 1.5, opacity: 0.9 },
  apron: { fill: "surface" },
  grass: { fill: "brand-blue-tint" },
  stripes: { fill: "brand-blue", opacity: 0.06 },
  line: { stroke: "brand-blue-ink", strokeWidth: 2, round: true, opacity: 0.75 },
  dot: { fill: "brand-blue-ink", opacity: 0.75 },
  tech: { stroke: "brand-blue-ink", strokeWidth: 1.5, dash: "6 6", opacity: 0.6 },
  bench: { fill: "surface-raised", stroke: "border-strong", strokeWidth: 1.5 },
  ball: { fill: "surface", stroke: "ink", strokeWidth: 2 },
  trail: { stroke: "danger", strokeWidth: 2.5, dash: "2 8", round: true },
};

/** Jedenástka v rozostavení 4-3-3: x, y v kresbe na šírku a číslo dresu. */
export const PITCH_PLAYERS: readonly (readonly [number, number, number])[] = [
  [212, 380, 1],
  [300, 230, 2],
  [300, 330, 4],
  [300, 430, 5],
  [300, 530, 3],
  [450, 280, 6],
  [450, 380, 8],
  [450, 480, 10],
  [760, 250, 7],
  [760, 380, 9],
  [760, 510, 11],
];

export type PitchRole = "coach" | "teamManager" | "clubBoard" | "parents" | "fans" | "volunteers" | "mentor";

/**
 * Ľudia okolo klubu: tréner a tímový manažér na lavičke, vedenie klubu v lóži, rodičia a fanúšikovia
 * na tribúne, dobrovoľníci pri bráne, mentor zväzu na boku. Bez rozhodcu (Ján Letko).
 */
export const PITCH_ROLES: readonly { key: PitchRole; x: number; y: number; icon: string }[] = [
  { key: "coach", x: 480, y: 669, icon: "clipboard-list" },
  { key: "teamManager", x: 720, y: 669, icon: "calendar" },
  { key: "clubBoard", x: 600, y: 53, icon: "home" },
  { key: "parents", x: 330, y: 56, icon: "users" },
  { key: "fans", x: 870, y: 56, icon: "flag" },
  { key: "volunteers", x: 1106, y: 380, icon: "handshake" },
  { key: "mentor", x: 84, y: 560, icon: "compass" },
];

/** Predvolené názvy rolí (slovensky). */
export const PITCH_ROLE_LABELS: Record<PitchRole, string> = {
  coach: "Tréner",
  teamManager: "Tímový manažér",
  clubBoard: "Vedenie klubu",
  parents: "Rodičia",
  fans: "Fanúšikovia",
  volunteers: "Dobrovoľníci",
  mentor: "Mentor zväzu",
};

/** Kde stojí návštevník, ktorý zablúdil – mimo štadióna, za bránou. */
export const PITCH_LOST = { x: 1150, y: 790 };

/** Priemer značky (hráč, rola) v jednotkách kresby na šírku = 3,1 % šírky, ako v CSS (3.1cqw). */
export const PITCH_MARK = 0.031 * PITCH_W;

/**
 * Bod kresby na šírku ako súradnice na (prípadne otočenom) obrázku. Na výšku je štadión otočený
 * o štvrť otáčky v smere hodín: ľavá bránková čiara je hore, strana lavičiek vľavo.
 */
export function pitchPoint(x: number, y: number, portrait: boolean): { x: number; y: number } {
  return portrait ? { x: PITCH_H - y, y: x } : { x, y };
}

/** Bod kresby ako poloha v percentách obrázka (pre značky nad SVG). */
export function pitchPlace(x: number, y: number, portrait: boolean): { left: string; top: string } {
  const p = pitchPoint(x, y, portrait);
  const [w, h] = portrait ? [PITCH_H, PITCH_W] : [PITCH_W, PITCH_H];
  return { left: `${((p.x / w) * 100).toFixed(2)}%`, top: `${((p.y / h) * 100).toFixed(2)}%` };
}
