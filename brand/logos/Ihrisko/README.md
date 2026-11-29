# Ihrisko SFZ

## Ihrisko SFZ

Logo projektu a webovej aplikácie Ihrisko – rozvoj futbalu (nástupca aplikácie Rozvoj klubu). **Nie je v SFZ Design Manual 2024‑01** – je poskladané z jeho kriviek a písma log ako `Rozvoj-klubu/` (ADR 0005); varianty D a ikony navyše skladajú znak SFZ s čiarami ihriska z ilustrácie dizajn systému (ADR 0007).

Farebnosť z manuálu: `#1450df` (2935 C), `#ec1c24` (Warm Red C).

Varianty:
- **A** podznačka (znak · IHRISKO · „SFZ“) – oficiálne logo projektu: prezentácie, dokumenty, tlač, e-maily.
- **D** s ihriskom – modrá doska s bielymi čiarami ihriska, farebný znak SFZ na stredovom kruhu a vedľa názov IHRISKO. Logo aplikácie: hlavička (NavBar) a prihlásenie.
- **D – značka** – len doska so znakom, bez názvu (avatar, profil na sociálnych sieťach, miesta, kde je názov napísaný vedľa).
- **ikona** – doska ihriska so znakom na štvorci `brand-blue`; ikona aplikácie od 48 px (plocha telefónu, PWA).
- **malá ikona** – ihrisko bez znaku SFZ, v strede výkopový bod; favicon 16 – 32 px.

Súbory (SVG = vektor pre web, PNG = náhľad a tlač; priehľadné pozadie okrem ikon):
- `ihrisko-A-farebne.svg`, `ihrisko-A-farebne.png` – farebný
- `ihrisko-A-biele.svg`, `ihrisko-A-biele.png` – biely inverzný
- `ihrisko-A-cierne.svg`, `ihrisko-A-cierne.png` – čierny jednofarebný
- `ihrisko-D-farebne.svg`, `ihrisko-D-farebne.png` – farebný (modrý názov) na svetlé pozadie
- `ihrisko-D-tmave.svg`, `ihrisko-D-tmave.png` – modrá doska a biely názov do tmavej témy
- `ihrisko-D-biele.svg`, `ihrisko-D-biele.png` – biely jednofarebný (doska obrysom) na `surface-brand` a fotografie
- `ihrisko-D-znacka-farebne.svg`, `ihrisko-D-znacka-farebne.png` – značka bez názvu, farebná
- `ihrisko-D-znacka-biele.svg`, `ihrisko-D-znacka-biele.png` – značka bez názvu, biela
- `ihrisko-ikona.svg`, `ihrisko-ikona.png` (1024 × 1024) – ikona aplikácie
- `ihrisko-ikona-mala.svg`, `ihrisko-ikona-mala.png` (1024 × 1024) – favicon

D a ikony nemajú čiernu verziu – doska je plná plocha; do čiernobielej tlače sa použije A čierne.

Pravidlá: farebný variant len na bielej alebo `surface-raised`; `D-tmave` v tmavej téme; biely na `surface-brand` a fotografiách; čierny do čiernobielej tlače. Biele a čierne SVG sú jednofarebné a cez `<img>` sa neprefarbujú. Ochranná zóna: ¼ výšky loga zo všetkých strán. Minimálna výška: A na webe 24 px, na slajde 48 px – v NavBare A nepoužívať; D v NavBare 36 px (na 375 px široké ≈ 161 px), inde min. 24 px. Ikona od 48 px, pod 48 px (favicon 16 – 32 px) len malá ikona – znak SFZ je pri 16 px nečitateľný. Zaoblenie je súčasťou súboru, pre iOS (`apple-touch-icon`) sa použije PNG. Logo nikdy nekresliť, neprefarbovať ani nenakláňať.

Pôvod tvarov: znak SFZ (vrátane bieleho disku vo farebnej verzii) a „SFZ“ sú krivky z `Vzdelavanie-trenerov/`. Písmená názvu IHRISKO sú krivky **Gill Sans Nova SemiBold** (`brand/fonts/Gill-Sans-Nova/`) – písmená I, H, S v logách manuálu nie sú, preto je celý názov z písma, nie miešaný s krivkami log; výška verzálok a prestrkanie ako v logu Rozvoj klubu. Čiary ihriska majú pomer a rozmiestnenie kresby `PitchScene` (840 × 544, ADR 0006), tenké (2,8 % výšky dosky) s krytím 60 %; stredový kruh je zväčšený, aby niesol znak.
