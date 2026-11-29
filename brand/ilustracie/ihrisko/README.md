# Ihrisko s rolami klubu

Štadión s ihriskom, jedenástkou v rozostavení 4-3-3 a ľuďmi okolo klubu: tréner a tímový manažér na lavičke, vedenie klubu v lóži, rodičia a fanúšikovia na tribúne, dobrovoľníci pri bráne, mentor zväzu na boku. Schválený návrh „Ihrisko – pozadie a 404“ (Ján Letko, 29. 11. 2026), ADR 0006.

| Súbor | Rozmer | Kam |
| --- | --- | --- |
| `ihrisko-na-sirku-svetle.svg` | 1200 × 820 | slajd 16:9, dokument, web vo svetlej téme |
| `ihrisko-na-sirku-tmave.svg` | 1200 × 820 | to isté v tmavej téme |
| `ihrisko-na-vysku-svetle.svg` | 820 × 1200 | slajd na výšku, mobil, A4 na výšku |
| `ihrisko-na-vysku-tmave.svg` | 820 × 1200 | to isté v tmavej téme |

Súbory sú bez popisov rolí a bez návštevníka („Vy“) – roly nesú len ikony, hráči čísla dresov. Pozadie okolo štadióna je priehľadné.

## Pravidlá

- **Ako pozadie** (slajd, dokument, web): krytosť 6 %, v tmavej téme tmavá verzia so 7,8 % (×1,3). Nikdy viac – text nad ním musí ostať čitateľný. Na slajdoch hotová trieda `slide--ihrisko` (titul a predel), v aplikáciách komponent `PitchScene` s `.sfz-pitch-backdrop`.
- **Ako ilustrácia** (napr. stránka nenájdená): plná krytosť, s popismi rolí – v aplikácii `<PitchScene labels lost />`, nie tieto súbory.
- Svetlá verzia aj na modrej ploche (`surface-brand`); na tmavom pozadí tmavá.
- Neprefarbovať, neorezávať štadión, nepridávať rozhodcu ani hráčov. Zmena kresby patrí do `components/src/pitch-scene-data.ts` a súbory sa pregenerujú: `npm run build:ilustracie` (Node ≥ 23.6). Ručne ich neupravujte.
- Farby sú zapečené z `tokens/tokens.json` (SVG tokeny nenačíta); po zmene tokenov pregenerovať.
