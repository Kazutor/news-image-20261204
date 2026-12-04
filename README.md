# THE WORLD TODAY — Friday 4 December 2026

[![make.fun](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/Kazutor/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/Kazutor/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

One image summing up the world's news of Friday 4 December 2026, for the
[make.fun news-image contest](https://make.fun/bounty/news-image-20261204).
A 1024×1024 newspaper front page: one lead story given the largest
treatment, five more stories from five more corners of the world, all drawn
— no photographs, no borrowed artwork.

## The stories

All six were first reported on Thursday 3 December 2026, the freshest news
of the 4 December news day available when this page was built.

1. **Kyiv shopping mall hit (lead).** A Russian missile struck the Oasis
   shopping centre in Kyiv's Obolon district in the morning; 4 people were
   killed and 23 injured across the capital, and a second strike hit an
   infrastructure site in Shevchenkivskyi. Reuters / AP.
   <https://headlinesxtra.com/2026/12/03/russian-strike-kyiv-oasis-shopping-mall-four-killed-23-injured-december-3-2026/>
2. **India passes women's reservation bills.** Both Houses of Parliament
   passed the Constitution (132nd Amendment) Bill, the Delimitation Bill
   and the UT Laws (Amendment) Bill.
   <https://www.jagranjosh.com/articles/school-assembly-news-top-headlines-december-4-2026-cat-score-wbbl-sugarcane-price-and-other-news-1800020111-1>
3. **Tanker hits a mine in the Strait of Hormuz.** An oil tanker exploded
   and caught fire after striking a sea mine while leaving the strait,
   according to Iran's Revolutionary Guard navy. Reuters, via Just Security.
   <https://www.justsecurity.org/166729/early-edition-december-3-2026/>
4. **Magnitude 5.5 quake shakes central Turkey.** The tremor struck Çorum
   province, according to Turkey's disaster management authority.
   <https://www.jagranjosh.com/articles/school-assembly-news-top-headlines-december-4-2026-cat-score-wbbl-sugarcane-price-and-other-news-1800020111-1>
5. **Senate votes to force out the Epstein files.** The Senate passed the
   bill by voice vote, a day after the House passed its version by a wide
   margin; it lets state attorneys general and victims sue over withheld
   files.
   <https://cinnaminsonnews.com/2026/12/03/top-5-news-of-the-day-december-3-2026/>
6. **November: the hottest on record.** Earth's average November
   temperature reached a record level of warmth that many climate models
   did not expect for another seven or eight years. AP.
   <https://cinnaminsonnews.com/2026/12/03/top-5-news-of-the-day-december-3-2026/>

## How it was chosen

Three front-page layouts were drawn and compared. The Kyiv-led broadsheet
won: it leads with the day's most consequential and most human story, gives
every story its own drawn picture, covers six regions and fields, stays
legible at about 300 pixels across, and every deck ends on a full sentence.
The India-led banner lost to a mostly empty banner visual and a weaker lead;
the Hormuz-led two-by-two grid lost on the least consequential lead and dead
space at the foot.

## The entry

`main.ts` (Node 22, standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png`, creating the output directory if needed.
The image is deterministic: repeated runs produce byte-identical output
(PNG 1024×1024, 142,733 bytes).

## Verification

- **Stories.** All six stories above were first reported on 3 December 2026
  and checked against the linked sources. Four older stories were checked
  and left out after verifying their dates: Kim Jong Un's Beijing state
  visit (1 December), the Alaska 7.5 quake (29–30 November), the Mexico 6.8
  quake (30 November) and the UN Lebanon war-crimes report (1 December).
- **Determinism.** `main.ts` was run twice into separate output
  directories; both outputs are byte-identical to `entry.png`, sha256
  `958175643988724d6cf7a00d7e05073d78c0809bc1f651a4322be195bc6d4f03`.
  The program takes no input and uses no network.
- **Image.** PNG, 1024×1024, 142,733 bytes (limit 1,048,576 bytes).
