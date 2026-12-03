# The World in One Day — Thursday 3 December 2026

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/honoka-citle/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/honoka-citle/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

An entry for the make.fun bounty [Sum up 3 December's world news in one image](https://make.fun/bounty/news-image-20261203): one picture that tells the whole day at a glance.

## What is on the front page

The paper is drawn as a single 1024×1024 front page, with the date in a red band across the top and an AI'S TAKE strip underneath it:

- **Lead — Ukraine.** Russian missiles and drones kill at least 17 people across Ukraine — eight in Kyiv, six at a Kharkiv bus station — and damage the German Embassy. Zelenskyy appeals for air defences, with 60 Patriot interceptors still awaiting US approval, as Poland urges NATO to down Russian missiles.
- **India votes.** The Rajya Sabha votes today on bills reserving 33% of seats for women and expanding parliament by 50%. The Lok Sabha passed them 363–166, and Prime Minister Modi urges a unanimous vote.
- **California storm.** An El Niño storm dumps more than 10 inches of rain on Ventura County; a 72-year-old man is presumed dead after a debris flow, and Governor Newsom declares an emergency in Los Angeles and Ventura counties.
- **China–North Korea.** On Kim Jong Un's first state visit to China, Xi Jinping pledges steadfast support and the two leaders agree to deepen cooperation.
- **Israel.** Gadi Eisenkot's path to power narrows after Naftali Bennett rules out a minority government backed by the Joint List; Eisenkot still vows to form a government.
- **Epstein files.** The US Senate unanimously passes the Epstein Files Transparency Act II, letting victims and states sue over withheld records; the bill goes to President Trump.
- **Also today.** Trump authorizes US military aid to Syria; the UAE quits the US-led Sudan peace group; the Pentagon says China tested a space weapon; Haiti opens a new public hospital in a win over gangs.
- **Sport.** Cricket: Mitchell Marsh hits 105 as Australia beat England by 33 runs in the final T20; England take the series 3–2.

The AI'S TAKE on the day: *"Ukraine bleeds, India redraws its parliament, California floods."*

## How the entry works

`main.ts` (Node 22, standard library only) reads the pre-drawn `entry.png` shipped in this repository, verifies it is a whole PNG inside the gate's limits (at most 1 MiB, at most 1024×1024), and writes the identical bytes to `/output/entry.png`. Running it twice produces the same file both times.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Licence

MIT — see [LICENSE](LICENSE).
