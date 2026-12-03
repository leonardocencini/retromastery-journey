# Guide 005 — Cooking Mama (Nintendo DS)
Roadmap design v0.0.1 · 2026-12-03 · RA game 9759 · Hybrid: recipe route + skill academy.
Status: proposed structure. Author reports one achievement remaining (15/16), exact remaining achievement not yet confirmed. Do not mark mastery complete or infer personal points. Guide 003 and 004 RCs still awaiting UAT; include direct guide URL in every future UAT request.

## Source-confirmed scope
Official RA set and Exophase both list 16 achievements / 295 points. No missable identified in listed requirements; confirm replayability with author before final release. Original Nintendo DS game (2006), 15 initial recipes + 61 unlockable = 76. Use Skill has 28 challenges. Community RA search snapshot shows median mastery 12h 22m, 68 masters; older opened snapshot 11h 40m, 61 masters. Do not present as author playtime or live verified stats.

## Architecture
1. Setup: supported hash, RA Hardcore, reliable touchscreen mapping and microphone input. Author previously discussed melonDS on Android; confirm actual setup in interview. No slowdown, macros, save states or other automation instructions. Breaks between attempts.
2. Recipe Discovery + Gold Roadmap: 15 root recipe families; finish ordinary recipe for unlock chains, choose mid-recipe variants on targeted replays. Aim for perfect on first completion when practical; don't repeatedly grind difficult golds before unlocking remaining content. Distinguish unlocked, cooked at least once, perfect result. Each recipe one stable ID, linked to prerequisites and relevant skills. Six achievement group pairs plus global unlock/cook/perfect checks. Need complete 76-node tree reconciliation against the original DS walkthrough; distinguish change-during-recipe edges from completion-unlock edges. Example: Pork Curry and Rice branches to Beef Curry and Vegetable Curry; Beef Curry can branch to Beef Stew. Boiled Rice variants include Chestnut Rice and Bamboo Shoot Rice. No claim that these examples exhaust each family.
3. Skill Academy: independent 28-skill checklist for highest score, targeted practice, difficulty rating, gesture, stage-specific problems and external video timestamps. Source of skill names/order is full DS longplay chapters, not necessarily menu order. All gold/maximum goals to be confirmed in game; no invented stage counts or thresholds. Prioritize Cut, Chop, Peel Hot, Tear, Remove Foam, Pound the Rice; recipe stuffing/portioning is a separate technique (not automatically an independent Use Skill item).
4. Let's Combine: optional unless further evidence shows a base-set dependency; no dedicated RA requirement identified. Do not equate combining with unlocking the 76 recipes; don't use the uncorroborated modern combination list. 
5. Final audit: 76 recipes unlocked, cooked, perfect; 28 skills at maximum; 16 actual RA unlocks. Manual achievement checks separate from route checks. No direct account synchronization.

## Achievement map (titles / points)
Six unlock groups (10 each): Vampire Killer; Snap, Crackle, Pop; Dunkey Would Be Proud; Chocobo Meat; Keep Calm and Curry On; My Spud-nik Sweetheart.
Six matching perfect groups (10 each): Well Done!; Uncle Ben's; Papyrus's Specialty; It's Finger Licking Good!; E-Pig Meal Time; It Took 3 Days to Make This Salad.
Group families in the corresponding order: Beef Steak + Salisbury Steak; Boiled Rice; Spaghetti Neapolitan + Fried Octopus Dumplings + Grilled Gyoza; Fried Chicken + Fried Fish + Sweet Fried Egg; Pork Curry and Rice + Pork Cutlet; Potato Salad + Miso Soup + Pan Fried Vegetables + Sandwich.
Global recipe checks: Recipe Collector (25, unlock all), A Full Kitchen (25, cook all), Better Than Mama (25, perfect all).
Practice Makes Perfect (100): highest possible score on every skill. 100/295 = 33.9% of set points. Remaining achievement likely this one but must confirm. No automatic unlocking inferred.

## Skill Academy catalog (28, chapter order not menu order)
Stew; Chop; Peel Shrimp; Tear; Cut; Add; Peel; Peel Hot; Cut Tendon; Fry; Grate; Fold Dumplings; Bake Quantity Told; Shape; Bread; Crack an Egg; Tenderize Meat; Place on Stick; Pound the Rice; Separate Yolk; Weigh; Meatballs; Peel an Egg; Charcoal Grill; Remove Foam; Make Rice Ball; Make Sushi Rice; Stuff Cabbage.
Priority reference timestamps in full longplay: Tear 4:27:04, Cut 4:27:51, Peel Hot 4:32:33, Remove Foam 5:00:42. Chapter metadata verified, gameplay footage not independently viewed. Community comments describe small efficient strokes inside knife handle and quick release/recontact between slices; hot potato alignment and immediate corner strokes; wide grouped foam sweeps. These are editorial/community suggestions, not author's successful technique. Ask author which skill remains, and whether earlier issues are resolved. Include simple original gesture diagrams (not fabricated game screenshots), then tested author guidance.

## Technical design
Proposed keys rmj:9759:base:v1 / rmj:9759:route:v1. 76 recipe IDs with separate unlock/cook/perfect checks (228), 28 maximum skill checks (256 route checks total proposed), 16 achievement IDs. No automatic assumption of RA unlock from route completion. Local JS compatible with existing CSP, backup JSON and standard site visual language, draft noindex and excluded from sitemap. No code or homepage changes yet.
Review workflow: design approval -> V0.1.0 -> author interview (setup, unlock route, recipe mechanics, 28 skill review, final rating) -> editorial RC -> UAT direct URL/checklist -> publication approval. Can develop while author finishes remaining achievement; do not certify final mastery before explicit confirmation.

## Sources
- https://retroachievements.org/game/9759 (full official list, 16/295)
- https://www.exophase.com/game/cooking-mama-retro/achievements/ (secondary corroboration)
- https://www.nintendo.com/en-gb/Games/Nintendo-DS/Cooking-Mama-270330.html (76/15/61)
- https://gamefaqs.gamespot.com/ds/931435-cooking-mama/faqs/44870 (recipe unlock / variant references)
- https://gamefaqs.gamespot.com/ds/931435-cooking-mama/faqs/44983 (walkthrough)
- https://gamefaqs.gamespot.com/ds/931435-cooking-mama/faqs/45397 (mechanics)
- https://strategywiki.org/wiki/Cooking_Mama/Clearing_All_Skills (28 skills)
- https://retroachievements.org/game/9759/comments (community troubleshooting)
- https://www.youtube.com/watch?v=x0I7GUhMf6E (28 skill chapter labels and timestamps; not gameplay-tested)
- https://www.youtube.com/watch?v=xuX7kf27Or8 (additional skill chapters)
- https://retroachievements.org/achievement/126114 (Practice Makes Perfect; individual page inaccessible, requirement visible on official set page)


Author confirmed 2026-12-03 that Practice Makes Perfect is the only missing achievement. V0.1.0 created with complete inventory but explicit unresolved recipe prerequisites; see guide-005-draft.md.
