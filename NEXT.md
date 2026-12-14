# NEXT – otvorené body

Stav k 14. 12. 2026 (v1.15.1). Pred tvrdením, že bod je otvorený, overte `git log`.

## Rozhodnúť
- [ ] **Podmienky použitia (`LICENSE.md`)**: dať na kontrolu právnemu oddeleniu SFZ. Od 17. 11. 2026 (Ján Letko) bez súhlasu SFZ smú obsah používať a upravovať len zamestnanci SFZ; zmluvní partneri potrebujú písomný súhlas.

## Doplniť
- [ ] **Ročníkové logá generátorom pre ľubovoľný rok** (Futbalista roka, Grassroots Gala, aj čierne a biele): ročník je text v písme, ktoré nie je v podkladoch (nie je to BauPro z manuálu; zo súborov 2023/2024 máme len číslice 0, 2, 3, 4). Potrebujeme od grafika názov a súbor písma ročníka alebo číslice 0 – 9 v krivkách a schválenie čiernej a bielej verzie; potom generátor `npm run rocnik`.
  - 17. 11. 2026: číslice ročníka **nie sú Gill Sans Nova** (porovnaných 29 rezov, ani klasický Gill Sans) ani písmo názvov podznačiek. Podľa podmnožín písiem vložených v PDF manuálu 2024 je to takmer iste **Graphik** (Commercial Type): Graphik Regular obsahuje práve číslice 0, 2, 3, 4, Graphik Black písmená A G L O R S T („GRASSROOTS GALA“), Graphik Medium a Bold písmená „TURNAJ“ a „REGIONÁLNY“. Krivkami overiť nejde, kým nemáme font Graphik – vyžiadať od Codes (autor manuálu) spolu s licenciou.
  - 17. 11. 2026: font Graphik dodal Ján (licencia potvrdená), je v `brand/fonts/Graphik/`. **Overené krivkami:** číslice ročníka sú **Graphik Regular** (0, 2, 3 – odchýlka 0,03 – 0,06 jednotky), „GRASSROOTS GALA“ **Graphik Black** (0,1). Ostáva: overiť „REGIONÁLNY TURNAJ“ (Medium/Bold), schválenie čiernej a bielej verzie a generátor `npm run rocnik` – písmo už nechýba.
- [ ] Build skript pre `components/bundle.js` (napr. esbuild) – dnes sa zmeny v `components/src` prenášajú do bundla ručne.

## Ihrisko (ADR 0006)
- [x] V aplikácii Rozvoj klubu nahradený vlastný `src/components/sfz/pitch-scene.tsx` a `pitch-scene.css` komponentom `PitchScene` z balíka (názvy rolí z next-intl cez `roleLabels`, pozadie cez `.sfz-pitch-backdrop`) – jej PR #546 s v1.14.1, zlúčený 29. 11. 2026; súbežný PR #547 zavretý ako nahradený.
- [ ] Generátor SVG (`npm run build:ilustracie`) potrebuje Node ≥ 23.6 (načíta `.ts` priamo); CI beží na Node 22, ale SVG len kontroluje testom cez Vitest. Pri prechode CI na Node 24 zvážiť spúšťanie generátora aj v CI.

## Logo Ihrisko (ADR 0007)
- [ ] Po vydaní v1.15.0: v aplikácii (Ihrisko, krok C7 jej ADR 0089) nahradiť logo v hlavičke a na prihlásení (D), favicon (malá ikona), ikonu a OG obrázok.
- [x] Logo v artefakte SFZ Design System ako skupina assetov `Ihrisko-logo` (29. 11. 2026, verzia artefaktu 50) – `Ihrisko` v artefakte sú ilustrácie.
- [ ] Podznačky programov pod Ihriskom (mentoring a vzdelávanie rozhodcov, delegátov a pozorovateľov rozhodcov) – po potvrdení názvov Jánom, každá s vlastným ADR.
- [ ] Ukázať logo marketingu SFZ (vlastník manuálu).

## Logo Rozvoj klubu (ADR 0005)
- [x] **Písmeno J** v logu Rozvoj klubu je z Gill Sans Nova SemiBold – písma log manuálu (17. 11. 2026); od 18. 11. 2026 stojí na účiarí a vo výške verzálok (v1.12.1).
- [x] Licencia Gill Sans Nova – potvrdil Ján Letko 17. 11. 2026 (SFZ, manuál od Codes); fonty v `brand/fonts/Gill-Sans-Nova/`.
- [x] Licencia Graphik – potvrdil Ján Letko 17. 11. 2026; fonty v `brand/fonts/Graphik/`.
- [ ] Nahradiť logo v aplikácii Rozvoj klubu po vydaní v1.12.1 (hlavička B, prihlásenie A; favicon a ikona bez zmeny).
- [ ] Ukázať logo marketingu SFZ (vlastník manuálu) – ak ho prevezme do manuálu, nahradiť jeho verziou.

## Synchronizácia s artefaktom
- Zmeny tokenov, komponentov a log robiť tu; do artefaktu SFZ Design System ich prenášať pri vydaní novej verzie (mapovanie v `docs/artefakt/README.md`). Písma z `brand/fonts/` a `LICENSE.md` sa neprenášajú.
- [x] Artefakt zodpovedá v1.15.1 (14. 12. 2026, verzia artefaktu 52): zalamovanie päty okna Modal (`bundle.css`, popis Modal).
- [x] Artefakt zodpovedá v1.15.0 (29. 11. 2026, verzia artefaktu 50): logo Ihrisko ako skupina `Ihrisko-logo`, riadok v brand booku.
- [x] Artefakt zodpovedá v1.14.0 (29. 11. 2026, verzia artefaktu 48): ikony z v1.13.0, `PitchScene` so zdrojmi, náhľadom a README, SVG ihriska ako skupina assetov `Ihrisko`.
