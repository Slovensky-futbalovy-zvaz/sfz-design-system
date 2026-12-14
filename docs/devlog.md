# Devlog

Pracovný denník repozitára. Najnovší záznam hore. E‑maily, tokeny a ID sú v zápisoch maskované.

## 2026-12-14 – v1.15.1: päta okna sa zalamuje

**Čo sa urobilo**
- `.sfz-modal__foot` dostal `flex-wrap: wrap`; test v `tests/styles.test.ts` to stráži. Popis v `components/docs/Modal.md`.

**Artefakt**
- Artefakt SFZ Design System (verzia 52) zodpovedá v1.15.1: nahratý `components/bundle.css` a `components/Modal/README.md`, v indexe `lastChange`. Pred nahratím sa `bundle.css` a popis Modal v artefakte zhodovali s v1.15.0 (sha256).

**Čo nefungovalo a prečo**
- Od 640 px je päta `flex-direction: row` bez zalamovania a tlačidlá majú `width: auto`, takže pri viacerých tlačidlách pretiekli okno na obe strany (`justify-content: flex-end`). Prišlo sa na to v aplikácii Ihrisko pri detaile aktivity so siedmimi tlačidlami (jej PR #687, kde je oprava zatiaľ prepisom a e2e testom).

## 2026-11-29 – v1.15.0: logo Ihrisko

**Čo sa urobilo**
- Skupina `brand/logos/Ihrisko/` (A × farebný/biely/čierny, D × farebný/tmavý/biely, D-značka × farebná/biela, ikona, malá ikona; SVG + PNG, README) a ADR 0007. Výber Jána Letka 29. 11. 2026 na plátne Claude Design: A pre projekt, D pre aplikáciu (aj prihlásenie), ikona I2 od 48 px, favicon bez znaku s výkopovým bodom, tenké čiary.
- SVG generované skriptom z kriviek `Vzdelavanie-trenerov/` a glyfov Gill Sans Nova SemiBold; PNG vykreslené v headless Chromiu (logá 1600 px na šírku, ikony 1024 × 1024).

**Artefakt**
- Logá prenesené do artefaktu SFZ Design System (verzia 50) ako skupina `Ihrisko-logo`: skupina `Ihrisko` tam od v1.14.0 patrí ilustrácii ihriska a asset skupiny sa nesmú zlúčiť. Mapovanie doplnené v `docs/artefakt/README.md`.

**Čo nefungovalo a prečo**
- Favicon so znakom SFZ – pri 16 px nečitateľný; favicon s „i“ v stredovom kruhu – číta sa ako ikona informácie. Hrubšie čiary ihriska – Ján vybral tenké. Varianty B a C – zamietnuté v prospech D (ADR 0007).

## 2026-11-29 – v1.14.1: pozadie ihriska sa nenaťahuje

**Čo sa urobilo**
- `.sfz-pitch-backdrop` dostal `align-items: flex-start`; test v `tests/ilustracie.test.ts` to stráži (overené vrátením opravy – test padne).

**Čo nefungovalo a prečo**
- V 1.14.0 bolo pozadie `display: flex` s predvoleným `align-items: stretch`: na dlhej stránke dostal obrázok `.sfz-pitch` výšku celej stránky, SVG ostalo v pomere 1200 × 820 a značky (v percentách obrázka) ušli mimo kresbu – na mobile až ~3 600 px nadol. Náhľad v artefakte to neukázal (rámik nižší ako obrázok); prišlo sa na to pri prechode Rozvoja klubu na balík (jeho PR #547 to zatiaľ prepisuje v `page-frame.css`).

## 2026-11-29 – v1.14.0: ilustrácia ihriska (`PitchScene`)

**Čo sa urobilo**
- Komponent `PitchScene` prevzatý z aplikácie Rozvoj klubu (`src/components/sfz/pitch-scene.tsx` a `.css`, jej PR #541; schválený návrh „Ihrisko – pozadie a 404“) – bez next-intl: názvy rolí sú prop `roleLabels` s predvolenými slovenskými. Štýly ako `.sfz-pitch*` v `bundle.css`, pozadie `.sfz-pitch-backdrop`.
- Kresba (tvary, hráči, roly, farby častí ako názvy tokenov) je v `components/src/pitch-scene-data.ts` – čistý TS bez JSX, aby ho načítal komponent aj `scripts/build-ilustracie.mjs`. Ten generuje štyri SVG do `brand/ilustracie/ihrisko/` s farbami zapečenými z `tokens.json`.
- Šablóna slajdov: `.slide--ihrisko` (pseudo-element pod obsahom, `isolation: isolate`) na titule, voliteľne na predele; náhľad `01-titul.png` nanovo (headless Chrome 960 × 540).
- ADR 0006, README ilustrácie, brand book (časť Ilustrácie), README, `SlideTitle`, `SlideSection`, skill.

**Čo treba vedieť**
- Testy (`tests/ilustracie.test.ts`): SVG sú aktuálne, `bundle.css` má pre každú časť rovnaké tokeny ako `PITCH_PAINT`, `bundle.js` vykreslí `PitchScene` znak po znaku rovnako ako zdroj (vyhodnotí bundle s Reactom a porovná `renderToStaticMarkup`), cesty v `slide.css` existujú.
- `bundle.js` stále ručne: sekcie `pitch-scene-data.ts` a `pitch-scene.tsx` sú výstup esbuildu (`--jsx-factory=React.createElement`) s premenovaným `React6` a `cx5`.
- Vizuálne overené v prehliadači: SVG vo svetlej aj tmavej verzii, ukážka komponentu vo svetlej aj tmavej téme (s popismi aj ako pozadie), titulný slajd vo svetlej aj tmavej téme.
- Značky v SVG majú rovnaký priemer na šírku aj na výšku (3,1 % šírky kresby na šírku), aby boli na výšku čitateľné ako na mobile, kde CSS drží minimum 16 px.

**Čo nefungovalo a prečo**
- Prvé premenovanie `cx` → `cx5` v bundli regulárnym výrazom zasiahlo aj SVG atribút `cx` kruhov – stredový kruh a lopta sa kreslili v rohu. Odhalil to vizuálny náhľad; odvtedy to stráži test porovnania bundla so zdrojom.

## 2026-11-18 – v1.13.0: ikony pre účet a vzhľad

**Čo sa urobilo**
- Sedem ikon z Lucide (`sun`, `moon`, `monitor`, `log-in`, `external-link`, `shield`, `mail`) v `icons.tsx`, `bundle.js`, dokumentácii a teste. Potrebuje ich osobné menu, prihlásenie a nastavenia v aplikácii Rozvoj klubu (maketa schválená Jánom Letkom).

**Čo treba vedieť**
- Rozbaľovacie menu (popover) DS nemá; aplikácia ho skladá z tokenov a ak sa osvedčí, presunie sa sem.

**Čo nefungovalo a prečo**
- Nič.

## 2026-11-18 – v1.12.1: J v logu Rozvoj klubu na účiarí

**Čo sa urobilo**
- J v šiestich SVG (A, B × farebný/čierny/biely) nahradené krivkou J z Gill Sans Nova SemiBold: body pod y = 200 posunuté hore o 227 jednotiek (spodok oblúka na účiarí), mierka a vrch z R toho istého riadku, poloha z kerningu písma (HarfBuzz, OJ = 0) a prestrkania odvodeného metódou najmenších štvorcov z R, O, Z, V, O. Pri B, kde je J najpravejšie, sa plátno rozšírilo o 0,6 jednotky (pravý okraj ostal). PNG znova cez `sips`.
- Ján vybral z náhľadov: J pod účiarím (pôvodné, s opravenou výškou a tromi medzerami O–J), J na účiarí zo základného J a z `J.alt01` – základné J.

**Čo treba vedieť**
- Pôvodné J sedelo o 0,09 jednotky nižšie a bolo o 0,1 % menšie, ako dáva písmo (vrch 8,963 namiesto 8,871 vo variante B) – chyba pri skladaní, nie v písme.
- Gill Sans Nova nemá J na účiarí: `J` aj `J.alt01` siahajú na −227 / −231.
- Náhľady s výrezom a pomocnými čiarami: Chrome headless (`--screenshot`) zo stránky s `<img>` / `<svg><image>`; `sips` na zložené SVG (vnorené `<svg>`) kreslí rozmazane a s čiernym pozadím.

## 2026-11-17 – v1.12.0: Logo aplikácie Rozvoj klubu

**Čo sa urobilo**
- Skupina `brand/logos/Rozvoj-klubu/` (A, B, ikona × farebný/biely/čierny, SVG + PNG, README) a ADR 0005. Ján Letko vybral z variantov A (podznačka), B (kompaktný), C (vertikálny), samostatný znak a ikona – porovnanie vedľa existujúcich podznačiek vo svetlej a tmavej téme, pri 16 – 180 px a v hlavičke na 375 px.
- Tvary sú krivky z `Vzdelavanie-trenerov/*-cierne.svg` (znak, „SFZ“, R O Z V L) a z podtitulu `sfz-D-cierne.svg` (K U B), farebný znak z `vzdelavanie-trenerov-farebne.svg`; posunuté a zmenšené, nie prekreslené. Generátor (Python, mimo repozitára) skladá súbory z týchto ciest.

**Čo treba vedieť**
- Písmo log: v PDF manuálu 2024 sú vložené Gill Sans Nova SemiBold a Bold, Bau Pro a Graphik. S fontom Gill Sans Nova (dodal Ján) sa šírky a ľavé okraje 11 písmen názvu „Vzdelávanie trénerov“ zhodujú na ±0,02 jednotky so SemiBold a „SFZ“ s Bold; klasický Gill Sans z macOS sa líši až o 0,3. J v logách nie je a podmnožina v PDF ho nemá – je to krivka z Gill Sans Nova SemiBold (tabuľka `glyf`).
- Podtitul loga SFZ a názvy podznačiek sú ten istý rez (šírky O, V, L po prepočte na výšku verzálok sedia na ±0,1 jednotky).
- PNG vyrenderované `sips` z SVG zväčšeného na cieľovú šírku (1600 px, ikona 1024 px), priehľadné pozadie.

- Písmo ročníkových log (Futbalista roka 2023, Grassroots Gala 2023, 2024): číslice ani písmená „GRASSROOTS GALA“ nesedia so žiadnym z 29 rezov Gill Sans Nova (najmenšia odchýlka ~0,5 – 1 jednotky, pri Gill Sans Nova v logách je ±0,02). Podmnožiny písiem v PDF manuálu ukazujú na Graphik (Regular = 0 2 3 4, Black = A G L O R S T, Medium a Bold = „TURNAJ“, „REGIONÁLNY“) – zapísané v `NEXT.md`.

- Graphik (18 rezov TTF z balíka od Jána, bez EOT/WOFF a ukážok) v `brand/fonts/Graphik/`. Porovnanie šírky, výšky a ľavého okraja písmen log so všetkými rezmi: číslice ročníka (Futbalista roka 2023, Grassroots Gala) = Graphik Regular (súčet odchýlok 0,03 – 0,06; Light 0,4 – 0,8), „GRASSROOTS GALA“ = Graphik Black (0,1; Bold 1,5). Font obsahuje licenčné podmienky Commercial Type v tabuľke `name`. Ján potvrdil licenciu. Balík npm +2,7 MB.
- Gill Sans Nova (43 rezov TTF z balíka od Jána, bez EOT/WOFF a ukážok) v `brand/fonts/Gill-Sans-Nova/` s README; Ján potvrdil licenciu. Balík npm ich obsahuje (`files` zahŕňa `brand`), +6,8 MB.

**Čo nefungovalo a prečo**
- Prvé J odvodené z U (pravý ťah a spodný oblúk) – Ján zamietol, Gill Sans má J pod účiarím. Druhé J z klasického Gill Sans (macOS) – nahradené, keď bol k dispozícii Gill Sans Nova.
- `qlmanage -t` na PNG: kreslí SVG v pôvodnej veľkosti do štvorca s bielym pozadím – nepoužiteľné.
- Variant B v prvej verzii mal názov ×1,75 a box s rezervou ako A; pri 36 px mali verzálky ≈ 7 px. Box sa zúžil na znak a názov zväčšil na ×2,2 (≈ 11 px).

## 2026-11-13 – v1.11.0: Button outline a Frame

**Čo sa urobilo**
- `Button` / `IconButton variant="outline"` a nový komponent `Frame` z aplikácie Rozvoj klubu (jej ADR 0046, tam dočasne `BackButton` a `ContentFrame` v `src/components/sfz/frames.tsx`) – v `components/src`, `index.d.ts`, `bundle.js` aj `bundle.css`; dokumentácia (`Frame.md`, doplnené `Button.md`, `IconButton.md`, `Card.md`), náhľady, pregenerované ukážky a testy.
- Variant namiesto propu: `Button` už má varianty ako triedu `sfz-btn--<variant>` a `Card` má `outline` v rovnakom význame (okraj); samostatný prop by sa kombinoval aj s variantmi, kde nedáva zmysel (`primary`, `danger`).

**Čo treba vedieť**
- `.sfz-btn` je `content-box`, preto má `outline` vlastné `box-sizing: border-box` – inak by okraj zväčšil tlačidlo zo 44 na 46 px.
- `bundle.js` stále ručne – `Frame` dopísaný podľa tvaru výstupu esbuildu.
- Náhľady neboli vizuálne skontrolované v prehliadači (potrebujú rámec artefaktu); vzhľad zodpovedá overenej verzii v aplikácii.

## 2026-11-12 – v1.10.1: dotyková plocha 44 px pre `sm` a `Chip`

**Čo sa urobilo**
- `Button`/`IconButton` `size="sm"` a `Chip` dostali pod `@media (pointer:coarse)` neviditeľný `::after` (centrovaný, `min-width`/`min-height: var(--touch-target)`), rodič `position:relative`. Vzhľad ostáva 36 px. Podnet: G5 v Rozvoji klubu (≥ 44 px na dotyk) – oprava centrálne namiesto prepínania na `md` v 14 miestach aplikácie.
- Krížik `sfz-chip__remove` má pod `pointer:coarse` `position:relative; z-index:1`, inak by ho prekryl `::after` chipu a ťuknutie by zachytil chip.
- Test pravidiel v `tests/styles.test.ts`.

**Čo treba vedieť**
- WCAG 2.5.8 (AA, 24 px) spĺňa už 36 px; 44 px zodpovedá Apple HIG a WCAG 2.5.5 (AAA).
- Pri medzere menšej ako 8 px sa plochy susedných `sm` prekrývajú (o rozdiel do 44 px); ťuknutie do prekryvu dostane neskorší prvok. Rodič s `overflow:hidden` plochu oreže.

## 2026-11-12 – v1.10.0: SectionTabs a MenuPanel ako zoznam

**Čo sa urobilo**
- `SectionTabs` a `MenuPanel columns="list"` z aplikácie Rozvoj klubu (tam dočasne zložené z tokenov, `CapsuleTabs` a `MenuList`) – v `components/src/navigation.tsx`, `index.d.ts`, `bundle.js` aj `bundle.css`; dokumentácia, náhľad, pregenerované ukážky a testy (správanie aj pravidlá v `bundle.css`).
- `BottomSheet` a `MenuSheet` v dokumentácii a náhľade odporúčajú na mobile `columns="list"`.

**Čo treba vedieť**
- `bundle.js` stále ručne – nové funkcie dopísané podľa výstupu esbuildu a overené parsovaním.
- Náhľady neboli vizuálne skontrolované v prehliadači; vzhľad zodpovedá overenej verzii v aplikácii (375 px aj desktop, obe témy). Overí sa znovu, keď aplikácia prejde na komponenty z balíka.

## 2026-11-11 – v1.9.1: skripty v ceste s medzerou

**Čo sa urobilo**
- `npm run qr` potichu nič nevygeneroval v ceste s medzerou (`…/SFZ Design system`). Skripty `qr`, `build:ukazky` a `build:tokens` teraz porovnávajú `realpathSync(process.argv[1])` s `fileURLToPath(import.meta.url)`.
- Regresný test v `tests/qr.test.ts` spúšťa `qr.mjs` z dočasného priečinka s medzerou.

**Čo treba vedieť**
- Test odhalil aj symlinky: Node dáva do `import.meta.url` skutočnú cestu (na macOS `/var` → `/private/var`), `process.argv[1]` nie. Oprava `build:ukazky` z 1.9.0 (len `fileURLToPath`) by pri spustení cez symlink zlyhala.

## 2026-11-11 – v1.9.0: grafy, mapy a päta slajdu

**Čo sa urobilo**
- Vzory grafov (10) a máp (4) v `docs/grafy/` s náhľadmi v artefakte a v ukážkach (skupiny Grafy a Mapy); podnet: interný Katalóg vizualizácií (170 typov grafov).
- Farby grafov podľa úlohy (ADR 0004): séria `chart-1`–`chart-3`, kontext `chart-4`, sekvenčná `chart-seq-*`, rozbiehavá `chart-div-*`, mapový podklad `map-*`. Palety overené na kontrast ≥ 3 : 1 a rozlíšenie pri poruchách farbocitu; testy v `tests/tokens.test.ts`.
- Päta slajdu s autorom a dátumom verzie (RRRR-MM) v brand booku, šablónach `templates/prezentacie/` a náhľadoch slajdov – pravidlo bolo predtým len v artefakte.
- Oprava `npm run build:ukazky` pri ceste s medzerou.

**Čo treba vedieť**
- `chart-2` už nie je červená a `chart-3` už nie je sivá. Komponenty systému `chart-*` nepoužívajú; aplikácie, ktoré ich používajú, treba skontrolovať. Vydané ako 1.9.0, nie 2.0.0 – názvy tokenov ostali.
- Štýl mapového podkladu pre MapLibre v `docs/grafy/README.md` nebol spustený nad reálnymi dlaždicami.
- `npm run qr` má rovnakú chybu s medzerou v ceste ako mal `build:ukazky`.
- Riadky s inštaláciou v README boli pri v1.8.0 vynechané (ostali na 1.7.1); teraz ukazujú 1.9.0.

## 2026-11-11 – v1.8.0: ikony míľnikov

**Čo sa urobilo**
- Ikony `flag`, `handshake`, `clipboard-list`, `file-check` z Lucide 1.70 v `components/src/icons.tsx` aj `bundle.js`. Prvky ikony (obdĺžnik, viac ciest) sú zlúčené do jednej cesty; počiatočné relatívne `m` je prevedené na absolútne `M` s relatívnym `l`, aby sa časti neposunuli.

**Čo treba vedieť**
- Podnet: míľniky sezóny vo Vizitke aplikácie Rozvoj klubu (dovtedy z lucide-react).

## 2026-11-11 – v1.7.1: Avatar ako kruh aj pri fotke na výšku

**Čo sa urobilo**
- Oprava `Avatar`: `.sfz-avatar` (inline-grid) mal automatický riadok, fotka na výšku ho natiahla a avatar bol ovál (28 × 37 px namiesto 28 × 28 pri `sm`). Pevná bunka `grid-template: 100% / 100%` – overené v Chromium na ukážkach (fotka 3 : 4 v `sm` aj `lg`: 28 × 28 a 56 × 56 px, bez opravy 28 × 37 a 56 × 75).
- Náhľad Avatar s fotkou na výšku, pregenerované ukážky, test pravidla v `bundle.css`.

**Čo treba vedieť**
- Podnet: fotka používateľa v hlavičke aplikácie Rozvoj klubu; tá má dočasnú obchádzku v `globals.css`, ktorú po prechode na `^1.7.1` odstráni.
- `npm run build:ukazky` nič nezapíše, keď cesta k repozitáru obsahuje medzeru (`import.meta.url` je URL-kódovaná, `process.argv[1]` nie) – ukážky boli pregenerované priamym volaním `vytvorStranku(nacitajUkazky())`.

## 2026-11-08 – v1.7.0

**Čo sa urobilo**
- Navigačné komponenty MenuSheet, MenuPanel, BottomSheet, Breadcrumbs, SearchField a SearchResults zlúčené v #5 (podnet: hlavička aplikácie Rozvoj klubu, ADR 0035 v jej repozitári).
- Vydanie v1.7.0 cez GitHub Releases.

**Čo treba vedieť**
- Aplikácia Rozvoj klubu môže prejsť na balík `^1.7.0` a zrušiť vlastné kópie týchto komponentov.

## 2026-11-07 – navigácia: plachty, cesta, hľadanie

**Čo sa urobilo**
- Pridané `MenuSheet` / `MenuPanel`, `BottomSheet`, `Breadcrumbs`, `SearchField` a `SearchResults` – v `components/src/navigation.tsx`, `index.d.ts`, `bundle.js` aj `bundle.css`; dokumentácia, náhľady, pregenerované ukážky a testy (vrátane fokusu, Esc a ťahu za úchyt).

**Čo treba vedieť**
- Podnet: hlavička aplikácie Rozvoj klubu podľa contineo.app (jej ADR 0035, PR cyriljanosko/RozvojKlubu#162) – komponenty tam vznikli dočasne z tokenov; po vydaní verzie ich prevezme z balíka.
- Komponenty nezávisia od Next.js: odkaz routera sa podáva cez `linkAs`. Texty sú props so slovenskými predvolenými hodnotami.
- `SearchResults` je len vzhľad zoznamu; načítanie (fetch, oneskorenie), klávesnicu combobox a skratku ⌘K rieši aplikácia (postup v `components/docs/SearchField.md`).
- `bundle.js` stále ručne – nové funkcie preložené esbuildom z `node_modules` (závislosť vitestu) a vložené, overené vykreslením cez `window.SFZ`.

## 2026-11-06 – v1.6.0

**Čo sa urobilo**
- Brand book v repozitári a v artefakte SFZ Design System zjednotený (#2).
- Komponenty Accordion, ProgressBar a nové ikony z #1 (autor Cyril Janoško) dokončené a zlúčené v #3: výplň ProgressBar `brand-blue-ink` (tmavá téma 1,99 → 4,84 : 1), komponenty v zozname v brand booku a README.
- Artefakt SFZ Design System aktualizovaný: Accordion, ProgressBar, bundle, typy, zdroje a brand book; zhoda s `main` overená porovnaním súborov.
- Vydanie v1.6.0 cez GitHub Releases.

**Čo treba vedieť**
- Aplikácia Rozvoj klubu môže prejsť na balík `^1.6.0` a zrušiť vlastné kópie Accordion a ProgressBar.

## 2026-10-28 – Accordion, ProgressBar, nové ikony

**Čo sa urobilo**
- Pridané `Accordion` / `AccordionItem`, `ProgressBar` a ikony `map`, `map-pin`, `compass`, `book-open`, `star` – v `components/src`, `index.d.ts`, `bundle.js` aj `bundle.css`.
- Dokumentácia v `components/docs`, náhľady v `docs/artefakt/components`, pregenerované `docs/ukazky/index.html`, testy vykreslenia a správania.

**Čo treba vedieť**
- Podnet: aplikácia Rozvoj klubu (redesign na SFZ Design System) ich mala dočasne vo vlastnej vrstve; po vydaní verzie ich prevezme z balíka.
- `bundle.js` je stále udržiavaný ručne – zmeny prenesené ručne a overené parsovaním.

**Ďalej**
- Vydať verziu (minor) cez GitHub Releases.

## 2026-10-22 (večer) – v1.5.1, premenovanie repozitára

**Čo sa urobilo**
- v1.5.0 zverejnená cez GitHub Releases.
- Repozitár premenovaný na `sfz-design-system`; prepnutý `origin` a prepísané odkazy (README, `package.json`, `CLAUDE.md`, skill `sfz-prezentacia`, návod na prenos) aj README v artefakte SFZ Design System.

**Čo treba vedieť**
- Staré adresy `design-system-sfz` GitHub presmerúva, kým niekto nevytvorí repozitár so starým názvom.
- Publikovanie do GitHub Packages po premenovaní overí až najbližší release.
- Skill `sfz-prezentacia` uložený v konte Claude treba aktualizovať (nový odkaz na repozitár).
- v1.5.1: tag sa vytvára cez GitHub Releases (push tagov z prostredia Claude neprechádza).

## 2026-10-22 – v1.5.0

**Čo sa urobilo**
- `danger-solid` (#dc1a21) pre plné červené tlačidlo a odznak – WCAG AA; `brand-red` ostáva pre značku.
- `docs/ukazky/index.html`: ukážky všetkých webových komponentov (generované z náhľadov artefaktu, lokálny React), overené na 390 a 1280 px v oboch témach.
- ESLint (TS, React, Hooks, jsx-a11y) – opravené nálezy (`any`, výraz ako príkaz, `role="presentation"` na pozadí dialógov; zmena prenesená aj do `bundle.js`).
- GitHub Actions CI a publikovanie do GitHub Packages; balík premenovaný na `@slovensky-futbalovy-zvaz/design-system`.
- QR generátor s lokálnou kópiou knižnice.

**Čo treba vedieť**
- `bundle.js` nemá v repozitári build skript; zmeny v `components/src` treba preniesť do bundla ručne (alebo doplniť build, napr. esbuild).
- GitHub Packages vyžaduje token s `read:packages` aj pre verejný balík.

**Čo nefungovalo a prečo**
- Ročníkové logá sa nedajú spoľahlivo generovať pre ľubovoľný rok: ročník je v písme, ktoré v podkladoch nemáme (porovnané s BauPro z manuálu – iný tvar aj hrúbka); k dispozícii sú len číslice 0, 2, 3, 4.

## 2026-10-21 (večer) – v1.4.0

**Čo sa urobilo**
- Generátor QR kódu SFZ (`tools/qr/`): jeden renderer `sfz-qr.js` pre prehliadač aj Node (cez `vm`), logo A vkladané bez úprav z `brand/` (`npm run build:qr-logo`), tvar kruh/štvorec, modrá/čierna.
- Vzory z prezentácie pre Fakultu ekonomiky a manažmentu SPU v Nitre: zvislá časová os, čísla s rozpisom, karta „Lekcia“, záver s QR kódom; šablóny 08 a 09.
- Pravidlo nedeliteľnej medzery do brand booku a skillu.

**Čo treba vedieť**
- Čitateľnosť QR overená dekóderom ZXing (zxing-cpp) pri 150 – 1024 px; dlhé odkazy (~100 znakov) pri malej veľkosti a natočení zlyhávajú občas → v dokumentácii odporúčanie skracovať odkazy, min. 280 px na slajde / 3 cm v tlači. OpenCV QRCodeDetector okrúhle body nečíta (nie je cieľový dekodér).
- Webový nástroj načítava `qrcode-generator` z cdnjs (pinovaná 1.4.4); bez internetu funguje len `npm run qr`.

**Ďalej**
- QR kód SFZ (kruh, odkaz na LinkedIn) nasadený ako PNG na záverečný slajd prezentácie pre Fakultu ekonomiky a manažmentu SPU v Nitre; overený ZXing pri 200 – 1024 px.
- v1.3.1 a v1.4.0 tagy overené proti commitom.

**Čo nefungovalo a prečo**
- Úložisko assetov artefaktu odstránilo z nahraného SVG vložené logo (sanitizácia `href` s data URI); v artefakte je preto náhľad QR ako PNG a dokumentácia odporúča PNG pre takéto systémy.
- Pri polomere bodu 0,43 modulu zlyhávali dlhé odkazy častejšie; zväčšené na 0,46.

## 2026-10-21

**Čo sa urobilo**
- v1.0.0 – v1.2.0: tokeny, React komponenty, logá, šablóny slajdov, skill `sfz-prezentacia`, zdroje artefaktu a návod na prenos do firemného konta.
- v1.3.0: modrý pás v hlavičke obsahového slajdu a vzor `LinkList` (zoznam s linkou namiesto klasických odrážok) podľa spätnej väzby na prezentáciu „Digitalizácia slovenského futbalu“ (Fakulta ekonomiky a manažmentu SPU v Nitre, 22. 10. 2026). Nové tokeny `slide-band`, `slide-list-title`, `slide-list-text`, `slide-band-height`.
- Repozitár prepnutý na public; pridané podmienky použitia `LICENSE.md` (zamestnanci a zmluvní partneri SFZ, ostatní len so súhlasom; kontakt o***@futbalsfz.sk).
- Tagy v1.0.0 – v1.3.0 vytvorené cez GitHub Releases a overené proti commitom.

**Čo treba vedieť**
- Artefakt SFZ Design System na claude.ai je synchronizovaný s v1.3.0 (LinkList, SlideContent s pásom, tokeny). Podmienky použitia sa artefaktu netýkajú.
- Push tagov z prostredia Claude cez proxy neprechádza; tagy sa robia cez Releases.

**Čo nefungovalo a prečo**
- `import.meta.url` v testoch pod jsdom – nahradené `process.cwd()`.
- Biela na `brand-red` má 4,41 : 1, nie 4,6 : 1, ako uvádzal pôvodný text; otvorené rozhodnutie `danger-solid` v `NEXT.md`.
