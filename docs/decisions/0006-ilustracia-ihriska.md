# ADR 0006 – Ilustrácia ihriska s rolami klubu

- **Stav:** prijaté
- **Dátum:** 2026-11-29
- **Rozhodol:** Ján Letko

## Kontext

Aplikácia Rozvoj klubu má od 29. 11. 2026 (jej PR #541) jemné ihrisko v pozadí stránok a ilustráciu na stránke 404 – štadión s jedenástkou a s ľuďmi okolo klubu (tréner, tímový manažér, vedenie klubu, rodičia, fanúšikovia, dobrovoľníci, mentor zväzu). Návrh „Ihrisko – pozadie a 404“ schválil Ján Letko 29. 11. 2026 (plátno Claude Design). Komponent vznikol v aplikácii, lebo dizajn systém ilustrácie nemal. Ján chce rovnakú grafiku aj ako pozadie prezentácií, slajdov a dokumentov – preto patrí do dizajn systému.

Doteraz bol v `brand/` len obsah z manuálu (logá, písma) a logo aplikácie Rozvoj klubu poskladané z jeho kriviek (ADR 0005). Ihrisko nie je logo: je to ilustrácia nakreslená tokenmi dizajn systému.

## Rozhodnutie

- **Komponent `PitchScene`** v `components/src/pitch-scene.tsx`, štýly `.sfz-pitch*` v `bundle.css`, len tokeny. Props `labels`, `lost`, `portrait`; názvy rolí ako prop `roleLabels` (predvolené slovenské), lebo dizajn systém nemá preklady. Dekorácia: `aria-hidden`, nič klikateľné, bez animácie.
- **Jeden zdroj kresby:** `components/src/pitch-scene-data.ts` – tvary, rozostavenie, roly a farby častí (`PITCH_PAINT`, názvy tokenov). Komponent z neho kreslí, skript `scripts/build-ilustracie.mjs` z neho generuje hotové SVG; testy strážia, že `bundle.css` má rovnaké tokeny, `bundle.js` kreslí rovnako ako zdroj a súbory sú aktuálne.
- **Hotové SVG** v `brand/ilustracie/ihrisko/`: na šírku a na výšku × svetlá a tmavá téma, bez popisov a bez návštevníka („Vy“). SVG súbor tokeny nenačíta, preto sú farby zapečené z `tokens.json`; pri zmene tokenov stačí `npm run build:ilustracie`.
- **Pozadie** má krytosť 6 %, v tmavej téme ×1,3 (7,8 %) – rovnako v aplikáciách (`.sfz-pitch-backdrop`) aj na slajdoch (`.slide--ihrisko`, titul a predel). Vyššia krytosť nie je dovolená: text nad ním musí ostať čitateľný.
- `brand/ilustracie/` je nový priečinok pre ilustrácie dizajn systému. Na rozdiel od `brand/logos/` sa jeho obsah smie meniť – ale len v zdroji kresby a generátorom, nikdy ručne v SVG.

## Dôsledky

- Aplikácia Rozvoj klubu môže po vydaní v1.14.0 nahradiť vlastný `src/components/sfz/pitch-scene.tsx` komponentom z balíka (názvy rolí z next-intl cez `roleLabels`).
- Zmena kresby (rozostavenie, roly, farby) je zmena dizajn systému: úprava `pitch-scene-data.ts`, `bundle.css`, `bundle.js`, pregenerovanie SVG a nová verzia.
- Na modrom slajde je svetlá verzia pri 6 % len o odtieň svetlejšia modrá plocha s viditeľnými obrysmi – zámerne; text a logá ostávajú dominantné.

## Zamietnuté alternatívy a prečo

- **Komponent len v aplikácii:** grafiku by si každá aplikácia a každá prezentácia kreslila znova a rozišli by sa.
- **SVG ručne exportované z aplikácie:** pri zmene tokenov by zastarali bez upozornenia; generátor s testom aktuálnosti to stráži.
- **Biela (jednofarebná) verzia na modré slajdy:** pri 6 % vyzerá svetlá verzia na modrej dobre (overené na titulnom slajde); ďalší variant by bol len na údržbu.
