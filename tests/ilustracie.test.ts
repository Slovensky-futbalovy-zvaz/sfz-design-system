import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
// @ts-expect-error – .mjs skript bez typov
import { CIEL, VARIANTY, vsetkySvg } from "../scripts/build-ilustracie.mjs";
import { PITCH_PAINT, type PitchPart } from "../components/src/pitch-scene-data";
import { PitchScene } from "../components/src";

const root = process.cwd();
const css = readFileSync(join(root, "components/bundle.css"), "utf8");

describe("ilustrácia ihriska (PitchScene a brand/ilustracie/ihrisko)", () => {
  it("SVG súbory sú aktuálne (npm run build:ilustracie)", () => {
    for (const v of vsetkySvg() as { subor: string; svg: string }[]) {
      expect(readFileSync(join(root, CIEL, v.subor), "utf8"), v.subor).toBe(v.svg);
    }
  });

  it("SVG: štyri varianty, bez popisov rolí, bez návštevníka a jeho stopy", () => {
    expect(VARIANTY).toHaveLength(4);
    for (const v of vsetkySvg() as { subor: string; svg: string; portrait: boolean }[]) {
      expect(v.svg).toContain(v.portrait ? 'viewBox="0 0 820 1200"' : 'viewBox="0 0 1200 820"');
      for (const slovo of ["Tréner", "Rodičia", "Vy", "?"]) expect(v.svg).not.toContain(`>${slovo}<`);
      expect(v.svg).not.toContain("1120 380C");
      expect(v.svg).not.toMatch(/var\(--/);
    }
  });

  it("SVG: farby zapečené z tokenov svetlej a tmavej témy", () => {
    const [svetle, tmave] = vsetkySvg() as { svg: string }[];
    expect(svetle!.svg).toContain('fill="#e8eefc"'); // brand-blue-tint svetlá
    expect(tmave!.svg).toContain('fill="#15264d"'); // brand-blue-tint tmavá
    expect(tmave!.svg).toContain('stroke="#7a9cf5"'); // brand-blue-ink tmavá
  });

  it("bundle.css kreslí každú časť ihriska rovnakými tokenmi ako PITCH_PAINT", () => {
    for (const [part, p] of Object.entries(PITCH_PAINT) as [PitchPart, (typeof PITCH_PAINT)[PitchPart]][]) {
      const m = new RegExp(`\\n\\.sfz-pitch__${part}\\{([^}]*)\\}`).exec(css);
      expect(m, part).toBeTruthy();
      const r = m![1]!;
      expect(r, part).toContain(p.fill ? `fill:var(--${p.fill})` : "fill:none");
      if (p.stroke) expect(r, part).toContain(`stroke:var(--${p.stroke});stroke-width:${p.strokeWidth}`);
      if (p.dash) expect(r, part).toContain(`stroke-dasharray:${p.dash}`);
      if (p.round) expect(r, part).toContain("stroke-linecap:round;stroke-linejoin:round");
      if (p.opacity !== undefined) expect(r, part).toContain(`opacity:${p.opacity}`);
      else expect(r, part).not.toContain("opacity");
    }
  });

  it("pozadie: 6 %, v tmavej téme ×1,3 – v aplikáciách aj na slajdoch", () => {
    expect(css).toMatch(/\.sfz-pitch-backdrop\{--sfz-pitch-backdrop-opacity:0\.06;/);
    // obrázok sa nesmie natiahnuť na výšku stránky – značky sú v percentách obrázka (1.14.1)
    expect(css).toMatch(/\.sfz-pitch-backdrop\{[^}]*display:flex;align-items:flex-start;/);
    expect(css).toContain('[data-theme="dark"] .sfz-pitch-backdrop{--sfz-pitch-backdrop-opacity:0.078}');
    const slide = readFileSync(join(root, "templates/prezentacie/slide.css"), "utf8");
    expect(slide).toMatch(/\.slide--ihrisko::before \{[^}]*opacity: 0\.06;/);
    expect(slide).toMatch(/\[data-theme="dark"\] \.slide--ihrisko::before \{[^}]*opacity: 0\.078;/);
    for (const [, url] of slide.matchAll(/url\("([^"]+)"\)/g)) {
      expect(existsSync(resolve(dirname(join(root, "templates/prezentacie/slide.css")), url!)), url).toBe(true);
    }
    expect(readFileSync(join(root, "templates/prezentacie/01-titul.html"), "utf8")).toContain("slide--ihrisko");
  });

  it("bundle.js vykreslí PitchScene rovnako ako zdroj v components/src", () => {
    const bundle = readFileSync(join(root, "components/bundle.js"), "utf8");
    const SFZ = new Function("window", `${bundle}\nreturn SFZ;`)({ React }) as { PitchScene: typeof PitchScene };
    for (const props of [{}, { labels: true, lost: true }, { portrait: true, labels: true, roleLabels: { fans: "Fans" } }]) {
      expect(renderToStaticMarkup(React.createElement(SFZ.PitchScene, props))).toBe(
        renderToStaticMarkup(React.createElement(PitchScene, props)),
      );
    }
  });
});
