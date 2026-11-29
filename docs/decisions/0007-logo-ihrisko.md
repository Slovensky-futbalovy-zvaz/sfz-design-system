# ADR 0007 – Logo projektu a aplikácie Ihrisko

- **Stav:** prijaté
- **Dátum:** 2026-11-29
- **Rozhodol:** Ján Letko

## Kontext

Aplikácia Rozvoj klubu (https://klub.futbalsfz.sk) sa premenúva na **Ihrisko** (jej ADR 0089): už nejde len o rozvoj klubu, ale o rozvoj futbalu pre všetkých, ktorí sú na ihrisku – kluby, trénerov, hráčov, rodičov a neskôr aj rozhodcov, delegátov a pozorovateľov rozhodcov. Logo Rozvoj klubu (ADR 0005) preto nestačí; vydanie nového loga v balíku je podmienkou premenovania v aplikácii (jej krok C1).

V SFZ Design Manual 2024‑01 také logo nie je. ADR 0005 dovoľuje ďalšie logo aplikácie len poskladané z kriviek manuálu a s vlastným ADR. Dizajn systém má od v1.14.0 ilustráciu ihriska (`PitchScene`, ADR 0006), ktorú aplikácia používa v pozadí a na 404 – názov aplikácie z nej vychádza.

Ján Letko vyberal na plátne Claude Design 29. 11. 2026 z variantov A (podznačka), B (kompaktný), C (SFZ | IHRISKO) a D (s ihriskom), z ikon I1 (biely znak) a I2 (znak na ihrisku) a z dvoch faviconov – vo svetlej aj tmavej téme, v hlavičke na desktope a na 375 px, na prihlásení a pri 16 – 180 px.

## Rozhodnutie

- Logo je v `brand/logos/Ihrisko/` ako druhá skupina mimo manuálu.
- **A – podznačka:** skladba „Vzdelávanie trénerov SFZ“ – znak, IHRISKO v jednom riadku zarovnané na šírku „SFZ“, pod ním „SFZ“. **Oficiálne logo projektu** (prezentácie, dokumenty, tlač).
- **D – s ihriskom:** modrá doska (`brand-blue`) s bielymi čiarami ihriska v pomere kresby `PitchScene`, na stredovom kruhu farebný znak SFZ s bielym diskom, vedľa názov IHRISKO. **Logo aplikácie** – hlavička aj prihlásenie. `D-tmave` (biely názov) do tmavej témy, `D-biele` jednofarebné, `D-znacka` bez názvu.
- **Ikona (I2):** tá istá doska so znakom na štvorci so zaoblením 22,5 %; od 48 px.
- **Favicon (16 – 32 px):** ihrisko **bez znaku SFZ** s výkopovým bodom v strede – znak je pri 16 px nečitateľný (návrh Jána).
- **Čiary ihriska tenké** (2,8 % výšky dosky, krytie 60 %) – podľa Jána elegantnejšie.
- Tvary: znak a „SFZ“ sú krivky z `Vzdelavanie-trenerov/`; názov IHRISKO sú krivky Gill Sans Nova SemiBold (písmo názvov podznačiek, ADR 0005) – I, H, S v logách manuálu nie sú, preto je z písma celý názov. Čiary ihriska sú nová kresba podľa `PitchScene`, nie tvar z manuálu.
- Každý variant ako SVG + PNG, README s pravidlami, ochrannou zónou a minimálnou veľkosťou.

## Dôsledky

- Aplikácia (Ihrisko, krok C7 jej ADR 0089) po vydaní tejto verzie nahradí logo v hlavičke (D), na prihlásení (D), favicon, ikonu a OG obrázok; A použije v dokumentoch a prezentáciách.
- `Rozvoj-klubu/` ostáva v balíku, kým ho aplikácia používa; odstráni sa samostatným rozhodnutím.
- D a ikony obsahujú kresbu, ktorá nie je v manuáli (čiary ihriska okolo znaku). Logo neprešlo schválením marketingu SFZ ako vlastníka manuálu; ak ho bude chcieť do manuálu, nahradí sa jeho verziou.
- Ďalšie podznačky programov pod Ihriskom (mentoring a vzdelávanie rozhodcov, delegátov a pozorovateľov) sa budú skladať ako A a dostanú vlastné ADR, keď Ján potvrdí ich názvy.

## Zamietnuté alternatívy a prečo

- **B – kompaktný (znak + IHRISKO v riadku):** čitateľný, ale bez súvisu s názvom; D nesie ihrisko a je rovnako čitateľné pri 36 px.
- **C – „SFZ | IHRISKO“:** pri výške 36 px má názov ≈ 9 px; skôr pre slajdy a tlač, tam stačí A.
- **I1 – biely znak na modrej (ako Rozvoj klubu):** neodlíši aplikáciu od ostatných webov SFZ.
- **Hrubšie čiary ihriska (×1,5, krytie 85 %):** výraznejšie pri malých veľkostiach, ale ťažkopádne; Ján vybral tenké.
- **Favicon so znakom SFZ:** pri 16 px sa štít zlieva do škvrny.
- **Favicon s písmenom „i“ v stredovom kruhu:** číta sa ako ikona „informácie“.
