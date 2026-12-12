# TIDELEDGER — Deck of the Drowned Archive

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/whatsOn-code/tideledger/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/whatsOn-code/tideledger/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

Entered in the [make.fun best roguelike deckbuilder game bounty](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600).

A complete, original roguelike deckbuilder that plays offline in a desktop
browser from a single static file (`game/index.html`, no dependencies, no
network requests).

You are the Ledger-Keeper of a sunken archive. Climb 8 depths of branching
rooms — fights, elites, rests, a bazaar, strange events — drafting cards
after every victory, collecting relics, and finally facing the Leviathan
Librarian.

**The twist — the tide turns every turn.** On **High Tide** your attacks deal
+2 per hit; on **Low Tide** your Block cards gain +3. The gauge, enemy
intents, and your hand all have to be read together: burst now, or brace for
the turn the water gives back?

Features: 22-card pool with rarities and upgrades, 7 enemy types with
telegraphed intents and statuses (Vulnerable / Weak / Blight / Strength),
6 relics, shop with card removal, rest-site upgrades, choice events,
seeded runs (`?seed=N`), keyboard play (1–9 to play a card, E to end turn),
win/lose screens with run stats, and instant restart.

## Play

Open `game/index.html` in Chrome. Click a card (or press its number),
click an enemy to target it, end your turn, draft, dive deeper.

## Hand-in

`node main.ts` (Node 22.18+) copies `game/` + `screenshots/` to the output
directory and writes `dossier.json` via `vendor/makefun-game.ts`.
Locally: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

MIT licensed. All art is original inline SVG; all names, cards and foes are
invented for this game.
