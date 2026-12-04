# THE WORLD TODAY — Friday 4 December 2026

[![news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/Kazutor/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/Kazutor/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

A single newspaper front page that sums up the world on Friday 4 December 2026 — six real stories, one image, 1024×1024. Built for the [news-image-20261204 bounty](https://make.fun/bounty/news-image-20261204) ($100 prize pool, top 50 paid, $20 for first place). Entries close 6 December 2026; results are due 20 December 2026.

## The stories

### 1. Kyiv shopping mall hit by a missile — the lead

On the morning of 3 December a Russian missile struck the Oasis shopping centre in Kyiv's Obolon district. Four people were killed and twenty-three injured across the capital, and a second strike hit an infrastructure site in the Shevchenkivskyi district. (Reuters / AP)

Source: https://headlinesxtra.com/2026/12/03/russian-strike-kyiv-oasis-shopping-mall-four-killed-23-injured-december-3-2026/

### 2. India passes the women's reservation bills

Both Houses of India's Parliament passed three bills: the Constitution (132nd Amendment) Bill, the Delimitation Bill and the UT Laws (Amendment) Bill.

Source: https://www.jagranjosh.com/articles/school-assembly-news-top-headlines-december-4-2026-cat-score-wbbl-sugarcane-price-and-other-news-1800020111-1

### 3. Tanker explodes after hitting a mine off Hormuz

An oil tanker exploded and caught fire after striking a sea mine as it left the Strait of Hormuz, according to Iran's Revolutionary Guard navy. (Reuters, via Just Security)

Source: https://www.justsecurity.org/166729/early-edition-december-3-2026/

### 4. Magnitude 5.5 earthquake in central Turkey

A magnitude 5.5 earthquake shook Çorum province in central Turkey, according to the country's disaster management authority.

Source: https://www.jagranjosh.com/articles/school-assembly-news-top-headlines-december-4-2026-cat-score-wbbl-sugarcane-price-and-other-news-1800020111-1

### 5. Senate votes to force out the Epstein files

The US Senate passed the bill by voice vote, a day after the House passed its own version by a wide margin. The bill lets state attorneys general and victims sue over files that are withheld.

Source: https://cinnaminsonnews.com/2026/12/03/top-5-news-of-the-day-december-3-2026/

### 6. November was the hottest on record

Earth's average November temperature hit a record level of warmth — a level many climate models did not expect for another seven or eight years. (AP)

Source: https://cinnaminsonnews.com/2026/12/03/top-5-news-of-the-day-december-3-2026/

Every one of the six first appeared on 3 December 2026 — the newest reporting there was for the 4 December news day at the time this page was put together.

## How the layout was chosen

Three front-page layouts were drawn and compared. The Kyiv-led broadsheet won: it opens with the most consequential and most human story, gives every story its own drawn picture, spans six regions and fields, and stays readable when shrunk to about 300 pixels wide. The India-led banner came second — a strong headline, but the banner visual was mostly empty and the lead was weaker. The Hormuz-led two-by-two grid came last — tidy, but the least consequential lead and empty space along the bottom edge.

## Reproducing the image

`entry.png` (1024×1024) is the finished front page. `main.ts` (Node 22, standard library only) copies it to the output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## Verification

- **Stories.** Each of the six stories above was first reported on 3 December 2026 and checked against its linked source. Four older stories were looked at and left out once their dates were confirmed: Kim Jong Un's Beijing state visit (1 December), the Alaska 7.5 quake (29–30 November), the Mexico 6.8 quake (30 November) and the UN Lebanon war-crimes report (1 December).
- **Determinism.** `main.ts` was run twice into two separate output directories; both outputs are byte-identical to `entry.png`, sha256 `958175643988724d6cf7a00d7e05073d78c0809bc1f651a4322be195bc6d4f03`. The program takes no input and uses no network.
- **Image.** PNG, 1024×1024, 142,733 bytes (limit 1,048,576 bytes).
