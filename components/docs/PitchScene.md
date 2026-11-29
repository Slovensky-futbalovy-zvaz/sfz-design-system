# PitchScene

Ilustrácia: futbalové ihrisko na štadióne s jedenástkou v rozostavení 4-3-3 a s ľuďmi okolo klubu – tréner a tímový manažér na lavičke, vedenie klubu v lóži, rodičia a fanúšikovia na tribúne, dobrovoľníci pri bráne, mentor zväzu na boku. Bez rozhodcu. Kreslená len tokenmi, takže sa sama prepína so svetlou a tmavou témou. Je to čistá dekorácia: celý blok má `aria-hidden="true"`, nič v ňom nie je klikateľné.

| Prop | Predvolené | Čo robí |
| --- | --- | --- |
| `labels` | `false` | názvy rolí pod značkami; keď je obrázok užší ako 560 px, skryjú sa (aj čísla dresov) |
| `lost` | `false` | návštevník s otáznikom mimo štadióna a stopa von z brány – stránka 404 |
| `portrait` | `false` | štadión otočený na výšku (mobil); značky ostávajú vzpriamené |
| `roleLabels` | slovenské názvy | vlastné názvy rolí (`coach`, `teamManager`, `clubBoard`, `parents`, `fans`, `volunteers`, `mentor`), napr. z prekladov aplikácie; chýbajúce ostanú slovenské |
| `lostLabel` | „Vy“ | popis pri návštevníkovi (len s `lost` a `labels`) |

Šírku určuje rodič (obrázok má `width: 100%`, pomer 1200 × 820, na výšku 820 × 1200); značky rastú so šírkou obrázka, najmenej 16 px.

## Použitie

- **Pozadie stránky:** jemné ihrisko za obsahom, 6 % krytosť, v tmavej téme ×1,3 (7,8 %). Na mobile na výšku, od `bp-sm` (640 px) na šírku. Rodič potrebuje `position: relative; isolation: isolate`:

  ```tsx
  <div className="sfz-pitch-backdrop">
    <PitchScene className="sfz-pitch-backdrop__landscape" />
    <PitchScene className="sfz-pitch-backdrop__portrait" portrait />
  </div>
  ```

- **Stránka 404:** `<PitchScene labels lost />` v plnej krytosti nad textom „Stránka sa nenašla“ (pozadie na tejto stránke vypnite, aby sa ihrisko neopakovalo).
- **Slajdy a dokumenty:** hotové SVG bez popisov v `brand/ilustracie/ihrisko/` (svetlá a tmavá verzia, na šírku aj na výšku); v šablónach slajdov trieda `slide--ihrisko`.

## Áno / nie

- Áno: jedno ihrisko na obrazovku – pozadie, alebo ilustrácia 404, nie obe.
- Áno: názvy rolí z prekladov aplikácie cez `roleLabels`, keď aplikácia nie je po slovensky.
- Nie: ihrisko ako ovládací prvok (klik na rolu, výber hráča) ani s animáciou – je to dekorácia.
- Nie: vyššia krytosť pozadia ako 6 % (7,8 % v tmavej) – text nad ním musí ostať čitateľný.
- Nie: prefarbiť, pridať rozhodcu alebo meniť rozostavenie v jednej aplikácii – zmena patrí sem, do `pitch-scene-data.ts`, a potom `npm run build:ilustracie`.
- Podnet: aplikácia Rozvoj klubu (schválený návrh „Ihrisko – pozadie a 404“, Ján Letko 29. 11. 2026).
