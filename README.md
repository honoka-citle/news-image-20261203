# The World in One Day — Thursday 3 December 2026

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/honoka-citle/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/honoka-citle/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

An entry for the make.fun bounty [Sum up 3 December's world news in one image](https://make.fun/bounty/news-image-20261203): one picture that tells the whole day at a glance.

## What is on the front page (final version)

A dense, newspaper-style front page: **44 stories** in regional sections, every item carrying a source and a status, a UTC timeline of the day, a dotted world map in the masthead, and an explicit date check ("2026-12-03 = THURSDAY, VERIFIED"). The AI'S TAKE is kept to one line: *"A day of wars, votes and water — Ukraine bleeds, India redraws its parliament, California drowns."*

Evening revision (21:05 JST): the lead death toll updated to 24 (interior minister's count), India's bill now shown as passed 177–65 in the Rajya Sabha, Ukraine's overnight mass drone reply added, California's toll updated to at least 2 dead, and market closes finalized (Dow +322, 10-year yield 5.08%).

- **Europe — war & politics (9).** Russia kills 17 across Ukraine; German Embassy damaged in Kyiv; Zelenskyy appeals for air defences; Poland urges NATO missile action; Rubio warns the war could spread; Putin signs a record defence budget; Ukraine hits two S-400 systems; the EU boards a 'shadow fleet' tanker; a Swiss court convicts a former Belarus officer.
- **Asia-Pacific (8).** Xi and Kim deepen cooperation; India votes on the women's quota; India's fourth big reactor goes critical; South Korea's record budget; Vietnam commutes death sentences; Pacific drought deepens; China tested a space weapon, the Pentagon says; Chinese cuisine wins UNESCO status.
- **Middle East (6).** Eisenkot's path narrows; the UAE quits the Sudan peace group; Houthi drones near Riyadh downed; Trump authorizes Syria aid; France holds an ex-Assad adviser; rain floods 20,000 Gaza shelters.
- **Americas (8).** The El Niño storm floods California; the Senate passes the Epstein Files Bill II; the Supreme Court splits on rifle bans; Nvidia chips reached China, its CEO admits; Paraguay's ex-first lady is charged; Canada probes an AI cyberattack; Warren Buffett dies at 96; Haiti opens a new hospital.
- **Economy & markets (5).** Asia stocks edge higher; the Dow rises for a seventh day; Brent nears $96 on Hormuz clashes; gold nears $3,640 an ounce; Tata puts Rs 11,500 crore into Air India.
- **Science & climate (2).** Severe El Niños are now six times more often; 'slopaganda' is Oxford's Word of the Year.
- **Sport (2).** Marsh's 105 sinks England (Australia win by 33 runs, England take the series 3–2); the India–New Zealand Test ends in a draw.
- **Africa (4).** A boat capsizes off Mauritania; Nigeria village raids kill 40+; a Cape Town body-fraud probe; Uganda star Jose Chameleone dies at 47.

## How the entry works

`main.ts` (Node 22, standard library only) reads the pre-drawn `entry.png` shipped in this repository, verifies it is a whole PNG inside the gate's limits (at most 1 MiB, at most 1024×1024), and writes the identical bytes to `/output/entry.png`. Running it twice produces the same file both times.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Licence

MIT — see [LICENSE](LICENSE).
