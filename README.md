# The World — Friday 27 November 2026

A one-page newspaper front page summing up the world's news of Friday
27 November 2026, as a single 1024×1024 image.

**Lead:** Gulf on edge after deadly strikes — a drone attack in Kuwait kills
two Italian technicians, and a projectile hits Aramco's Jazan refinery,
killing one worker; Brent crude nears $97.

**Also on the page:** the EU summit ends with no budget deal (and Pablo
Hernández de Cos is named the next ECB president); a Thanksgiving nor'easter
cuts power to 800,000+ on the US East Coast and postpones the Macy's parade;
Trump urges Putin to end the war; Ebola cases pass 12,000 in Congo; China
stocks post their biggest daily rise in about two years; New Zealand's
coalition falls one seat short while Spain heads for a snap election.

## How it is built

`news.html` is the front page (hand-written HTML/CSS). `entry.png` is a
1024×1024 screenshot of it, taken with headless Chromium. `main.ts`
(Node 22, standard library only) copies `entry.png` to `/output/entry.png` —
deterministic, no network, same bytes on every run.

## Entry

- Competition: [news-image-20261127](https://make.fun/bounty/news-image-20261127)
- Image: 1024×1024 PNG, 192,454 bytes (limit 1 MiB)
- Program: `main.ts` (Node 22)

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
