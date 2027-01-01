# Start here (handoff, Dec 26 2026)

Neon Roots is a mobile-first isometric cyberpunk MMO: RaidZone's looting and raids, Albion Online's economy, a Japanese neon city. Everything so far is a single-player browser test. Design decisions live in the Notion page "Neon Roots: project hub", which wins over this file on game rules.

## Set up
1. Clone this repo, run `bash setup.sh`. Work in `/home/claude/courier`.
2. Tests need `pip install playwright pillow --break-system-packages` and a Chromium for Playwright.
3. `bash ship.sh "message"` builds, checks, commits and pushes. Render then publishes in about a minute (static site `srv-dcnh9fek1f9s738v7jp0`). The shell cannot open onrender.com; check live pages with a browser tool.

## Pages
| Page | What it is | Made from |
| --- | --- | --- |
| three/play.html | **The new playable game** (Dec 30): separate zones, gates, mini map, approved fighting. Not the live game yet | three/play.js, loot.js (harvest, bag, refine, craft), work.js (jobs, bounties, supply truck), folk.js (quest givers, buyer, trader), net.js (friends by link; server/rooms.js), fight.js, main.js, zones.py (map data); build with three/build.sh |
| look.html | Uptown, the hub | maps/uptown.js |
| docks.html | Old Docks: fighting, looting | maps/docks.js |
| raid.html | Raid scene, plays by itself | maps/raid.js, scene_raid.js |
| base.html | Base building, walking and raiding test | maps/base.js, scene_base.js |
| upstairs.html | Second floor raid, three endings, plays by itself | scene_base.js + scene_up.js |

All share engine.src.html, combat.js and feel.js. build.py puts them together. index.html and hd.html are older versions with their own code.

## Rules from the owner
- Combat button positions and sizes are locked. Never move them.
- Zoom level 3 is the default, 4 is the toggle, nothing wider. The phone browser must never zoom the page; build.py stops if a page loses its guard.
- The courier and ramen shop look is locked. No flying cars. Clean stray pixels.
- Mechanics first, visuals second. Code first; spend PixelLab generations only once something feels good and he agrees.
- Floor plans and layouts are designed with him before building. Every building can be entered.
- Every change goes to GitHub and Render, and decisions go to Notion.
- He mostly talks by voice on a phone: short answers, plain words, one question at a time.

## Tests for the new game
`node tests/play/run.js` from the repo builds three/play.html from its source, plays it in a real browser, and says in plain words what passed and what broke. Add a word to run only some: `node tests/play/run.js saving`. Run it before every pull request that changes three/ or server/rooms.js.

## Tests for the older pages (run in /home/claude/courier; `[]` means no page errors)
tn.py base building and ladders, tu.py second floor raid, tr.py raid scene, tc.py combat, td.py docks, tb.py Uptown, tg.py gear, tx.py explosives, ts.py buttons, tz.py zoom. sim.py runs many docks fights per weapon (python3 sim.py pipe bow) to check balance.

## Inside scene_base.js
- Wrapped in a function; tests reach in with `inBase("code")`.
- Plot is 8 by 8 tiles of 28 units starting at u=v=300. World u goes down-right, v goes down-left.
- `B` is the base: `e[floor]` walls and doors on edges like `h,2,8`, `t[floor]` things on tiles like `3,2`. Saved in localStorage `nrbase1`.
- `place` puts pieces down, `target`/`look`/`work` run the aiming and Place button, `rebuild` redraws, `blocked` and `walker` handle walls and stairs, `guns` the turrets, `goBoom` explosives, `useLadder`/`ladders` the ladders.
- All costs, damage, charges per wall and ladder times are test numbers.

## Where to continue
**Old Docks, first version (Jan 1, in a pull request, not approved yet):** three/zone_docks.py writes the zone (run it after zones.py and zone_precinct.py). It is the harbor from the branch one-old-docks turned over so the sea lies east. Not moved over yet: freighter crate drops, the green card lock, the night creatures, docks jobs and quest givers.

**Jan 1, 2027: the work is now the playable page, three/play.html.** Read "Where we are now" at the top of the Notion project hub first; it wins over the older list below. Home Block is nearly done: Precinct 9 is approved (three/precinct.js, zone_precinct.py, zone_precells.py, zone_evidence.py; run them after zones.py, then dog.py last of all). The machine guard dog fights and can be harvested (three/dog.py), with real art in 8 directions (1 generation). Its moves are made by code until he says yes to about 60 more. Next: those moves, then a tuning pass and the full tests.

Told to continue? Start right away: say briefly where things left off, then begin the first job below that needs no decision or feedback from him (docks fighting got a first tuning pass; next needs his feedback or a floor plan). The "Continue from here" section at the top of the Notion hub has the current steps.

1. Once that is live, ask how the new build controls and ladders feel on his phone, and fix what does not.
2. Ladder rules still open: cost, whether stronger upstairs walls stop them, owners knocking them down (needs a second player or a stand-in defender).
3. Then the working list in Notion: tune the docks fighting, cargo pods, the green card room at the docks (floor plan with him first), gear leveling, mods, ammo and suppressive fire, gold effects.
4. Multiplayer needs a real game server and is not started.
