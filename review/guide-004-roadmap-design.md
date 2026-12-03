# Guide 004 — Crash Bandicoot 2: Cortex Strikes Back
Roadmap design v0.0.1 · 2026-12-03 · PS1 original · RA game 10432
Status: proposed structure, not a released guide. Guide 003 remains RC pending browser UAT. Security update remains in place.

## Scope
Official RA page displays 80 achievements, 852 points, three missables. Exophase lists 80 / 852 and individual requirements (secondary source). The set comprises 27 all-boxes/no-death and 27 time challenges, five colored gems, six Warp Room clear-gem collections, five boss completions, three boss restrictions, three additional missables, two darkness challenges, one extra-lives objective and one secret ending. No remake relics. Full 80-entry transcription and comparison not yet completed.
Game: 25 crystals, 42 gems (37 clear + 5 colored), 25 regular stages plus two secret stages, five secret warps. Use one main save with ordinary replays; no emulator save-state loading. No author mastery status or playtime claimed.

## Gate 0 — Missables
- Intro: break all 10 crates and finish. Good Habits Start Early (1).
- Before obtaining any crystal, enter and leave a stage without a crystal three times, confirm the Cortex conversations and An N.Furiating Nemesis (1).
- Snow Go normal entrance: get red gem with the developer-supported slide/spin/jump technique; confirm Roo Will Be Raging, Realizing You Robbed His Ruby (10) and Aka to Kuro (10). Do not collect red gem via the hidden entrance before the missable unlocks. If missed, recover on a new save. Link the RA discussion rather than claim an exact untested input sequence.

## Gate 1 — Progress by Warp Room, take prerequisites early
Always take crystal and attempt box/no-death where reasonable, but prioritize opening dependencies and avoid forcing time trials on collectible runs. All-boxes achievement requires a deathless run even if a clear gem can be collected after dying. Separate box, gem, crystal, secret warp, time and other challenge checks. Warp Room order is proposed, not proven minimum runs.

WR1 Jungle: 6 clear gems
1 Turtle Woods: blue gem (no boxes; avoid checkpoint crates), then separate all-boxes run.
2 Snow Go: normal-entry red gem missable first, then clear gem.
3 Hang Eight: blue gem route for boxes; separate timed gem if needed (in-game timer distinct from RA time challenge).
4 The Pits: clear gem, explore both branches for boxes.
5 Crash Dash: clear gem.
Ripper Roo: normal boss and no-jump challenge.
WR2 Ice: 6 clear gems
Warp Room: bounce on Polar for 10 lives (Most Miserable Life).
6 Snow Biz: red gem route for all boxes.
7 Air Crash: crystal and death-route gem; separate secret exit to Snow Go (river crates to empty platform); defer all-boxes until Bear Down alternate entrance.
8 Bear It: clear gem.
9 Crash Crush: clear gem.
10 The Eel Deal: green gem through false wall beyond Nitro room; clear gem.
Komodo Brothers: no jumping or spinning; use slide (current achievement page supersedes older revision proposal allowing spins).
WR3 Sewer: 7 clear gems
11 Plant Food: yellow gem through timed route; then all boxes.
12 Sewer or Later: yellow path gem and box gem.
13 Bear Down: crystal and box gem, then secret exit via ice platforms after dismount to Air Crash alternate entrance. Revisit Air Crash via Secret Warp Room for complete box/no-death.
14 Road to Ruin: crystal + death-route gem; defer full boxes until Diggin' It alternate entrance.
15 Un-Bearable: box run includes pit route; separate secret exit by returning to Polar after final dismount, unlock Totally Bear.
Tiny Tiger: defeat.
WR4 Alpine: 8 clear gems
16 Hangin' Out: normal completion and box gem; separate secret exit through hole behind checkpoint area, then hanging passage to Totally Fly.
17 Diggin' It: death route and boxes; separate secret exit by belly flop on isolated plant platform. Revisit Road to Ruin through alternate entrance.
18 Cold Hard Crash: two gems; plan death-route boxes and backtrack before taking exit. Separate death-route gem if needed. Avoid death-warp for deathless box challenge.
19 Ruination: green route + box gem.
20 Bee-Having: purple gem via fake Nitro staircase; box gem.
N. Gin: defeat using at most 75 Wumpa for challenge.
WR5 Space: 8 clear gems
21 Piston It Away: clear main route boxes, return to death platform, finish through death route. No-death challenge.
22 Rock It: box gem.
23 Night Fight: two gems; handle death-route crates/backtracking; separate no-firefly and timed runs.
24 Pack Attack: box gem.
25 Spaced Out: box gem and multicolor route with all five colored gems.
Cortex: defeat; final ending audit after all gems.
WR6 Secret: two clear gems
Totally Bear (Un-Bearable exit): box and time challenges.
Totally Fly (Hangin' Out exit): box, time and no-firefly challenges.
Visit all five secret portals as appropriate; no separate RA achievement assumed for each warp.
Final: 25 crystals, 37 clear gems + five colored gems, all six clear-gem group achievements, secret ending (The Craziest Diamond). Confirm exact ending trigger in next review.

## Dependency map
Blue (Turtle Woods) -> Hang Eight
Red (Snow Go normal entrance first) -> Snow Biz
Green (The Eel Deal) -> Ruination
Yellow (Plant Food) -> Sewer or Later
Purple (Bee-Having) + all four others -> Spaced Out
Air Crash -> Snow Go alternate (after red missable)
Bear Down -> Air Crash alternate (required for full boxes)
Un-Bearable -> Totally Bear
Hangin' Out -> Totally Fly
Diggin' It -> Road to Ruin alternate (required for full boxes using normal intended route)

## Gate 2 — Cleanup
27 time challenges by level, 27 all-boxes/no-death challenges (only missing ones), boss restrictions, darkness runs, extra lives, six clear-gem room audits and ending. Separate the in-game timed gems in Hang Eight and Plant Food from RA elapsed-time achievements. No extra full playthrough required in proposed route unless missable recovery.
Death routes require reaching the skull platform without deaths; exact route, backtrack points and box counts to be researched per course. Keep a separate checklist for each game collectible/route and synchronized achievement IDs; stable local storage (proposed rmj:10432:base:v1 and rmj:10432:route:v1). New scripts must be local, CSP-compatible.

## Sources and limitations
- Official set: https://retroachievements.org/game/10432 (80/852/3, initial portion directly visible).
- Revision author: https://retroachievements.org/forums/topic/5742?comment=124035
- Red gem: https://retroachievements.org/achievement/539265
- Komodo restriction: https://retroachievements.org/achievement/539268
- Secondary full catalog: https://www.exophase.com/game/crash-bandicoot-2-cortex-strikes-back-retro/achievements/
- PS1 walkthrough: https://gamefaqs.gamespot.com/ps/196987-crash-bandicoot-2-cortex-strikes-back/faqs/23750
- Original PS1 overview: https://jokingjoystick.com/guide/games/crash-bandicoot-2-cortex-strikes-back/
- Colored paths: https://crashbandicoot.fandom.com/wiki/Gem_path
- Death routes: https://crashbandicoot.fandom.com/wiki/Death_Route
- Route summary: https://callmefletch.co.uk/walkthrough/crash-bandicoot-2-cortex-strikes-back (contains questionable death-route labels for Sewer or Later and Ruination; use original PS1 cross-check, not those labels).
- RA community guide indexed but direct full page access failed: https://github.com/RetroAchievements/guides/wiki/Crash-Bandicoot-2:-Cortex-Strikes-Back (older missable counts may be stale; current official set and revision author take precedence).

Next: author approval of roadmap architecture, detailed level-by-level implementation, full catalog review, author interview, editorial review, UAT, release approval. No guide HTML or homepage changes in this design phase. No domain/hosting change.


Structure approved by author 2026-12-03. Draft implementation v0.1.0 created; see guide-004-draft.md.
