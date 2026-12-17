## v191
- fix(landscape): memory pads no longer overlap, puzzle/pairs/lost-pet grids use the full short-screen height, puzzle target picture and label sit beside the board
- fix(game-lift): the strip under non-shop games is a soft colour wash instead of a smeared copy of the bottom pixels
- feat(popups): challenges list shows 3 upcoming level rewards, 4 active challenges and 1 locked one; phone home shows at most 4 daily items

## v190
- fix(game-lift): forward real pointer events when no scaling is applied; landscape and short screens no longer swallow taps
- feat(game-lift): the strip under lifted games now shows the shop's own floor, counter lip and sparkles instead of an empty band
- fix(landscape): short screens (height under 560) skip the shop header panorama and the lift, so games get the full area
- feat(maze): random maze size per run (7x11, 9x13, 11x15 with matching time), wider light radius, landscape layout with the control pad on the right
- test: add tests/flow-lift-touch.js (real taps under the lift at four viewports)

## v189
- fix(game-lift): re-apply the lift scale on every game start so later games are no longer drawn unlifted with low controls
- feat(difficulty): ramp speed/difficulty inside latte, ringtoss, claw, bowling, wishing pool and lost-pet (fewer tries per round)

## v188
- Maze games now have a large, thumb-friendly four-way control pad on touch devices; the pad stays above the toast area and disappears when the game closes.
- Solo mini-games receive a fresh run seed and expose a variant marker for replayable random layouts, while duo invitations keep their shared seed.
- Every farm level now has a distinct named perk, shown in the level reward preview; perks provide small, approachable experience bonuses and milestone rewards remain generous.
- Result windows are capped and internally scrollable on short screens so buttons remain reachable without stretching the dialog to the screen edges.
- Added release validation for the updated economy and all registered mini-game startup paths.

# Changelog

(In-game text is Chinese; this changelog is in English.)

## v187
- Every mini-game now renders slightly smaller above a soft strip at the bottom edge, so controls that sat on the very bottom (boba, cake decor, gift wrap, nails, ordering, latte, claw, draw, ludo and the rest) move up into the easy-to-reach thumb zone. Touch positions are remapped, so hit areas stay exactly on what you see.
- Popups are sized per device: on tablets and desktops windows no longer stretch almost full-screen (capped at 720 px, 860 px on tall tablets, 520 px wide on large monitors); on phones held sideways windows use the extra width; on small screens titles and text are compact. Buttons in popups are at least 32 px tall.
- Economy is now consistent: every crop earns at least as much per hour as all earlier crops (no more "level up, earn less"), level-up coin rewards never drop from one level to the next, and a shop product can no longer be locked for orders after its job has unlocked.
- New test `tests/flow-economy.js` (in CI) checks crops, shop jobs, XP curve, level rewards and challenges for consistency; `tests/audit-devices.js` is a device-matrix screenshot audit helper.

## v186
- Duo games show their real timer: swing (40 s), pet fetch (30 s), star race and dragon boat (30 s) used to count down from 60/45 s and end early, so the clock now matches the end.
- Scene games (films, ferris wheel, dinner and so on) no longer show the closing "— 完 —" curtain while they count down; they show "💗 即将开始" instead.
- Every duo game has a how-to card: the 7 that had none (dining, swing, shared board, mind-reading quiz, star race, dragon boat, archery duel) got one, shown during the countdown like solo games.
- 24 duo games got story lines, so the ribbon narration and the closing line in the result work for two players too.
- Result card: tells you how many points are left for the next star, shows "第 N 次挑战"; the how-to card shows your best score and play count (and the three-star goal on a first play).
- New: daily featured mini-game. One solo game per day gives double closeness; the today board lists it with a "go there" button and the game cards say so.
- New: a soft ripple marks every tap in every mini-game; solo games pause themselves when the app goes to the background, and endless games pause after 12 s without a tap.
- Fix: on narrow screens the mind-reading quiz title overlapped the top bar and the dining order label overlapped the coin total.
- Added `tests/flow-daily-game.js`.

## v185
- Scoring and difficulty pass, checked with bots (idle play, random taps and drags, perfect-play oracles for piano and gem cutting): star thresholds retuned in the new `src/38z-score-tuning.js` so random play no longer earns 3 stars (claw, ice, ring toss, kite, golf, bubble match, dog run, fishing, archery, bowling, scratch cards, pet play) and 3 stars stay reachable where the score is capped (pet spa max 64, gift wrapping, cake decorating, latte art).
- Fishing: idling no longer catches fish (the fish wanders higher and the line slips faster).
- Claw machine: the grab radius now scales with the prize spacing, so narrow phones are no longer easier than wide screens.
- Work-game pay rebalanced so random play is not a money printer: ice-cream stack pays 3 coins per layer after the second, latte art pays 0.6 coin per point, bread catching 1.5 per point.
- Added `tests/profile-scores.js`.

## v184
- Fix: tapping the piano before the song notes were ready threw an error; the sky no longer throws on a frame with a non-finite camera value.
- Added stress tests for orders and the warehouse, farming, shop jobs and rapid game start/close chains (`tests/stress-*.js`).

## v183
- Challenges window: finished challenges and passed level rewards are removed; it shows the next 5 level rewards, the 5 closest or claimable challenges (the rest folded away) and the next 2 locked ones.
- Windows are more even in length: shops list only the next 2 locked jobs, the collection book uses tabs, the ledger folds its savings goal.

## v182
- Docs refreshed to match the game: README feature counts (44 crops, 60 shops, 102 game modes), a game catalog rebuilt per shop, farming levels and growth tea, entry fees and work-game coin rules, parallel jobs, the one-window-at-a-time rule, and new screenshots.
- Added the stress tests (random taps and exclusive-popup checks) to `tests/` and the touch flow test to CI.

## v181
- Fix: tapping a field plot while standing right next to it (after closing its menu) did nothing because the tap hit the player; plot taps now take priority and open the menu at once when already in range.

## v180
- Only one window at a time: opening any modal closes the crop/plot popup, emoji bar and decorate mode; crop/plot popups no longer open over a modal or a running game.
- Late modals, partner requests and embrace invites that arrive during a mini-game are deferred and replayed afterwards (stale ones dropped); starting a game hides or declines a pending request banner.
- The decorate toggle is ignored while a modal is open.

## v179
- Copying the room code or the problem report now falls back to a hidden text field when the browser refuses clipboard access, and only says "copied" when it really worked (before, a refused write showed "copied" anyway and logged an unhandled error).
- Damaged farm plots or crops this version does not know (for example planted by a partner on a newer version) are ignored when syncing, so they can no longer break the world rendering every frame.
- Piano no longer throws if it is stepped, drawn or finished before a song was chosen.
- Minor cleanup: a leaked global in the today badge and a duplicate shop catalog key.

## v178
- Gift puzzle gets a framed warehouse mat with a goal line and delivery counter and is centered; lost pet becomes a 3x4 bush grid filling the area; whack-a-mole holes and ring toss shelves are spread over the full field; the latte placemat grows; the bubble tea cup is larger and no longer sits under the teapot.

## v177
- Cake decorating, gift wrapping, lost pet and pet spa games now fill the play area: the order card moves up, the cake and gift are drawn larger, the bush grid grows and is vertically centered, and the pet spa scene is zoomed with touch input mapped back.

## v176
- In-shop games use the whole area between the header and the bottom frame: whack-a-mole holes are spread over the full field, flower pairs cards grow and are centered, the gift-pushing board can grow to 72px cells, and the restaurant order menu and candlelight dinner now sit below the header instead of under it.

## v175
- In-shop games get one coherent frame: a title row, a framed shop-window picture, the score row and a counter lip, all tinted in the shop's own colours, with the play area starting below that.
- Fixed the shop-window scene leaking its clip into the header, which hid the title ribbon, score pills and frame in the KTV, whack-a-mole and coin-wish games; the room skin now rebalances canvas state after every game draw.
- Gift-pushing puzzle board is centered in the play area on every screen size.

## v174
- In-shop games now show a compact shop panorama strip at the top, with the score row directly below it, and the game itself is shifted down and clipped to the area underneath, so nothing can draw over the panorama and scores stay easy to read.
- Touch input, popups and particles are mapped to the shifted play area; board-style games (mahjong, order, dinner) keep their full-screen layout.

## v173
- In-shop game backgrounds get a soft frosted band behind the title and score row, and the shop panorama sits just below it, so scores stay easy to read.

## v172
- Gift pushing board is centered vertically below the shop panorama.

## v171
- Tea shop lists stock the same way as the pet supply shop ("cost - stock"); pet food items now show which of your pets each food is for.

## v170
- Shop mini-games are now played inside the shop: the top of every game shows the same panorama as the shop window and the rest is that shop's own floor / counter (about 40 games across cafe, bakery, flower shop, ice cream, boba, dessert, gift, balloon, pet salon, nail salon, jewelry, toy, bookshop, night market, KTV, bowling, board games, mahjong, courts, claw machine, wishing well, piano, restaurant).
- Latte art game redrawn as a real cafe counter (linen mat, saucer and cup, steam, milk pitcher that pours, order ticket).

## v169
- Growth tea is now a bag item: buy any number at the tea shop (12 coins), the bag shows the count, and tapping a growing plot offers "use tea" which skips 25% of that crop's growth time. The old timed x2 boost and 30 minute cap are gone.

## v168
- Ice cream stacking: removed the cherry, faster falling, camera keeps more space between the stack and the next scoop, landing in the exact center scores +3 instead of +1; how-to added.

## v167
- Growth tea shop: the shop window shows the current boost status (time left or inactive); the item text now explains x2 growth, 5 min per cup, 30 min cap, shared by both players and level-based price.

## v166
- Daily window: the dock orders section moved to the bottom, so the title comes first and the close button stays at the top right.

## v165
- Game pause button is drawn as two bars and the help button as a bold "?", both centered in their circles with matching style.

## v164
- Mini-game UI: pause/close buttons no longer overlap; every solo game now shows its how-to screen before starting (duo games show it during the countdown).
- Ice cream stacking scrolls the camera; boba toppings drop instantly; pet spa trimming is now a scissors-drag task; cake toppings sit on a ring with a next-slot hint; balloon game redrawn.
- Gift pushing: no undo/arrow pad, keyboard support, auto-restart on dead ends.
- Fish feeding redesigned (each fish wants a specific food, limited stock, puffer fish refuses); dolphin hoops redesigned (hold to aim a dotted arc, release to jump, hoops bob); maze now has fog of war and manual steering.
- Piano: audition button and five more songs. Cinema: choose a genre, a random film of that genre plays.
- Pets get a refreshed look and new accessories; hooded costumes no longer cover the face; boutique list keeps its scroll position.
- 14 shop previews redrawn as unique animated scenes (balloon stall, night market, hot spring, carousel, observatory, flower field, hot-air balloon, music pavilion, star park, werewolf house, cotton candy house, KTV, basketball court, wishing well).
- Treat / wish results appear in a fixed-size card at the top of the shop window; tapping the shop door while standing at it reopens the shop; settings problem-report button shows a red badge.

## v163
- Night stars use random positions, sizes, colours and twinkle speeds instead of a regular pattern; a few bright ones have a soft halo.

## v162
- Street lamps glow a little brighter at night.

## v161
- Album loads the newest 60 photos first, with a "load earlier photos" button; searching loads everything, so opening the album stays fast with many photos.

## v160
- Removed the daily closeness caps (letters, care, hugs, fishing, quiz); a wish still only counts once.
- Album shows every photo (up to 1000) with search by caption or date; photo navigation follows the search. Search also added to the ledger (all months), letters (locked letter bodies stay hidden) and the journal.
- Leaving a home reloads the game, so a new home starts from zero (achievements, streaks, quests, level).
- Weather: rain is rarer (about 9% of slots); on rainy days pets go back to the cottage, cannot be called out or tapped, and return to their previous mode when the rain stops.
- Night sky: aurora redrawn as soft swaying curtains with rays; milky way redrawn as a glowing dust band with stars (no more hard-edged beam).

## v159
- Phone apps audit: streak counter no longer shows a broken streak; partner streak handled the same way.
- Ledger: personal entries are hidden from the partner (totals, list, CSV export); only your own entries can be deleted; settlement hidden when solo; entries sorted by date; note when more than 30 are listed.
- Weekly recap: "spent together" counts only shared entries inside the week.
- "Our year": day count uses local midnight, so it matches the anniversary page.
- Daily question reveal bonus is stored per account (no longer in localStorage); locked letters now notify the receiver when they become openable.

## v158
- Closeness (sweet points) from repeatable actions now has daily caps (`sweetCap`): care messages, letters, daily question, hugs/kisses, fishing and wish completions.
- Completing a wish gives closeness only once per wish, so toggling it on and off no longer farms points.
- Play guide rewritten to match the real rules (no coins from mini-games, farm and level section).

## v157
- Shop jobs unlock by level (each job uses its product level); 16 new advanced jobs from Lv.5 to Lv.50 (hand-brew coffee, sushi, wedding cake ... star-rated set menu) that also appear in dock orders.
- Your partner can now collect all of your finished jobs, not just the first one; partner jobs show as cards, chips and map markers.

## v156
- Logic audit: crops from Lv.8-29 now pay at least as well per hour as earlier crops; growth tea price and shop job pay scale with level (+12% / +3% per level); daily quest targets and rewards scale with the level at the start of the day.

## v155
- Removed the random cameo animals (cat, dog, rabbit, butterfly, squirrel) that hopped across every shop preview regardless of the shop theme.

## v154
- Levels 1-50: 33 new crops (Lv.8-50), a reward for every level (coins, titles, intimacy), a reward list and level-gated challenges (new tiers unlock as you level up).
- Growth tea reworked: x2 growth speed per cup (5 min), stackable up to 30 min, progress is accumulated so crops never jump back when the tea ends; remaining time shown in the status chips and plot info.
- Treat and lucky items now play the shop preview animation first and show the result only afterwards; the full-screen treat animation is gone. Wish tree preview redrawn.
- The update banner no longer appears (or navigates away) while a game is running.

## v153
- Shop jobs can run in parallel: up to 3 jobs at once, one per shop; each has its own progress bar and collect button, extra jobs are saved and synced.
- Wish tree redrawn by hand: swaying paper wishes, ribbon, falling leaves and gifts.
- Aligned button groups in settings, bag and pet adoption into even grids; compact zoom controls.

## v152
- Shop jobs that make goods can now be started as x1 / x3 / x5 batches: more goods and coins per job, with a shorter wait per item.
- Fixed the night window glow on the home so it lines up with the cottage windows (the art is drawn with a (-60,15) offset).

## v151
- Replaced emoji sprites with hand-drawn vector art in whack-a-mole, dog run, cloud hop, star race, flower pairs, bubble match, boat surf, gift sokoban and lost-pet search.
- New themed backdrops: river banks for boat surf, concert hall with audience, stargazing hill with telescope and tent, tiled pet-spa bathroom with tub.
- Fixed font-size parsing for fractional pixel sizes in the sprite hook.

## v150
- Redrew backgrounds of the onsen (round stone pool), dragon boat (real dragon boat), star race (moon, hills, shooting star) and whack-a-mole (fence, grass, flowers).

## v149
- Any shop that has a real mini-game no longer sells the plain lucky-try item (the lucky wheel shop now only has scratch cards).
- The wish tree shake animation is a smaller sticker card.

## v148
- Background music on the town map and inside shops: a soft looping track with separate day, night and shop moods.
- It pauses during mini-games (they keep their own music) and has its own on/off switch in Settings.

## v147
- The phone icon no longer shows a badge for today's daily events (opening the phone had nothing to show for it).

## v146
- Folded dock buttons stay folded (a periodic refresh used to reset the dock class).
- Buying pet food no longer plays an animation; the shop just refreshes with the new stock.

## v145
- Counter shops (cafe, bakery, ice cream, bento, bubble tea, noodles, dessert, chocolate, flowers, magic tea, restaurant, gifts, pet shop, pet salon, bookshop, nails, boutique, jewellery, toys) each get their own animated work station in the preview.
- New hand-drawn previews for the ferris wheel, fireworks, campsite and lake.
- Basketball rim is a little more forgiving.

## v144
- Archery range and archery duel merged into one shop (solo or duo); the duel shop is gone.
- The playground is split into themed shops: Cloud Park (parkour and cloud hop), Whack-a-mole Park and Hedge Maze Garden (solo or duo).
- New hand-drawn animated previews for picnic, park, archery, kite hill, mini golf and the three new shops.
- Kite game and archery range get their own scenery.
- Shops that have real mini-games no longer offer the plain lucky-try item.
- Bubble tea shop has a bubble-tea-making game (pour, toppings, seal and shake) that pays coins.
- Werewolf: slower chat and phases, speak/accuse/report buttons in the discussion, safer first night.
- Mahjong: adaptive layout, smaller tiles, discards fit, other players' melds are visible.
- Two-player games wait for both players and publish the results together; the close button needs a second press to leave early.

## v143
- Mini-games: solo games get a pause menu on the close button (continue / restart / finish and score / quit).
- Story lines no longer cover the HUD (shown in the title ribbon and the intro screen).
- Ice cream tower ramps up slowly; gem cutting, mini golf and boat surf are endless and get harder; marsh game has 3 hearts.
- Gift wrap ribbon slower; box pushing has a D-pad and swipe; shelving shows every book; cake piping, bouquet and fish feeding redrawn.
- Balloon game shows the burst-size ring; karaoke is now a pitch-following game; bowling is more accurate with a neon alley.
- Basketball is an Angry-Birds style slingshot; claw machine freeze fixed.

## v142
- Fix the game intro/result window flashing in the bottom-right before jumping to the centre.
- Tapping empty ground walks there again; tapping a shop you already stand at opens it at once.
- Walking to a tapped target is faster.
- The folded dock now really hides every button; the minimap view box stays inside the map.
- A finished job in another shop offers a button that walks you back to collect it; collecting is blocked while the warehouse is full.
- Orders only ask for goods that can be made; the wish tree plays as a small card instead of a full page.
- Boutique: 24 recolourable designer outfits with shaded fabrics and trims, 28 colours with a sideways-scrolling swatch row, bigger preview.

## v141
- Every arriving cargo ship is now random: its design, hull colour and cargo layout are rolled per order (seeded by the order, so both partners see the same ship).

## v140
- NPC ships redrawn as proper cargo vessels (small freighter, wooden sail cargo boat, barge, steam freighter with crane, container ship, timber boat) instead of fantasy boats.

## v139
- Each of the six NPC cargo ships now has its own hand-drawn design (see v140 for the final cargo designs), its own captain and a name plate.

## v138
- Mini-games get a shared watercolor skin: vignette, warm light, drifting motes, a double frame with corner blossoms and a ribbon title.
- 40 solo games get a small storyline: an intro, milestone lines as you score and an ending line on the result card.

## v137
- Right-hand dock tidied: the warehouse button moved into the bag, the orders button moved into Daily, and the whole dock can be folded away with a toggle (remembered per device).
- Daily and bag badges now also show ready orders and a full warehouse.

## v136
- Boutique now sells everything: 12 designer outfits, base clothes, hairstyles, accessories and costumes, bought with coins and worn for real, with a live try-on preview.
- Character creator trimmed to a few free basics (name, gender, skin, hair colour, 4 hairstyles, 3 eyes, outfit colour).
- Items already worn by existing players are grandfathered as owned.

## v135
- Tapping empty ground no longer walks there (shops, plots, seats, the door and the dock still do); the guide and hint text were updated.
- Neighbouring sand lots always keep a strip of grass between them (the cinema lot no longer crowds the hot spring).
- Popup backdrop is now a neutral dark dim instead of pink.

## v134
- Desktop: mouse wheel and trackpad pinch now zoom the map toward the pointer (the browser page no longer zooms), and + / - keys zoom too.

## v133
- Rain is rarer (about 9% of the time, storms 4%, down from 20% and 8%).
- Street lamps and shop lights switch on in rain, storms and (faintly) heavy cloud, even in daytime.

## v132
- Empty ground now gets a few small wildflowers and grass tufts (only on really empty spots, never on roads, lots, farm or pasture), plus butterflies resting on flower patches in up to eight empty areas.

## v131
- Pets can be checked from anywhere: tap any pet on the map to stroke it and get a small status card (stamina, fullness, mood) with a details button, and there is a new pet button in the dock. No more walking to the pet house.

## v130
- Redrawn the rainbow as one soft pastel band with a gentle glow (no more stacked hard stripes and ghost arc).

## v129
- Pet care: every pet now has stamina and mood. Following, roaming and playing drain stamina (playing the most); resting in the pet house refills it, and a pet that runs out goes home by itself. Mood drops when nobody strokes, feeds or plays with it, and an unhappy pet gives no gifts.
- Pets remember their parents: every stroke, meal and game raises that person's bond with the pet; the pet page shows who it remembers best and roaming pets run over to greet a parent they know.
- Pets kept at home now play with a ball in the yard around the pet house (and nap between games) instead of sleeping in one spot.
- New "wander freely" button for the follower; the pasture and wandering stay optional.

## v128
- Pet pasture narrowed so its edges sit inside the two trunk roads instead of on them.

## v127
- Lakeside cottage: the lake is now a small pond right in front of the house so it no longer runs into the street.

## v126
- Redesigned our home: tiled gable roof, chimney, attic window, shutters with flower boxes, arched door with wreath and lantern, mailbox and garden bushes.
- Bench moved right and the scarecrow now stands to its left (top-left of the farm); the windmill moved up.

## v125
- Sand lots under shops are now soft, organic patches sized from each building's real footprint (no hard white rim); big buildings like the cinema and ferris wheel fit on theirs.
- East blocks moved 70 px to the right so the left column no longer stands on the road; trunks and the pet pasture re-aligned to the new road edges (pasture now spans exactly between the two trunk roads).
- The pasture is open on the top and left (fence only on the back sides) so nobody gets stuck.

## v124
- Fences (farm, pet pen, pasture) are now solid: the player walks around them and only through the gates.

## v123
- Removed the blurry pink/purple/yellow watercolor blotches from the ground; the grass is now a clean gradient.

## v122
- Swapped the closeness (💗) and coins (💰) pills in the top-left bar.

## v121
- New pet pasture in the south-east corner: a fenced meadow with a pond, tunnel, ramp, hoop, bed, bowls and balls. Any pet can be sent there ("去草场玩") and no longer has to follow the player; pets in the pasture wander, chase the ball and kick it around.
- Redesigned the pet house as a round thatched cottage with cat ears (no longer shop-shaped).
- Purely buy-only shops (pet food, gifts, clothes, jewellery) no longer animate.
- Sand pads no longer touch the roads: every street moved 12 px down to leave a grass gap.
- Benches and swings: only one bench (top-left of the farm) and one swing (below the farm) remain.
- Added a coconut palm on the sea island.

## v120
- Shops regrouped by function into seven blocks of two streets; every street now has exactly four shops, 180 px apart: work (food jobs), shopping, dating food, scenery, solo games, duo games, indoor fun. The wishing well and wishing tree stand together as the last two landmarks.
- Removed the big flagstone district panels; each shop now stands on its own small sandy pad.
- Roads redrawn as straight streets and trunks between the blocks; new zone names (fun street, scenery area).

## v119
- The update check now runs every 30 seconds (and on focus, reconnect and page show, plus 2 s after start) instead of every 3 minutes; tapping the update button first flushes pending saves.

## v118
- Every shop block is now a strict grid: shared rows (y 235 / 475 / 715 / 945), even column spacing inside each block, shop doors a fixed distance above the street, and the plaza streets moved to match.
- Daily tasks have a "前往" button that walks the player to where the task can be done (farm, dock, a game shop, the pet, or the interaction panel).
- Date-street shops moved right so they no longer overlap the north-south road.
- The bench by the farm road moved off the road onto its edge.

## v117
- All district grounds now use the same cream flagstone paving (no more pink, purple and orange panels or pastel plaza tiles).
- Roads are straight and orthogonal, including the path from the home door to the main street and to the pet house and farm gate.
- The home and the windmill are solid too: characters walk around them like the shops.

## v116
- In rain and storms the sun (or moon) is hidden behind dark clouds; about one rain in eight is a sun shower where the sun stays visible.
- The sandy shore between hills and ground is thinner.

## v115
- Horizon redesign: soft layered hills that fade into the sky, a ground edge that fades in instead of a hard line and a gentler haze band (also fixes the odd dark half-ellipses at night).
- Area names shown for pet whereabouts now come from the real districts (打工街, 单人游戏区, 双人游戏区, 约会区, 购物街) instead of old hard-coded names.
- Sky clouds no longer have a stray pointed tail (stray path segment between the ellipses), and hill/haze colours now change smoothly through dawn, day, dusk and night instead of jumping.
- Games now cost an entry fee (solo 5, duo 8, films and scenes 12 coins; pet play stays free) so work income has a sink; games still only give closeness. The fee is shown on each game row, and a duo invite is declined when the partner cannot afford it.
- Horizon haze rebuilt from soft, full cloud puffs (they used to be flat half-ellipses that cut off at the ground), more of them and blended into the hills, so there is no visible dividing line.
- Bigger horizon: much taller layered hills in front of the sky and a larger, thicker mist band that covers more of the transition (shops stay clear).
- The mist band now ends above the town, so it never covers the home or shop buildings and labels.
- Seat umbrellas: whenever someone sits on a bench or swing a blue-and-white umbrella opens (any weather or time); empty seats only show it in rain and storms.
- Removed the horizon mist entirely; the hills now meet the ground directly.
- A wavy sandy shore (sand strip, pale rim, soft grass edge) now separates the hills from the town ground.

## v114
- Android flicker (the real cause): the pre-rendered town was one ~4800x2300 px canvas, far larger than a phone GPU texture, so Chrome re-uploaded it every frame. It is now sliced into 1024 px tiles and only the tiles on screen are drawn; backdrop blur is also disabled on Android.
- Shop buildings are solid: the character slides along them, and tap-to-walk finds a route around buildings (grid A*) instead of walking through them or giving up.

## v113
- Sitting together on a bench or swing slowly raises closeness (+1 every ~100 s each, no daily cap).
- Benches and swings get a parasol/roof: shade in strong daytime sun, rain cover in rain and storms; seated people put their own umbrella away.
- The bench sunset scene (park shop) follows the weather; follows the current weather (sun, cloud, rain with umbrella, storm) and a daily palette and feature (balloon, shooting star or town lights).
- The couple's shared daily goal (10 joint actions) shows progress on the Today board, rewards both partners (also the one who did not trigger it) and offers a group photo.
- The group photo can be saved to the shared album and to the phone; every polaroid now carries a "茉温 Mowen" watermark in the corner.
- Renamed the "东苑" area label to "小镇东边" (no real-world district names).
- Android flicker when entering a game: backdrop blur is switched off and the world HUD hidden while a game is open, the game canvas gets its own layer and draws its first frame immediately.
- Removed the four old decorative short benches that could not be sat on.
- Tap-to-walk now routes around shop buildings instead of through them.
- Calmer town: far fewer palms, trees and flower rings, smaller wildflowers, only six sittable seats (benches and swings) placed on road sides, and the old non-sittable decorative swings are gone.
- Far fewer grass blades on the ground and along the road edges.
- Removed the town greenery (trees, palms, bushes, hedge row, grass blades); the bench sunset button was removed again, the scene stays in the park shop.
- A few tiny wildflowers dot the road edges; three seats moved to the seaside, the rest stay on road sides.
- Game scene subtitles moved up so they no longer cover the characters.

## v112
- Night: dimmer street lamps; fence string lights now a single soft warm white.

## v111
- Seats: tap a bench or swing to walk over and sit (no page change); two people fit, hearts float up when sitting together. Random fountains and ponds replaced by seating; Boat House gets its own lake.
- Walk targets in the sky or sea now stop at the edge instead of walking forever.
- Interaction panel rebuilt in the shared popup style with more emotes and animated emoji bursts on the map.
- Night: one dimmer lamp per shop, two thirds of the shops glow warmly.
- Eleven shop facades redesigned (bookshop, nail salon, boutique, jeweller, chocolate, toys, gifts, desserts, pet shop).
- HUD: level, coins and closeness share the first row.

## v110
- New Daily button next to Settings: login streak and daily tasks in one place (badge shows what is claimable).
- Daily login and daily task rewards are claimed through a server-side transaction, so one account on two devices cannot collect them twice.
- Night map: glowing street lamps, string lights along the field fence, lit home windows with a moving silhouette when the partner is inside.
- Butterfly rest spots moved off the field (they looked like weeds); roomier controls and panels on large screens.

## v109
- Fix: pinch zoom and the zoom buttons did nothing since v85 (the no-op resize guard also swallowed zoom changes); zoom can reach whole-map view again.
- Popups are vertically centred again (removed the stale bottom padding).

## v108
- Butterflies now rest on little flower tufts, fan their wings, and flutter away when you or your partner walk close; they only come out in daytime.

## v107
- Night shows fireflies only; petals fall only on sunny daytime and fade in and out smoothly instead of vanishing.
- Phone reorganised into sections (daily check-in, memories, together); chat lives only in the dock.
- New "Today" board at the top of the phone: daily deal, lucky crop, visitor, sky events, festival, with go-there buttons and a badge on the phone button.
- Dock slimmed down: guide and bug report moved into Settings (report badge on the settings button).

## v106
- Games: new audio layer for every mini-game (countdown ticks, GO chime, music-box background track with its own key and tempo per game, score sparkle and combo sounds, miss and lose sounds, tap feedback; all follow the sound switch).
- Games: animated 3-2-1 countdown ring and a refined result card.

## v105
- Popups: polished collection, chat (cozy wallpaper, gradient bubbles, friendly empty state), challenges (card rows, reward chips, pulsing claim buttons) and anniversary date fields.

## v104
- Popups: removed the blur and drifting sparkles behind panels; refined the panels themselves (soft gradient shell, bordered cards with shadows, raised buttons and chips).

## v103
- Popup polish pass: settings panel grouped into cards, banner icons no longer collide with the close button or titles.

## v102
- Every popup panel: themed animated banner, spring-in entrance with staggered items, sparkles drifting behind the panel, blurred backdrop.

## v101
- Purchase scenes polished: themed rooms and meadows, string lights, window, table with plate, glow, progress dots, nicer result banner.

## v100
- Cinema really moved left (earlier nudges had not been applied); balloon stall nudged left to keep a gap.

## v99
- Buying food, gifts, tickets and pet care now plays a short tap-along scene (bites, unwrapping, tossing, releasing, shows, pet play) instead of only adding closeness.
- Cinema moved further left.

## v98
- Cinema nudged a little further left.

## v97
- Night is clearer: lighter night tint, smaller and softer shop glow and fireflies.
- The problem report clears itself on a new version and drops entries older than a day.
- Cinema nudged left.

## v96
- Sports hall split in two: a badminton hall (indoor, barrel roof, glass doors) and a basketball court (outdoor court with hoops, fence, bleachers, scoreboard), each with its own art, interior and games; new duo basketball game.

## v95
- Cinema moved right so it no longer crowds the balloon stall.

## v94
- Fix: tapping the map threw "editing is not defined" whenever a pet existed (found via the in-game bug report).

## v93
- Falling petals only appear in sunny weather (snow stays in the Christmas season unless it rains).

## v92
- Rainbow after rain, festival fireworks at night, evening fireflies.
- Pet accessories (bought once, switchable) shown on the map and in the pet panel.
- "Our year" recap page (days together, keepsake counts, month-by-month photos).
- docs/TWO-PHONE-CHECKLIST.md for real two-device testing.

## v91
- Finished jobs are shown as edge bubbles pointing to the shop when it is off-screen (tap to walk there); the report button sits in the right column of the dock.

## v90
- Finished-job indicator redesigned as compact dock-style buttons with a check badge.

## v89
- The sky now has room above the map so it is actually visible; night skies are brighter.

## v88
- Fix: the rainbow event no longer paints a huge arc over the street.
- Daily sky: each day gets a different feature (rainbow, cotton-candy sky, birds, light rays, balloons by day; shooting stars, aurora, milky way, glowing moon by night) and dusk always glows.

## v87
- Flicker diagnostics moved into the bug report text.
- Top-left chips show only what is in progress; finished jobs (mine and my partner's) appear as tappable pills on the right under the dock, and the finished-job toasts are gone.

## v86
- Settings: flicker diagnostics panel (launch count, resize events, foreground/background switches) to pin down the Android home-screen issue.
- Panels keep more bottom clearance so toasts no longer cover tall dialogs.

## v85
- Either partner can collect a finished shop job (guarded by a transaction so it is paid only once).
- Dark mode no longer changes the design: the app always uses the light look and opts out of forced dark.
- Android home-screen launch: resize handler ignores no-op events to stop canvas clear/flicker.

## v84
- Three new adventure games, each solo and duo: boat dash (boat shop), lost-pet search (pet salon), gift sokoban with 3 levels (gift shop).

## v83
- Shop interiors come alive: shopkeeper speech bubbles, wandering pet/butterfly cameos, dusk and night lighting.
- New mini-game genre: hedge maze (solo treasure hunt and duo race) at the play shop; tap a cell and the character auto-walks.

## v82
- The map darkens into a blue night after dusk (using the existing time-of-day tint, which was computed but never drawn) and every shop gets a warm glow while it is dark.
- When it rains the two characters carry umbrellas (pink or blue).

## v81
- Interactive films: eight films pause before the final scene and let you pick one of two endings (each with its own last scene and end card). In a two-player screening the first choice is synced to the partner; with no choice after 14 seconds one is picked at random.

## v80
- Shop names, buildings and games now match: the old stylist is split into a nail salon (nail painting only) and a new clothing shop (costumes, west of the mahjong house); flower pairs moved to the flower shop and bubble match to the balloon stall, so the ring stall only has ring toss.
- Costumes: the clothing shop sells santa hat, witch hat, chef hat, bunny ears, halo, hero cape, scarf and wings. Worn costumes show on the map and on the partner's screen (LK.ct travels with presence). Tap an owned item again to take it off.
- Memory polaroids: finished films and good or two-player games save a polaroid-style keepsake photo to the shared album automatically (at most 8 a day).

## v79
- The three classic cinema films (romance, comedy, adventure) are scripted story films like the daily ones.
- Pop-up panels now stay clear of the bottom toast, so buttons at the bottom are no longer covered on small phones.

## v78
- Every shop that used to be "buy it, get closeness" is now playable: cake decorating (dessert shop), gift wrapping (gift shop), wishing pond coin toss (wish pond), balloon inflating (balloon stall), book shelving (bookshop), nail painting (salon), gem cutting (jeweller), dolphin hoops (aquarium), BBQ skewers (night market) and a four-step pet spa (scrub, rinse, trim, photos). Each has a solo and a two-player (team score) version, except the pet spa.
- Cinema: the twelve daily films are real animated short films now, with a title card, five story scenes, acting characters (the couple plus creatures), dialogue subtitles, camera moves, music and an end card (src/21b-films.js).
- Fixed the dolphin lives display position.

## v77
- Visual audit of all 45 games on a phone-sized screen; fixed the jigsaw target thumbnail overlapping the board.

## v76
- Full mahjong (Hong Kong style) in its own new Mahjong House: chi, pong and kong (open, concealed, added), flower tiles with automatic replacement, seat and round winds, a proper fan table (self-draw, concealed hand, all-sequences, all-triplets, one-suit, dragons, winds, seven pairs, thirteen orphans, kong bonus, last-tile bonus, flowers), points with dealer doubling, and a 4-hand East round or a quick single hand. Solo against 3 bots, or team up with your partner against 2 bots.
- The warehouse and cargo orders are now shared by the couple (legacy per-person warehouses are merged once), so you can fill orders together.
- Cargo orders now show what is still missing and a button that walks you to the farm or the shop that makes it.

## v75
- Mahjong prototype in the board-game room (replaced by v76).

## v74
- Toy shop now has real games: a block puzzle (solo) and a puzzle race where both players solve the same picture and the faster one wins.
- New board-game room with aeroplane chess: play against a bot or against your partner (dice are seeded so both phones agree; roles are agreed automatically).
- Chocolate workshop is now a paid job (chocolates, truffles, chocolate fondue) that fills the warehouse and cargo orders; it moved into the work block, which gained a fourth row and a southern road.
- Pet salon only serves people who own a pet, and its services raise the pets' affection.
- KTV hosts a rhythm game (solo or duet), and the aquarium has a fish-feeding game.

## v73
- New sports games: co-op doubles badminton (two players, agree who guards which side; partner covers your misses and perfect timing earns bonus points), solo badminton practice, basketball shooting with a timing meter, and bowling (solo, plus a two-player score duel).
- New gym building (badminton and basketball) in the games block; the bowling alley now hosts the bowling games.
- Toast messages moved to the bottom of the screen and wrap on narrow phones so they no longer cover panel titles.

## v72
- Every shop now opens with an animated interior picture (counter shops with lamps, shelves and staff, neon arcade booths, stages and cinema halls, outdoor and night scenes, an aquarium) with steam, bubbles, petals, stars, fire and fireworks effects.
- Shop fronts get a doormat and flower pots so the streets look more lived in.

## v71

- New bag (🎒 in the dock): coins, closeness, every pet with hunger and food stock, warehouse goods and orders, plus quick buttons that walk your character to the pet shop, the dock, the farm, home, the restaurant, the cinema and the work street. A red "!" shows on the bag when a hungry pet has no food.
- Pet food is now bought first and fed from stock (the pet panel shows the stock and has a "go buy" button that walks to the shop). Existing pets get 3 starter foods once.
- The map grows east with a shopping street: pet supply shop (food), pet salon, aquarium, karaoke, bowling, bookshop, hair and nail salon, jewellery shop, chocolate workshop and toy shop, all with their own art and animation, plus a big lake park below.
- Walking buttons: shops open when you arrive, from any screen (even from inside the house).

## v70

- Room codes are now 8 characters. Existing rooms are upgraded automatically and nobody has to leave or start over: the first member to open the new version copies the room (main data, chat, album, journal, ledger, letters, Q&A) into a fresh random 8-character room and marks the old room with the new code. The partner follows by itself the next time they open the game. The nickname and encryption key move with the room. Joining with an old code that was already upgraded lands in the new room.
- Tapping the day counter (top left) opens the "together" page (anniversary, milestones, journal) instead of showing the partner's online state.
- Tapping your partner's line in the top-left chips opens their profile: online state and activity, weather, level, original name, and the nickname field (moved out of settings).

- Filled the empty spots: four new dating shops with their own art and animation: dessert shop, gift shop, wishing well and a balloon stall in the plaza. They sell closeness for coins (cake, sundae, roses, teddy bear, wish lanterns, balloons, popcorn).
- Removed the loose decorative hot-air balloon next to the dating street, which looked like the balloon ride game.

## v69

- Map rebuilt: work shops on the left, games on the right, dating places in the middle. No more zone signboards or zone names in shop panels.
- Work block (west): cafe, flowers, bakery, ice cream, tea, bento, boba, noodles and the lake cabin in a neat 3x3 grid with roads between rows and a lakeside park below.
- Games block (east): single-player stalls on the top half, two-player houses on the bottom half, each half with its own ground colour (no more blue floor).
- Dating street (middle top): flowers, hot spring, stargazing, wish tree, park, restaurant, night market. The plaza keeps the cinema, ferris wheel, balloon and fireworks.
- All 11 new shops have hand-built art in the old watercolor style, each with its own animation (bento steam, boba bubbles, noodle steam, piano notes, kite, campfire, painter, bat and moon, falling stars, arrow, dragon boat).
- Shop jobs produce goods for the dock orders; the lake cabin (fishing) is now a work shop.
- The world is narrower again (no big empty field in the south-east); trees, ponds and flower beds fill the edges.
- Settings moved under the warehouse button in the dock; the 🐞 problem report is its own dock button with a badge, and it shows the report text before you copy it.
- Fixed the plain background showing above the sky when zoomed all the way out on tall phones.

## v68

- Marshmallow roasting starts faster and speeds up quicker.
- Piano: hearts no longer come back from combos (3 hearts per run); instructions updated.
- Fixed the phone/unread badge numbers being struck through (the badge used an `<s>` tag).
- Added a warehouse button in the right dock with a badge showing ready orders (or "!" when full); moored ships can be tapped to open their order.
- Cinema is back at its original upper spot; the fountain returned to its old place.
- Mini golf is easier (bigger hole, slower power bar, 5 strokes, bigger near-miss window).
- Night market: lantern picking replaced by ring toss (aim a swinging hoop at moving prizes on three shelves).
- Ice cream stacking got a new look (round scoops, waffle cone, bunting, sprinkles, cherry on top).

## v67

- Joint decisions now need your partner's approval (a banner asks them "agree / think again"): adopting a pet, summoning another pet, buying home furniture, and shop purchases of 100 coins or more. Earning money never needs approval. If your partner is offline, the decision waits until they are online.
- Duo mini-games now give double closeness and XP compared with solo games. Playing near your partner in the world gives +50% XP.
- Shop-work mini-games (latte art, bread catching, bouquet memory, order taking, ice cream, marshmallows, flower pairs) pay coins again; leisure games give closeness only. The shop list marks them with a briefcase.
- Tests: confirmation flow, work vs leisure game rewards, duo bonus.

## v66

- You can now keep up to 5 pets. The first is free, each extra one costs 100 coins x the number of pets you already have.
- Only one pet follows you; the others wander around the town on their own (nobody knows exactly where). Open the pet house to see where each one was last seen, and use "summon" to call one to your side (the previous follower goes wandering).
- Each species eats its own, more expensive food (3 tiers per species: 5 / 14 / 36 coins).
- Pet gifts now give closeness points instead of coins.
- Old single-pet saves migrate automatically (`pet` -> `pets[0]`).
- Added `tests/flow-pets.js` (CI).

## v65

- New economy: harvesting no longer pays coins. Crops go into a limited **warehouse** (capacity 20 + 6 per level; the lucky crop yields 2 items). When it is full you cannot harvest until you ship or discard goods.
- New **dock orders**: three NPC cargo ships moor at the pier with different orders every time (random crops and amounts, rare rush orders pay x1.5). Delivering an order pays coins and XP; ships arrive, load crates and sail away with animations. A free swap button replaces an order (3 minute cooldown per berth).
- Warehouse tab in the dock panel with quantity stepper to discard goods (discarded goods are lost and pay nothing).
- Pier fishing removed (the lake fishing mini-game stays); fishing quest and achievements now use orders / crop collection.
- Mini-games no longer give coins: coin rewards are converted into closeness (affection) points, only work (farming, orders, jobs) earns coins.
- If you have no coins, no goods and nothing growing, a bird brings 10 coins of seed money.
- Fixed the collision of the old fountain position that blocked the cinema entrance; sailboat moved to a lane below the berths.
- Added `tests/flow-orders.js` (CI).

## v64

- Weather is now shared: both partners in the same home see the same weather (derived from the room code).
- Added a private nickname for your partner (settings, "set nickname"); stored only on your device and shown instead of their name.
- Moved the top-right shop rows slightly so no shop overlaps a road.

## v63

- Fixed the cinema standing on a walkway: it now sits in the bottom shop row of the plaza, and the fountain moved to the free slot above it.
- Settings: the button row now wraps, so "copy problem report" and the other buttons are no longer cut off.

## v62

- Moved the cinema away from the neighbouring stalls (and the plaza fountain down) so the amusement plaza is less crowded.
- Added an in-game error log (last 20 errors kept on the device) and a "copy problem report" button in settings.
- Added a time-travel test (`tests/flow-timetravel.js`) that boots the game under 12 dates/hours across all seasons; it runs in CI.

## v61
- Hotfix: in some 2-hour windows the sky-event and daily-visitor calculations produced a negative list index, which threw an error on every frame and froze the whole game. Fixed (unsigned shifts), and the render loop now survives an exception in any single feature
- Visitor rewards could also come out negative or with missing text in those windows; fixed
- New regression test (tests/flow-daily.js) checks the daily features over 3000 time slots and that the frame loop survives errors

## v60
- Installable app: web manifest, icons and a network-first service worker (GitHub Pages only), so the game can be added to the home screen and its shell loads offline
- Optional notifications (Settings → 🔔): partner messages, letters, interaction requests and game invitations pop up while the page is open or in the background (true push while the app is closed needs a server)
- Settings: "export data" (JSON download) and "delete my data" (removes everything I wrote and leaves the room; the last member deletes the room)
- New rooms use 8-character room codes (existing 6-character codes keep working)
- Firestore rules: the last remaining member may delete the room; rules tests extended
- Tests exit with a non-zero code on errors and run on every push through GitHub Actions

## v59
- Seasonal decorations now follow the real calendar (using the lunar calendar for Lunar New Year and Mid-Autumn): Christmas Dec 20–27, Lunar New Year from the 24th of the 12th lunar month to the 8th of the 1st, Mid-Autumn around the 15th of the 8th lunar month, Valentine's Day Feb 11–15, Merdeka Aug 28–Sep 1, Halloween Oct 25–Nov 1; no more out-of-season decorations
- Desktop performance: the paper-texture overlay moved from a full-screen canvas blend every frame to a GPU-composited layer, and the frame rate is capped at about 60 fps (high-refresh monitors rendered 120–144 fps before)
- Duo games detect a partner who dropped or whose screen is paused (e.g. switched apps) and show a warning; in werewolf the host's bot takes over the seat after 15 s; other duo games close after 60 s without the partner

## v58
- Optional end-to-end encryption (Settings → 🔐): set a passphrase that only the two of you know; ledger notes, letters, journal entries, chat, daily answers and album captions are encrypted with AES-GCM before they leave the phone. The second player enters the same passphrase (verified against a check value); old plain-text entries stay readable
- Photos and ledger amounts are not encrypted

## v57
- Werewolf bots reason now: good bots weigh seer claims, vote history and the real seer's checks; wolf bots prefer seer claimers and humans, and may bluff a fake seer claim; the doctor bot avoids repeating the same save
- Werewolf shows who voted for whom after each vote, and the result screen includes a recap of every night and day plus the starting roles
- Draw-and-guess shows a category hint to the guesser and uses a harder word pool (imagination / objects) in the last 3 rounds
- 5 new achievements: werewolf wins, draw-and-guess hits, sky events, daily visitors, lucky-crop harvests

## v56
- Daily variety, identical for both partners (derived from the date and room code): one shop has a daily deal (50–80% price), one crop is the lucky crop (harvest pays x2, marked in the crop menu), and the restaurant has a starred special dish at 60% price
- Random sky events (roughly every third 2-hour window): shooting star at night, rainbow or travelling caravan by day; walk up and tap it for affection and/or coins
- Seasonal decoration and greetings: Christmas (snowfall, trees, gifts), Lunar New Year, Valentine's Day, Merdeka and Halloween; a short "today" summary shows once a day
- Added firestore.rules and database.rules.json to the repository

## v55
- Longer game timers: swing 40→60 s; pet fetch, star race and dragon boat 30→45 s (star race spawns more stars); bubble match 30→50 s; flower pairs 80→110 s; draw-and-guess 60→80 s per round; werewolf night/vote 18→30 s and a longer discussion phase
- Translated all repository docs and code comments to English

## v54
- New game "draw and guess" (park): two players alternate drawing and guessing from 8 candidate words, 6 rounds, faster guesses score more
- New game "werewolf" (park): 6 players (2 wolves, 2 villagers, seer, doctor) with bots filling empty seats; duo table and solo-vs-bots table; night actions, day discussion, voting, and spectating after elimination

## v53
- Piano is now endless: the song replays faster after each pass; missed notes or taps on an empty lane cost a ❤ (3 total), every 20 combo restores one
- Cinema daily showtimes: 3 new films every day out of 12 themes (sci-fi, cherry blossom, deep sea, magic, detective, dinosaurs, Christmas, food, cat agent, concert, time post office, island treasure) plus one classic romance; watched films are recorded in the collection
- Daily visitor: a little animal appears at a random spot on the map every 3 hours; walk up and tap it for coins

## v50
- Anniversaries redesigned: colored cards with icons, editable and deletable, not just countdowns (past dates show "passed", yearly repeats show the year count); the "together since" date is editable
- New 📔 love journal: calendar + daily diary (visible to the partner) + that day's photos; "review" on an anniversary generates a journal page (photo collage, diary excerpts, stats) that can be saved to the phone or the shared album
- Whack-a-mole, catch bread, lantern picking, kite and marshmallow are now endless: 3 lives, rising difficulty (marshmallow ends when it burns); tapping ✕ settles the score so far
- Removed "how to play" from the phone; the interaction panel is opaque and closes on outside tap; popups are smaller; phone icons use 4 columns

## v49
- (internal) Game difficulty curve tuning

## v48
- Map widened by about 300 on each side: new groves/cherry trees, ponds, flower beds, benches, lamps; main road extended
- Cinema redesigned: neon sign, posters, glass doors, red carpet, popcorn stand
- Ferris wheel redesigned: bigger wheel, roofed cabins with windows, string lights, supports and ticket booth

## v47
- Hot-air balloon label moved down slightly so it no longer overlaps the wishing tree

## v46
- Decorating: selected furniture can be resized with "➖ smaller / ➕ larger" (0.5–3x); the size is saved and synced to the partner

## v45
- Home beautified: bunting on the wall, potted plants by the door; on phones the room shifts down so it is no longer covered by the top buttons; "exit" text centered

## v44
- The minimap grows automatically on desktop/large screens; the "drag to look" label has a backdrop so it no longer overlaps the background text; right-hand buttons move down accordingly

## v43
- Sharper picture: render resolution cap raised to 3x (native phone sharpness) and higher map base-image precision; automatically drops to 1.5x when lag is detected

## v42
- Fixed the camera snapping back after dragging the map; the minimap now uses a pre-scaled sharp thumbnail, with colored dots for shops instead of piles of emoji
- Render resolution cap restored to 2x to avoid blur

## v41
- Added version checking: users who have not updated see a reminder so their data is not lost

## v36
- Crop menu: 9 per page, the rest scrolls; each shows cost, time, sell price and net profit
- Pets upgraded: 8 pet types (added hamster/fox/panda/duckling/piglet); feeding costs coins and has fullness; modes caged/wander/follow; pet the pet; affection levels
- New mini-game "play fetch with pet"
- Magic tea shop moved beside the fields; hot-air balloon label no longer hidden behind the balloon
- Magic tea shop returned to its original spot on the shopping street, filling the gap; locked-crop label became a corner badge that no longer covers the price
- Close ✕ on every window is drawn with lines so it is centered in the circle
- Removed the "back to self" button and the minimap pin; tapping the ground or yourself returns the camera to you
- Hot-air balloon label is back above the balloon and drawn on top of it
- Lower render resolution cap; automatic quality reduction (fewer waves/mist) when lag is detected
- Minimum map zoom is limited to the top of the sky and the bottom of the sea, so the background color is no longer visible

## v35
- Settings window is opaque and more compact; removed its duplicate "how to play" button; all popup backgrounds are more opaque for readability

## v34
- Fixed long-press on phones selecting text / opening menus (text selection still works in inputs)

## v33
- UI tidy-up: level/date/coins/affection at the top left aligned in two columns; phone, chat, interactions, go-to-TA, guide and settings are grouped as a neat icon grid under the minimap
- "Interactions" (emotes, hug, kiss, miss you, sweet words) are separated from "phone" (ledger, mailbox, album and other records)
- Rows with many options (hairstyle/color/accessories in the character creator) scroll sideways
- Removed the area signs ("home area / shopping street / park") from the map; only shop names remain

## v32
- Date restaurant gets "ordering": a real menu (18 dishes: starters/mains/desserts/drinks), each orders separately, then the food is served and eaten bite by bite; coins are charged per order, matching dishes give a bonus
- New "park" shop: swing together (same rhythm gives sync points), bench sunset, shared drawing board
- Shared drawing board: real-time co-drawing with 8 colors, 3 widths, 6 stickers and undo; finished work is saved to the album
- More character options: hair +5, outfits +3, accessories +5, eyes +2, plus skin tone / hair color / outfit color
- Home gets +14 furniture items, +4 wallpapers and +4 floors
- Popups fade and pop in; the "TA online" hint in duo games moves to the top and no longer blocks buttons
- Fix: only 3 films count toward the collection/achievements

## v31
- New 💬 chat: real-time chat with the partner (status-bar "chat" button / chat in the phone), with unread dot, sound and quick phrases

## v30
- New "📚 collection" (in the phone): collect catches, crops and watched films, and see stars per game; locked items show ❓
- 3 new achievements: complete the catch collection, grow every crop, watch 3 films

## v29
- Night market: the old "small market" stall became a regular "night market" shop (sign, lanterns, panel with skewers / bubble tea / mango ice + lantern picking)
- Cinema: each film lasts 18 s, with opening/closing curtains, plot subtitles and music
- Sound: 14 new effects (tap, open/close window, purchase, job start/finish, hug/kiss, affection, new message/letter, game start/result)
- Status is no longer just "idle": it shows locations such as "at the flower field 🌸", "at the Ferris wheel 🎡", "in the East park"
- New "📍 go to TA" button (top-left status bar) that teleports you next to the partner

## v28
- ✕ is now the single way to close the top right of every popup; removed the bottom "close" buttons
- Tapping the blank area outside a popup also closes it (not while typing, creating a character or choosing a room)
- Buttons give press feedback and tap delay is removed

## v27
- 🔐 New Firebase adapter: sign in with Google on GitHub Pages; each couple's home is stored in Firestore, so you can continue from another phone/browser with the same account
- 🟢 Presence now uses Realtime Database (no Firestore write quota used)
- 🚪 "Sign out" added to settings; inside Claude the original save is still used
- 📚 docs/DEVELOPMENT.md gains deployment and Firebase notes

## v26
- 🎮 Every solo game gets a "how to play" card (shown automatically the first 2 times) and a ? pause button at the top right
- ⛳ Mini golf redesigned: power bar with a green hole zone + landing preview, clear rules
- 🎣 Fishing master made easier: larger catch bar, slower fish, gentler progress loss, with control hints
- 🎹 Piano rhythm became "piano": 6 real songs to choose from (Twinkle Twinkle, Happy Birthday, Ode to Joy, Jingle Bells, Canon, Für Elise); tapping plays real notes; separate high score per song
- 💼 Jobs: both players can do different jobs at once; live countdown; shop roofs show progress / ✅; the top left shows what both are doing
- 📱 Phone notifications became red dot badges; the main 📱 button also shows a total
- 🧹 Removed area text such as "leisure area / East park"

## v25 (2026-12-10)
- feat: album (store photos, add a caption, browse together)
- feat: weekly recap (what each did this week, how much was spent together; complete the heartbeat goal for a reward)
- feat: anniversaries revamp: big "day N together" card, milestone progress, countdown rings
- feat: how-to-play guide (opens from the phone and settings)
- style: the home view fits the screen size automatically, larger and clearer, with nicer background and borders; panels no longer cover the room while decorating
- fix: furniture and some emoji looked washed out; colors are now normal
- docs: added how-to-play, game catalog, development guide and screenshots

## v24 (2026-12-10)
- feat: adjustable display size (zoom buttons in settings, pinch on the map)
- feat: 6 new solo games: scratch cards, flower pairs, bubble match, cloud hop, dog run, fishing master (with small surprises such as rockets, rainbow bubbles and treasure chests)
- fix: emoji in games looked faded because of translucent colors

## v23 (2026-12-10)
- fix: game HUD overlapped on narrow screens; titles hard to read on light backgrounds
- fix: bread-catch awning was hidden by the HUD
- fix: the crop menu of top plots covered the top bar; it now shows below when space is short
- feat: show the game name in the hint when the partner plays a game
- chore: page title changed to 茉温

## v22
- feat: 9 new solo games, redesigned claw machine / ice-cream stack / archery, high scores and stars
- feat: partner can see your status and position while you play

## v1–v21
- Farm, home, shops, 31 mini-games, ledger, mailbox, daily question, anniversaries, pets, sky and weather, minimap and more
