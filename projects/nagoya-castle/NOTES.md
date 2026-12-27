# Project 1 — Nagoya Castle keeps (1930s): working notes

> Moved here from the Claude working doc on 10 Dec 2026. **This file is now the source of truth** for tasks, logs and notes; the data lives in `research/` (dimensions, references, gables, sources). The career plan stays in claude.ai.

An isometric ink-and-flat-colour reconstruction of Nagoya Castle's main keep, small keep and the wall linking them, as they stood in the 1930s, in a web viewer where every element links to its source. Budget: about 100 hours, January to August 2027. This document changes as you work; the career plan stays stable.

## Brief

- **Why Nagoya:** the keeps burned in 1945, so this is a true reconstruction, yet measured drawings, hundreds of photos and a 64-volume Edo-period record survive.
- **Scope:** main keep (大天守), small keep (小天守) and the linking wall (橋台). Exterior only.
- **Period:** the 1930s, the state shown in the glass-plate photos and measured drawings.
- **Out of scope for now:** interiors, the Honmaru Palace (possible phase 2), the rest of the castle, which Project 2 can cover as a map.

**Long-term goal: the whole of Nagoya Castle**, built piece by piece in the same image and viewer: 2027 the keeps → 2028 the Honmaru Palace → 2029–2031 the Honmaru's turrets, gates, walls and moats → later the outer enclosures (Ninomaru, Sannomaru). The inner enclosure is mostly *documented*; the outer ones, whose buildings were removed after 1873, are mostly *inferred*. Every piece is published as it's finished.

**Definition of done:**

- [ ] Isometric ink-and-flat-colour view of the three structures, drawn in Inkscape
- [ ] Simple web viewer: pan, zoom, and clickable hotspots that open each source
- [ ] Each element marked as documented, inferred or invented
- [ ] A sources page: what you used, and what each source told you

## Sources, in reading order

All links below were checked on 30 Nov 2026 and load.

**Start here**

1.  [Nagoya City: Tower Keep Restoration (English)](https://www.nagoyajo.city.nagoya.jp/en/tenshu). What survives: 1932 survey drawings, the 64-volume *Kinjō Onkoroku*, glass-plate negatives.
2.  [Nagoya City: Honmaru Palace (English)](https://www.nagoyajo.city.nagoya.jp/en/nagoyajo/honmarugoten/about/). How the palace was rebuilt from 309 pre-war survey drawings and 700 photos: the same method you'll use.
3.  [Wooden keep plan, ch. 4: reconstruction evidence](https://www.nagoyajo.city.nagoya.jp/save/tenshu_information/2023/06/14/uploads/493779c55e8dac5c24057e98b30e6dbb.pdf). The city's ranked list of sources. It also explains why 19th-century photos are valid for your 1930s state: no major changes between the 1750s repair and the 1945 fire.

**Photos you can actually look at**

4.  [Cultural Heritage Online: "名古屋城"](https://online.bunka.go.jp/heritages/search/title:%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%9F%8E). High-resolution 1872 photos of the keep by Yokoyama Matsusaburō (Tokyo National Museum, Important Cultural Property).
5.  [National Diet Library: Nagoya Castle in prints and photographs (English)](https://www.ndl.go.jp/en/landmarks/sights/nagoyajo). Meiji–Shōwa photo albums and prints, including Kawase Hasui.
6.  [NYPL: 1930 postcard of the southwest turret and the keep](https://digitalcollections.nypl.org/items/c260bdb3-9b41-4552-e040-e00a18066d81). Exactly your period.
7.  ["Photographed Nagoya Castle" exhibition outline](https://www.city.nagoya.jp/kankobunkakoryu/cmsfiles/contents/0000185/185231/yoko.pdf) and [exhibition list of glass plates and Shōwa drawings](https://www.city.nagoya.jp/kankobunkakoryu/cmsfiles/contents/0000178/178224/web2.pdf). Titles to search for; the plates themselves are held by the city.

**Research texts (Japanese)**

8.  [Nagoya Castle Research Center Bulletin no. 1 (2020), full PDF](https://sitereports.nabunken.go.jp/files/attach/64/64086/140268_1_%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%9F%8E%E8%AA%BF%E6%9F%BB%E7%A0%94%E7%A9%B6%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC%E7%A0%94%E7%A9%B6%E7%B4%80%E8%A6%81%E7%AC%AC1%E5%8F%B7.pdf). Articles on why the keep is so tall, the 1750s repair records, and the stone base.
9.  [The keep base's design changes (Nabunken)](https://sitereports.nabunken.go.jp/en/article/123579/pdf_page). How the keeps and the linking wall were arranged.
10. For Project 2: [Edo-period survey plans tested with GIS (Nabunken)](https://sitereports.nabunken.go.jp/en/article/123624/pdf_page).

**Not loading for Claude (Dec 2026):** the drawings volume (table 1.1.2 was checked from your screenshot instead) and the photo-positions appendix. The old ch. 6 and plan_expert links were dead and are removed.

**Library book:** Kido Hisashi, *名古屋城* (Shōkokusha, 1943), in the [NDL catalogue](https://ndlsearch.ndl.go.jp/en/books/R100000002-I000000678663). Check whether it's viewable online from Spain.

### Finding and orienting photos

You need the **south and east faces** most (they're the ones you draw), plus close-ups of gables and the shachi.

**How to tell which side a photo shows:**

| Clue                              | East (camera looking west)                   | South (looking north)                             | West (looking east)                | North (looking south)      |
|-----------------------------------|----------------------------------------------|---------------------------------------------------|------------------------------------|----------------------------|
| Where is the small keep?          | Left of the main keep                        | In front of it                                    | Right of it                        | Hidden behind it           |
| Top roof (ridge runs north–south) | Ridge seen side-on, the two shachi far apart | Gable end facing you, shachi one behind the other | Ridge side-on                      | Gable end facing you       |
| Stone base                        | Lower (~12 m), standing on the inner bailey  | Lower, on the bailey                              | Tall (~20 m), rising from the moat | Tall, rising from the moat |
| Face width                        | Wider (17 bays)                              | Narrower (15 bays)                                | Wider                              | Narrower                   |

The first two clues are the quickest. A photo taken across water is almost always from the west or north.

**Already in source 3 (the ch. 4 PDF), with the direction printed in the caption:**

- p\. 4-5: both keeps, **east face** (大小天守閣（焼失）東面). The small keep is on the left, as the clues predict.
- p\. 4-6: two photos captioned **south face** (天守閣（焼失）南面). The straight-on one matches the south elevation drawing. The low close-up's gables match the **west** elevation instead (tall base too): probably the west face. Plus six interior photos.
- p\. 4-7: Shōwa measured elevations, **south** (南側立面圖, no. 56) and **west** (西側立面圖, no. 55), plus Edo-period drawings from the 1750s repair.
- p\. 4-9: Shōwa measured drawings: floor-2 plan (no. 50), longitudinal and cross sections (58, 59), north elevation (57, 1:100), and a floor-2 gable detail (76, 77, 1:20).

Full-resolution copies of all of these: `private/nagoya-castle/references/` (see its README).

**Where to look:**

- **[Nagoya Castle Digital Museum: collection database](https://nagoyajodm.city.nagoya.jp/database/)** (start here). The city's own archive, including the 1940–41 glass plates. Search 天守 or 大天守. Pre-opening; full launch planned for February 2027. Images are CC BY-NC-ND 4.0: credit “名古屋城総合事務所所蔵”, non-commercial, no edits.
- *Status 5 Dec 2026:* searching 天守 returns records without images (catalogue only during pre-opening). Images online now: the [pickup gallery](https://nagoyajodm.city.nagoya.jp/pickup/) with glass plates and Shōwa drawings of both shachi (useful for task G). Note the record titles you find, then check again after the February 2027 launch, before the gable study (by 11 Apr).
- **[Nagoya City Museum collection database](https://wwwb0.musetheque.jp/nagoya_city_museum)**: pre-war postcards, including sets titled 国宝建造物 恩賜名古屋城 (after 1930). Search 名古屋城.
- **Check every date:** anything after 1945 shows the 1959 concrete keep, not the original.
- **Tokyo National Museum, 1872** (Cultural Heritage Online): [名古屋城天守閣](https://online.bunka.go.jp/heritages/detail/585359) (TNM R-1449) · [名古屋城 壬申検査関係写真](https://online.bunka.go.jp/heritages/detail/534349) (R-1447, taken across the water-filled moat, so probably west or north) · [名古屋城](https://online.bunka.go.jp/heritages/detail/519786) · [名古屋城, stereo card](https://online.bunka.go.jp/heritages/detail/559769) (R-978; the back is labelled with both Kumamoto and Nagoya, so check it really is Nagoya).
- **NYPL 1930 postcard** of the southwest turret and the keep: likely shows the south and west faces.
- **NDL landmarks page** (source 5) for Meiji–Shōwa albums.
- **Wikimedia Commons:** search "Nagoya Castle" and look for photos dated before 1945.
- **[Japan Search](https://jpsearch.go.jp/)**: one search across ColBase, the NDL and many museum archives. Search 名古屋城 天守.
- **[Wikimedia Commons gallery 名古屋城](https://commons.wikimedia.org/wiki/%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%9F%8E)**: a c. 1880 photo of both keeps and a 1933 aerial photo.
- **[Edo-Tokyo Museum: main keep, mid-Meiji print](https://www.edohakuarchives.jp/detail-347548.html)**.
- **[Ogawa Kazumasa, 1898 collotype](https://museumcollection.tokyo/en/?p=75142)** (Tokyo Photographic Art Museum).
- **[Tohoku University, Kano collection](https://touda.tohoku.ac.jp/portal/en/item/10010030006796)**: Meiji–Shōwa Nagoya Castle postcards and prints, some from after 1930.
- **[Old Photos of Japan, 1880s](https://www.oldphotosjapan.com/photos/821/nagoya-castle)** and **[Emory, 1875–1895 print](https://eastasia.digitalscholarship.emory.edu/items/show/537)**.
- **Today's keep:** the 1959 concrete keep follows the old exterior closely and is easy to photograph from every side. Use it for overall shape, but check every detail against pre-1945 photos.

**The best book is still out of reach:** *国寶史蹟名古屋城* (Nagoya City, 1942, 2 vols), with the 1940–41 survey photos, is only listed as a [catalogue record](https://sitereports.nabunken.go.jp/135537), with no file.

**Search terms (N4 practice):**

| Japanese         | Reading                  | Meaning                                       |
|------------------|--------------------------|-----------------------------------------------|
| 名古屋城         | Nagoya-jō                | Nagoya Castle                                 |
| 大天守 / 小天守  | dai-tenshu / ko-tenshu   | main keep / small keep                        |
| 橋台             | hashidai                 | the walled passage linking the two keeps      |
| 昭和実測図       | Shōwa jissokuzu          | Shōwa-era measured drawings                   |
| ガラス乾板写真   | garasu kanpan shashin    | glass-plate photographs                       |
| 金城温古録       | Kinjō Onkoroku           | the 64-volume Edo-period record               |
| 破風 / 石垣 / 鯱 | hafu / ishigaki / shachi | gable / stone wall / roof-ridge fish ornament |

## Style and method

Changed on 26 Dec 2026 from pixel art to ink and flat colour, like an old parchment map or a museum reconstruction drawing (see *Technical decisions*). The style tests in `art/style-test/` show the look; they are reference only, not a base.

**Method**

1.  **Generator:** a small Python script you write step by step (`generator/mannequin.py`) reads `research/dimensions.csv` and writes `art/mannequin.svg`: plain isometric boxes at the right sizes and positions. A grey mannequin of the floors, the stone bases and, if it works, the roofs.
2.  **Draw over it in Inkscape** (`art/nagoya.svg`): real roof curves, gables, windows, stones, trees, light and dark. This is the drawing practice. When done, hide or delete the mannequin layer.
3.  **Export** SVG/PNG for the viewer. The web stack doesn't change.

**Fallback:** if a part gets too hard in code (likely the gables, maybe the roofs), draw that part by hand. If the generator doesn't work at all, draw everything in Inkscape on an isometric grid. Research and style stay the same either way.

Sizes come from the official dimensions, never from photos; photos give shape and detail. Anything without an official number is estimated against known parts ("spans 3 bays") and tagged *inferred*.

**Style spec** (starting point, not final)

- **View and light:** from the south-east; light from the south-west, so south faces are light and east faces dark.
- **Projection:** x = east, y = north, z = up, in metres; A = pixels per metre, chosen per drawing. The origin (0, 0, 0) is the centre of the main keep's floor 1 at bailey-ground level, drawn at (CX, CY).
  - `screen_x = CX + (x + y) · A`
  - `screen_y = CY + (x − y) · A / 2 − z · A · 1.2247`
- **Ink:** outlines #3A2E24, about 1.6 px, round joins; detail lines about 0.7 px. Optional slight hand-drawn wobble.
- **Palette:**

| Material       | Light   | Dark    |
|----------------|---------|---------|
| Plaster        | #F3ECDB | #D9CDB3 |
| Copper roof    | #8FAA9B | #6A877A |
| Clay-tile roof | #9A9C9F | #76797D |
| Stone          | #CDBB9C | #A9967A |

  Plus windows #3A2E24, gold ornaments #D4A02B, gable face #EDE3CC, parchment background #EADCBF.
- **Fonts:** IM Fell English / IM Fell English SC.
- **To verify:** the small keep's roofs (the test used grey clay tile; check against the references, task F). The test's gables are simplified; the gable inventory still applies.

**What GitHub Pages is for:** free hosting for a small interactive page from your repo: the castle with zoom and pan (Leaflet), clickable hotspots naming each part and its source, a toggle for the certainty overlay, and a sources page. Files: `index.html`, `castle.png`, `certainty.png`, `hotspots.json`, `sources.html`. It doubles as your portfolio.

**Repo layout:**

    <repo>/                    one repo for the whole portfolio (working name)
      docs/                    the website (GitHub Pages serves this folder)
        index.html             home: one card per project
        assets/                shared style.css and viewer.js
        nagoya-castle/         index.html (viewer), castle.png, certainty.png, hotspots.json, sources.html
      projects/
        nagoya-castle/
          NOTES.md             this file
          research/            dimensions.csv, references.csv, gables.csv, sources.md
          generator/           mannequin.py (your script) → art/mannequin.svg
          art/                 nagoya.svg (Inkscape), mannequin.svg, style tests, old pixel studies
      private/                 NOT published (.gitignore): references, sources, translations, notes

**Copyright: what goes in the repo** (general guidance, not legal advice)

- **Default: link, don't copy.** The public repo holds only your own work: the art, the code, your notes, and the dimensions table (facts, each with its source). For everything else, store the link and the item's reference (archive, photo number).
- **Your study copies** of PDFs and photos go in a private folder on your computer or Drive, never in the public repo.
- **Exceptions you may reuse with a credit:** images from ColBase, the Japanese national museums' database (free use, commercial included, if you cite the source); National Diet Library items marked "インターネット公開（保護期間満了）" (copyright expired: free use); NDL Image Bank and NDL Gallery images (free use, with a credit).
- **Old Japanese photos** are generally public domain if published before 1957 or taken before 1947. But the archive holding the scan may set its own terms. The city's 1940–41 glass plates are held by Nagoya: link to them, or ask the city before reproducing them.
- **Your drawing is your own work.** Using photos and drawings as reference for a new isometric view is normal; measurements are facts. Don't trace a single photo pixel by pixel.
- **Credit everything** on the sources page, even what you only linked.

**Earlier pixel-art plan (30 Nov–26 Dec 2026):** 8 px per ken, tested on 30 Nov (`art/studies/blockout_poc_8px.png`, still the site's placeholder), and an Aseprite file (`art/nagoya.aseprite`). Replaced by the ink style; kept for history.

## Key dimensions

From the city's wooden-keep plan, [drawings volume, ch. 1, table 1.1.2](https://www.nagoyajo.city.nagoya.jp/save/tenshu_information/uploads/39d6dd9e0979f80a6a514ad92b3c15ab_1.pdf) (not in the ch. 4 PDF). The main keep uses 1 ken = 7 shaku = 2,124 mm; the small keep uses 1 ken = 6.5 shaku = 1,973 mm. Checked against the table itself on 2 Dec 2026. Ridge and stone base heights: now from the same volume's drawings (section fig. 1.3.8 and elevations figs. 1.3.10–13), 14 Dec 2026.

The same figures, with every height also given from the bailey ground, are in `research/dimensions.csv`: that file is the one to keep up to date.

| Element                                     | Size                                                  | Notes                                                                                                                                                                                                                                          |
|---------------------------------------------|-------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Main keep, floors 1–2                       | 37.02 × 32.77 m (17 × 15 ken)                         | Five roofs, five floors, plus a basement; ridge runs north–south; front faces south. Not whole standard ken: each side is 912 mm longer than 17 × 15 × 2,124 mm, so some bays are wider. |
| Main keep, floor 3                          | 27.61 × 23.36 m (13 × 11 ken)                         |                                                                                                                                                                                                                                                |
| Main keep, floor 4                          | 21.24 × 16.99 m (10 × 8 ken)                          |                                                                                                                                                                                                                                                |
| Main keep, floor 5                          | 16.99 × 12.74 m (8 × 6 ken)                           |                                                                                                                                                                                                                                                |
| Main keep, basement                         | 27.61 × 23.36 m (13 × 11 ken)                         | Inside the stone base: not visible in the drawing                                                                                                                                                                                              |
| Main keep eave heights above the stone base | 4.14 · 8.21 · 16.34 · 23.72 · 30.14 m                 | Roofs 1 to 5, from the top of the stone base to the outer lower corner of the eave board (kayaoi)                                                                                                                                              |
| Main keep floor heights                     | Basement 4.19 · 3.95 · 6.92 · 7.56 · 6.92 · 4.40 m    | Floor to next floor, basement then floors 1 to 5                                                                                                                                                                                               |
| Main keep eave overhang                     | 1.91 · 2.22 · 2.22 · 2.09 · 1.88 m                    | Roofs 1 to 5, from the column line out to the eave edge                                                                                                                                                       |
| Main keep, stone base top to ridge          | 34.41 m (ridge line) · 35.78 m (ridge top)            | From the section's dimension lines (fig. 1.3.8): 棟高 and 最高高さ. The old unsourced 36.08 m is replaced. The shachi reach about 38.0 m |
| Main keep stone base                        | 12.5 m (bailey side) · 20.5 m (moat side, N and W)    | Scaled from the elevations' ground lines (figs. 1.3.10–13, ±0.2 m). The south face slopes from 12.4 m at its east end to about 20 m at its west end |
| Small keep, floor 2                         | 17.76 × 9.87 m (9 × 5 ken)                            | Two roofs, two floors, plus a basement; ridge runs east–west; front faces north. 1 ken = 1,973 mm here. Eave heights above its stone base: 4.75 m (roof 1), 11.32 m (roof 2)                                                                   |
| Small keep, floor 1                         | 26.04 × 17.94 m (13 × 9 ken, uneven bays)             | Was missing until now. Floor heights: floor 1 6.83 m, floor 2 4.40 m. Eave overhang 1.64 m (roof 1), 1.76 m (roof 2)                                                                                                                           |
| Small keep, basement                        | 17.76 × 9.87 m (9 × 5 ken)                            | Inside the stone base                                                                                                                                                                                                                          |
| Linking wall (hashidai)                     | 18.61 m long · 8.52–8.61 m wide                       | Buttressed earthen wall. 8.52 m wide at the main-keep end, 8.61 m at the small-keep end. The west (moat) side is the "sword wall" with blades on top                                                                                           |
| Roofs, 2nd to 5th                           | Copper tiles                                          | Plan specifies black oil paint on roofs 2–4 and bare copper on the 5th, which turns green. The 1st roof is clay tile (ch. 4). Colours in the 1930s are inferred: the photos are black and white                                                |

### Gable inventory: how to check

`research/gables.csv` is **measured by Claude from the city's design drawings** (drawings volume, ch. 1: figs. 1.3.10–13 for the main keep, 1.3.20–23 for the small keep), 14 Dec 2026. These are modern, scaled elevations of every face of both keeps, so all rows are `documented`. Every row was checked on the printed worksheets (`private/nagoya-castle/gable_worksheets.pdf`, 19 pages) by 20 Dec 2026, so the `checked` column was removed. Words like gable, eave, chidori and kara are explained in `GLOSSARY.md`.

**Columns**

- **roof:** 1 to 5 (main keep) or 1 to 2 (small keep), from the bottom. `none` rows record that a roof has no gable on that face.
- **type:** `chidori` (triangular), `kara` (curved bow with flared ends), `roof_end` (the top roof's own gable end), `none`.
- **centre_bay, from_bay, to_bay:** positions on the bay lines, counted from 0 at the face's left corner **as you stand facing that wall from outside** (south: left = west; east: left = south; north: left = east; west: left = north). `from`/`to` are the outer tips; `width_bays` = to − from.
- **base_m, apex_m, top_m:** heights above that keep's floor 1 (the top of its stone base) of the gable's lower ends, the top of its barge boards, and the top of its ornament (or the ridge, for `roof_end`).
- Measured to about ±0.2 m and ±0.2 bays.

**On the printed worksheets (about 1 h in total)**

1. Each main-keep face has a drawing page (red bay lines, blue metre lines, green documented eaves) and a table page. The small keep has one page per face.
2. For each row: does the gable's centre and tips fall on those bay lines? Are its base, apex and top at those heights? Tick ✓ if within half a metre or a quarter bay; otherwise write your value.
3. Copy any fixes into `gables.csv`.
4. **Dimensions:** the last pages list every row of `dimensions.csv` (heights, stone bases, levels, positions) and the page to check each on: the face drawings, the small keep pages, the combined elevation (p. 14), the plan (p. 15) or the section's printed figures (p. 16). Rows from table 1.1.2 are checked against the table screenshot (`private/nagoya-castle/sources/table_1-1-2_size_screenshot.png`). Tick if within ±0.3 m, then update `dimensions.csv` the same way.

**Findings (14 Dec 2026)**

- South and north faces are identical, and so are east and west: the keep is symmetric.
- South/north roof 2: the large central chidori sits up the roof slope, behind and above the two kara (its ends at 10.0 m, above the kara tops at 9.9 m). It belongs to roof 2.
- East/west roof 4: a kara, confirmed.
- The east face has its own drawing now; the old photo-and-mirror guess was right.
- Small keep: one central chidori on roof 1 of the north and south faces; gable ends on the east and west. The gable in photo 04 is on the south face.
- **Eaves are not straight:** they sag in the middle and rise towards the corners by about 1 m. The table's eave heights (eave board, kayaoi) are the height at the corners; the decorative upturned tip rises about 0.9 m above that. Mid-face heights for every roof are in `dimensions.csv`, with every height given twice: from that keep's floor 1 and from the bailey ground (corrected 20 Dec).
- Paired chidori on roof 3 (south/north): 比翼千鳥破風 (hiyoku chidori-hafu).

## Technical decisions

Each decision gets recorded here once made, with the reason, so you never re-argue it. Take dimensions from the measured drawings; use photos for shape and detail.

| Decision          | Proposed | Why | Status |
|-------------------|----------|-----|--------|
| Art style         | Isometric **ink and flat colour**, like an old parchment map or a museum reconstruction drawing. Drawn by hand in Inkscape over a grey mannequin made by a generator script (see *Style and method*). Replaces pixel art | Fits museums and atlases better; vector art scales and is easy to correct; matches the future battle-map project; trains hand drawing, which the battle maps' terrain will need | Confirmed 26 Dec |
| Projection        | Isometric with 2:1 slopes (A across, A/2 down), using the formula in *Style and method* | One formula drives the generator and any future view | Confirmed 26 Dec |
| Scale             | **Metres are the source of truth.** A (px per metre) is chosen per drawing | Vector art scales freely, so no pixel rounding rules. The CSVs keep only mm and m (px columns removed 26 Dec) | Confirmed 26 Dec |
| View direction    | From the southeast: south and east faces | The south face is the front. The east face is the inner-bailey side visitors saw. Both have glass-plate photos (east: nos. 014–015, south: 016) | Confirmed 20 Dec |
| Light             | From the south-west: south faces light, east faces dark; two tones per material | Flat colour needs one fixed light, and every future piece must match | Confirmed 26 Dec |
| Canvas            | The page fits the mannequin with margin; enlarge it when needed | A vector page grows without redrawing anything | Confirmed 26 Dec |
| Palette           | The palette in *Style and method*: light and dark tones for plaster, copper, clay tile and stone, plus ink, gold, gable face and parchment | A small palette keeps it coherent and quick | Confirmed 26 Dec |
| Inkscape layers   | One **layer** (with sub-layers) per building: main keep, small keep, linking wall. Inside each: stone base · walls · roofs · windows and gables · shachi. At the top: mannequin (locked; hidden or deleted at the end) · certainty overlay · guides (not exported) | Lets you hide, lock or move a whole building at once, redraw one part without touching the rest, and export the certainty overlay separately. A new turret or gate is just a new layer | Confirmed 26 Dec |
| Certainty marking | Three classes: documented (drawing or photo), inferred (reasoned, e.g. colours), invented (filler). Exported as a separate semi-transparent layer the viewer can toggle | Shows how you handle uncertainty without spoiling the main image | Confirmed 20 Dec |
| Web viewer        | Plain HTML, CSS and JavaScript, no build step. Leaflet with `L.CRS.Simple`, the exported PNG as an image overlay, hotspots from a JSON file (x, y, title, source, certainty). Drop the `image-rendering: pixelated` rules when the ink image goes in. Later: copy Leaflet into `docs/vendor/`; tile the image when it gets large | Pan, zoom and popups come built in. It's a map library, so the same skills carry straight into Project 2 and GIS jobs | Confirmed 5 Dec · updated 26 Dec |
| Hosting           | GitHub Pages, public repo, served from the `/docs` folder | Free, versioned, and the repo itself is portfolio evidence | Confirmed 5 Dec |
| Reference point   | Positions from the centre of the main keep's floor 1 (as measured on the plan). Heights from the bailey ground. This is the generator's origin (0, 0, 0). Place every point from the origin with its own `above_ground_mm` from `dimensions.csv`. Never add up floor heights | Each value is converted once, so errors don't accumulate. The centre is where the plan measurements start; the stone base's corner is hard to pin down because the base slopes | Confirmed 20 Dec · updated 26 Dec |
| Downpipes         | Not drawn | They appear in the city's modern design drawings (boxes under the eaves, pipes down the walls), but no 1930s source confirms them. Revisit only if a 1930s photo shows them | Confirmed 20 Dec |

### Keeping the whole castle possible

The keeps are the first piece of a larger image, not a separate drawing. Five rules from day one let you grow the canvas later without redrawing anything:

1.  **Never change the projection, the view or the light.** The same formula, seen from the southeast, light from the south-west, for every future piece. Sizes in metres.
2.  **Fix a world origin.** Positions are measured from the centre of the main keep's floor 1, and heights from the bailey ground (see *Reference point* above). Record every new building's position and levels relative to these in `dimensions.csv`, never relative to another building.
3.  **Grow the page, not the drawing.** In Inkscape, enlarge the page (Document Properties); nothing moves. Add the new building to the generator and rerun it.
4.  **One layer per building**, each with the same palette and the same light direction. A new turret or gate is just a new layer.
5.  **Let the viewer scale up.** Vector art exports at any size, and Leaflet shows a large image just as well; past a few thousand pixels, cut it into map tiles. That's the same technique as Project 2.

**How big would it get?** With the projection above, width ≈ A × (east–west m + north–south m); height ≈ half that, plus 1.22 × A × the tallest building's height in metres. At A = 4, a 200 × 200 m enclosure is about 1,600 × 1,100 px. Take the real sizes from Project 2: once the Edo-period plans are georeferenced, every wall, turret and gate gets an exact position you can transfer to the pixel grid.

## Task breakdown

About 100 hours in tasks of 1–5 hours, so every weekly session starts with a clear next step and ends with something visible. Each task has a target date (a Sunday). **Replanned 26 Dec for the ink style:** 11 h done in A, 79 h of tasks left, about 10 h of buffer for learning to code and to draw. The dates assume your minimum of 3 h a week, with Christmas and the June exams as light weeks. If today is past a task's date and it isn't ticked, you're behind; finishing early is buffer.

**A. Setup and research (December, done: 11 h)**

- [x] Read sources 1–3 and start the source log (3 h · by 6 Dec)
- [x] Put the portfolio online from **portfolio.zip** (single-repo layout, test viewer and drawing references, built by Claude 7 Dec): create one empty repo ([oscaralonsob/portfolio-recon](https://github.com/oscaralonsob/portfolio-recon), created 11 Dec), push with git (never the website upload, which ignores `.gitignore`), check `git status` shows nothing from `private/`, turn on Pages (`main`, `/docs`), check the home page and the Nagoya viewer (zoom, hotspots), back up `private/` (1 h · by 13 Dec) · **Done 11 Dec:** live at https://oscaralonsob.github.io/portfolio-recon/, nothing from `private/` on GitHub
- [x] Pick 6–10 reference photos (east, south and west faces) and note their numbers (2 h · by 13 Dec) · **Done 11 Dec, changed:** the 11 references in `private/nagoya-castle/references/` (south, west and north elevation drawings, plan, sections, gable detail, 3 photos from the 1940s) are enough to start. Look up more photos only when a detail needs one; recheck the Digital Museum after its Feb 2027 launch
- [x] Back up `private/` (Drive, Dropbox or a disk): split out of the task above (by 13 Dec)
- [x] Complete the Key dimensions table (small keep floor 1: done) and check the gable inventory and new heights in `research/gables.csv` and `dimensions.csv` on the printed worksheets (see *Gable inventory: how to check*) (1 h · by 20 Dec) · **Done 20 Dec:** every row of both files checked
- [x] Confirm or change the technical decisions above (1 h · by 27 Dec) · **Done 20 Dec:** all confirmed, plus two new ones (reference point, downpipes)
- [x] Set up the Aseprite file: canvas, layers, the blockout PNG imported as a guide layer, a 16 × 8 px grid (one ken step) (1 h · by 3 Jan) · **Done 21 Dec:** groups per building, blockout PoC as a reference layer, origin pixel at 352, 288 · *Superseded 26 Dec by the ink style*
- [x] Test the pipeline: export a first test PNG from your Aseprite file to `docs/nagoya-castle/castle.png`, push, and check it on the live site: sharp pixels when zoomed, the overlay toggle, hotspots in the right place (2 h · by 10 Jan) · **Done 21 Dec, changed:** tested on a local server instead of the live site, then the placeholder was restored; nothing pushed
- [x] Note any Japanese words you had to look up (1 h, for N4 · by 10 Jan) · **Done 21 Dec**

**B. Inkscape and the generator (January–February, ≈16 h)**

- [ ] Set up Inkscape: page, parchment background, the palette as swatches, the fonts, the layers (one per building, plus mannequin, certainty and guides) (1 h · by 3 Jan)
- [ ] Drawing practice in a separate file: the Bézier pen, one curved eave, one row of windows, a patch of stones (2 h · by 10 Jan)
- [ ] Generator 1: **one box**, the main keep's floor 1 with its two visible walls, from numbers typed into the script (2 h · by 17 Jan)
- [ ] Generator 2: read `dimensions.csv` and stack all five floors at their real heights (3 h · by 24 Jan)
- [ ] Generator 3: stone bases, small keep, linking wall (3 h · by 31 Jan)
- [ ] Generator 4: simple roofs (sloped planes). Fallback: draw them by hand (3 h · by 7 Feb)
- [ ] **First full mannequin:** check it against 2 elevations or photos, adjust, and share it (a post or a friend): a first visible win (2 h · by 14 Feb)

**C. Stone bases (February–March, ≈7 h)**

- [ ] Main keep base: outline, slope, stone courses (4 h · by 28 Feb)
- [ ] Small keep and linking-wall bases, with light and dark faces (3 h · by 7 Mar)

**D. Main keep walls and windows (March, ≈9 h)**

- [ ] Floors 1–2: walls, posts, windows (4 h · by 21 Mar)
- [ ] Floors 3–5: copy the repeated windows (3 h · by 28 Mar)
- [ ] Check window counts per face against the photos, then a flat colour pass (2 h · by 4 Apr)

**E. Roofs and gables (April–May, ≈18 h; the hardest part)**

- [ ] Gable study: sketch each gable flat from `gables.csv` and the elevations (3 h · by 11 Apr)
- [ ] Roofs 1–2: curved eaves, tile lines (4 h · by 25 Apr)
- [ ] Roofs 3–5 (4 h · by 9 May)
- [ ] Gables: triangular (chidori-hafu) and curved (kara-hafu) types (5 h · by 23 May)
- [ ] Roof colour: copper and clay tile, light and dark (2 h · by 30 May)

**F. Small keep and linking wall (June, ≈9 h; exam weeks)**

- [ ] Small keep walls and windows (3 h · by 6 Jun)
- [ ] Small keep roofs and gable; first check its roof material against the references (4 h · by 20 Jun)
- [ ] Linking wall with its earthen wall on top (2 h · by 27 Jun)

**G. Shachi and surroundings (July, ≈6 h)**

- [ ] Shachi on both keeps, plus metal fittings (3 h · by 4 Jul)
- [ ] Surroundings: ground, moat edge, a few trees. Practice for the battle maps (3 h · by 11 Jul)

**H. Certainty layer (July, ≈3 h)**

- [ ] Tag each part as documented, inferred or invented, and draw the overlay layer (3 h · by 18 Jul)

**I. Viewer and sources (July–August, ≈8 h)**

- [ ] Export the PNGs and load them into the viewer with an overlay toggle; drop the pixel-art settings (2 h · by 25 Jul)
- [ ] Write the hotspots JSON: 10–15 hotspots, each linked to a source (3 h · by 1 Aug)
- [ ] Write the sources page, and a short "how I built this" text, generator included (3 h · by 8 Aug)

**J. Publish (August, ≈3 h)**

- [ ] Publish on GitHub Pages and add it to your portfolio site (1 h · by 8 Aug)
- [ ] Write a short post about it, in Catalan or English (2 h · by 15 Aug)
- [ ] Tick **M1** in the career plan (by 15 Aug)

**K. After v1: other angles (to review once A–J are done)**

- [ ] Decide whether to add views from the other directions (southwest, northwest, northeast), with a "rotate" button in the viewer that switches between them. Each view is a separate drawing at the same scale and palette; the research, sizes and gable inventory carry over. The north and west faces are documented by the Shōwa elevations (nos. 57 and 55). First estimate: 50–60% of the first drawing's hours per view; the northwest view alone already shows all four faces together with the southeast one. The generator makes extra views cheaper: change the projection and rerun it. Meanwhile: fill `gables.csv` for all four faces, and keep each face on its own Inkscape layer (1 h to decide · Sep 2027)

## Source notes: chapter 4 in English

Summary of source 3 (wooden keep plan, ch. 4, pp. 4-1 to 4-13), paraphrased.

**What it means for your drawing**

- **The period you're drawing is the post-1755 state.** The city reconstructs the keep as it was after the Hōreki repair (1752–1755). Photos, drawings and maps show no major changes between then and 1945, so any photo from the 1870s to 1945 is valid for you.
- **Roofs:** the 1st roof stayed clay tile; roofs 2–4 became copper in the Hōreki repair; the 5th roof was copper from the start. Draw the 1st roof in a different material.
- **Stone base:** mostly rebuilt on the north and west faces in the 1750s. The east and south faces each got one small light window then: look for it in photos.
- **The small keep is better documented than it seemed:** its field notebooks include full plans and elevations. The floor-1 size you're missing is in there.

**The evidence, in the city's priority order**

| Priority | Type                                               | What survives                                                                                                                                                                                   | Used for                                            |
|----------|----------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------|
| 1        | Remains                                            | Stone bases of both keeps and the linking wall; a 1957 layout of 311 foundation stones                                                                                                          | Position and height reference                       |
| 2        | Artifacts                                          | 18 items: a gold-shachi scale, copper and clay roof tiles, fittings                                                                                                                             | Materials, patterns, techniques                     |
| 3        | Glass-plate photos                                 | 738 plates in total, 79 of the keep (55 exterior). Most from the city's survey by Murasawa Fumio (decided June 1939, photographed 1940–41); about 180 published in 1942 as 『国宝名古屋城図録』 | Shape, materials, how parts join                    |
| 4        | Shōwa measured drawings, field notebooks, rubbings | 282 drawings (56 main keep, 15 small keep), surveyed from 1932, finished in 1952; 279 notebooks                                                                                                 | All dimensions, from bay spacing to small details   |
| 5        | Old pictorial maps                                 | 26 drawings from the 1750s repair, incl. floor plans of every storey (1755)                                                                                                                     | Plans, member sizes, which posts run through floors |
| 6        | Documents                                          | *Kinjō Onkoroku* (64 vols), the 1755 repair specification, Nakai family records, timber lists                                                                                                   | Finishes, specifications, timber                    |

**Books worth looking for** (check the National Diet Library catalogue): 『国宝名古屋城図録』 (1942, ~180 of the 1940–41 photos), 『國寶建造物 第一期第一輯』 (1933, 27 photos of the keeps), 『日本古建築類聚』 (1933).

**Reading other Japanese sources**

- **PDFs:** upload the file to Google Translate's "Documents" tab or to DeepL. Both keep the layout.
- **Photos and scanned pages:** Google Lens on your phone translates text in images.
- **Ask Claude:** send the link and say what you need ("dimensions of the small keep", "what this table says").
- **N4 practice:** add new words to the search-terms table as you go.

## Source log

One row per source you actually use.

| Source                                                                                         | Link                                                                                                                        | What it shows                                                                                                                                                                                                                                                                                                                                                       | Reliability                                                                                                                                                                                       | Used for                                                                               |
|------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------|
| Nagoya City: Tower Keep Restoration (English)                                                  | [link](https://www.nagoyajo.city.nagoya.jp/en/tenshu)                                                                       | What survives: 1932 survey drawings, the *Kinjō Onkoroku*, glass-plate negatives                                                                                                                                                                                                                                                                                    | High: official city page, but a summary                                                                                                                                                           | Overview of the evidence                                                               |
| Nagoya City: Honmaru Palace (English)                                                          | [link](https://www.nagoyajo.city.nagoya.jp/en/nagoyajo/honmarugoten/about/)                                                 | Palace rebuilt in 2018 from Edo-period plans, 309 pre-war survey drawings and 700 photos                                                                                                                                                                                                                                                                            | High: official city page                                                                                                                                                                          | Method model; palace as phase 2                                                        |
| Wooden keep plan, ch. 4: reconstruction evidence (2023)                                        | [link](https://www.nagoyajo.city.nagoya.jp/save/tenshu_information/2023/06/14/uploads/493779c55e8dac5c24057e98b30e6dbb.pdf) | City's ranked evidence: 79 glass plates of the keep (taken 1940–41), 71 Shōwa drawings of the keeps (56 main, 15 small; p. 4-7), 1750s repair drawings, documents. No major changes from the 1752–55 repair to 1945 (p. 4-1). Roofs 2–4 changed from clay tile to copper in that repair; roof 5 copper from the start (p. 4-4). Checked against the PDF, 2 Dec 2026 | High: the city's technical plan, by specialists                                                                                                                                                   | Period choice; roof materials; photo and drawing inventory (English notes in this doc) |
| Wooden keep plan, drawings volume, ch. 1, table 1.1.2 (規模: size). A different PDF from ch. 4 | [link](https://www.nagoyajo.city.nagoya.jp/save/tenshu_information/uploads/39d6dd9e0979f80a6a514ad92b3c15ab_1.pdf)          | Both keeps floor by floor (table 1.1.2: sizes, floor heights, eave overhangs, eave heights; linking wall). Also the city's design drawings (figs. 1.3.x): elevations of all four faces of both keeps, sections with height dimensions, plans and roof plans, combined elevations with the linking wall | High: the city's technical plan. Table checked against the screenshot (2 Dec 2026); drawings read from the downloaded PDF (`private/nagoya-castle/sources/Capitulo 1 dibujos.pdf`), 14 Dec 2026 | Key dimensions, scale; gables, ridge and stone base heights, eave sag, positions (14 Dec) |
|                                                                                                |                                                                                                                             |                                                                                                                                                                                                                                                                                                                                                                     |                                                                                                                                                                                                   |                                                                                        |

## Work log

| Date       | What I did                                                                                                                                | Hours | Next step                                                              |
|------------|-------------------------------------------------------------------------------------------------------------------------------------------|-------|------------------------------------------------------------------------|
| 2026-12-02 | Task A1 done: read sources 1–3 (city overview, Honmaru Palace page, wooden-keep plan ch. 4 via the English notes)                         | 2     | Task A2: pick reference photos, east and south faces first (by 13 Dec) |
| 2026-12-02 | Checked table 1.1.2 (drawings volume) against the key dimensions: all matched. Added small keep floor 1, floor heights and eave overhangs | 0.5   | Task A2: pick reference photos, east and south faces first (by 13 Dec) |
| 2026-12-03 | Translated table 1.1.2 by hand (Japanese practice) and checked it against Claude's translation                                            | 1     | Task A2: pick reference photos, east and south faces first (by 13 Dec) |
| 2026-12-05 | Checked the Nagoya Castle Digital Museum (catalogue only until Feb 2027; shachi images in the pickup gallery). Confirmed the web viewer (Leaflet) and hosting (GitHub Pages) decisions | 1 | Task A2: put the portfolio online; then A3, reference photos (both by 13 Dec) |
| 2026-12-07 | Built the portfolio folder (site, test viewer, research CSVs) and extracted 11 drawing and photo references from the ch. 4 PDF into `private/` | 1 | Task A2: put the portfolio online; then A3, reference photos (both by 13 Dec) |
| 2026-12-10 | Moved tasks, log and notes from the Claude working doc into this file, now the source of truth | 0,5 | Task A2: put the portfolio online; then A3, reference photos (both by 13 Dec) |
| 2026-12-11 | With Claude: reviewed the project status, fixed outdated notes, linked this folder to GitHub. Site confirmed live. Decided the drawing references are enough for now (task A3 closed) | 0,5 | Back up `private/`; then the key dimensions and a gable inventory per face, from the elevation drawings (by 20 Dec) |
| 2026-12-14 | With Claude: found the city's design drawings in the ch. 1 PDF (elevations of every face of both keeps, sections, plans). Printed worksheets v2 | 1 | Check the measurements on the worksheets (by 20 Dec), then confirm the technical decisions (by 27 Dec) |
| 2026-12-18 | Checked all gables on the printed worksheets (both keeps, every face). Corrected the main keep's gable ends: the parts beyond were gutter boxes and downpipes, which won't be drawn for now. Claude put the corrections into `research/gables.csv` | 1,5 | Check the dimension pages 17–19 (by 20 Dec), then confirm the technical decisions (by 27 Dec) |
| 2026-12-20 | Checked all dimensions on the printed worksheets: no corrections. With Claude: corner eave heights now from table 1.1.2 (one shared 0.9 m row for the upturned tip), every height given from floor 1 and from the bailey ground, small keep roof-1 chidori trimmed (downpipes) | 1 | Confirm the technical decisions (by 27 Dec) |
| 2026-12-21 | Set up the Aseprite file: 640 × 512 canvas, 16 × 8 grid, one group per building, the blockout PoC as a reference layer, origin pixel at 352, 288 (main keep centre at ground level). With Claude: how a ken diamond is drawn and why floor 1's diamond is skewed | 0.5 | Test the pipeline: export a test PNG to the live site (by 10 Jan) |
| 2026-12-21 | Tested the pipeline locally (Aseprite export → viewer on a local server), then restored the placeholder. Noted the Japanese words I looked up. Section A done | 0.5 | Task B1: draw each floor's footprint as a diamond from the origin (by 17 Jan) |
| 2026-12-27 | Changed the art style from pixel art to ink and flat colour (decided 26 Dec after a style test). With Claude: replanned tasks B–K for Inkscape and a mannequin generator, recorded the style spec and decisions, removed the px columns from the CSVs, updated the site text | 1 | Set up Inkscape (by 3 Jan) |
|            |                                                                                                                                           |       |                                                                        |

## Questions and blockers

- [ ] (Add anything you get stuck on. After 4 weeks stuck: publish what you have as v0.5 and move on.)
