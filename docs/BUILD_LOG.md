# Build log

Kept so the Android version, or another AI model, does not repeat these mistakes. Newest step last.

## Step 1. Rules with no graphics (`src/core`)
- Decision: core has no Three.js and no browser code except `save.js`. It can be tested in Node and ported line by line.
- **Problem:** with true-to-life numbers a 300 km/h train needs 4.5 km curves, far bigger than a playable map. **Fix:** 1 unit = 10 m, trains drawn oversize.
- **Problem:** real 2 to 4% slopes look flat. **Fix:** heights exaggerated 2.5×; `slopeToGrade` is the only place that converts.
- **Problem:** steep and gentle routes cost nearly the same, so there was no choice to make. **Fix:** rougher land. On Granite Pass a 3% line is about $65M and carries about 356 t; a 1.6% line is about $81M and carries about 656 t.

## Step 2. The surveyor (route finder)
- **Problem:** it ran out of search on rough land. **Fix:** a coarse cost map of the whole land leads it to passes and river crossings.
- **Problem:** some maps still failed. **Fix:** up to three tries, each less fussy about cost, and the search now knows it must reach the platform from behind and facing it. Fast lines search on a finer grid.
- **Problem:** two contracts were unfair (one budget no route could meet, one with $1M to spare). Found by the "three stars" test. **Fix:** rebalanced. Run `npm test` after touching goals, costs or terrain.
- **Problem:** a random map could ask for a time its own best route misses. **Fix:** `terms()` in `goals.js` sets the goal from the route found.
- **Problem:** surveying a new map could take 12 seconds and give a sloppy budget. **Fix:** 79 maps are surveyed ahead of time (`src/core/maps.js`, made by `tests/makemaps.mjs`). **Remake that file after changing terrain, piece sizes, costs or goals.**

## Step 3. Trains
- Every loco part is code, merged into one mesh per material (`kit.js`), so there are no model files to load or license.
- **Problem:** high-speed body showed its inside. **Fix:** triangle order in `loft()`.
- **Problem:** sand pipes cut through the boiler. **Fix:** they follow the boiler's curve.

## Step 4. World and track
- **Problem:** ballast invisible from above. **Fix:** double-sided material on swept shapes.
- **Problem:** tunnel mouths. Cutting holes at grid points opened gaps onto the water plane. **Fix:** the ground shader cuts an exact box at each mouth (16 at most), and the hill behind a portal is never dug.
- **Problem:** 40 m tunnels and scraps of bank between bridges. **Fix:** `tidy()` merges short runs.
- **Problem:** rock smeared on cliffs. **Fix:** texture projected from the side on steep ground.
- Whole route mesh is rebuilt on every lay or undo. Simple, and avoids seams where a bridge spans two pieces.

## Step 5. Controls and screens
- **Problem:** Space right after clicking Undo pressed Undo again, because the button held keyboard focus. **Fix:** a mouse press no longer focuses build buttons.
- **Problem:** the departure card said "On target" for a train that would stall. **Fix:** arriving is checked first, and the card opens with a train that can make it.
- **Problem:** cab view was mostly dark cab. **Fix:** the driver leans out of the side window.
- **Problem:** on phones the piece label covered the tip text. **Fix:** labels stay below whatever is at the top.

## Step 6. Version 0.2: longer lands, a city, joint editing, tunnel camera
- Map size moved from one constant to each land in `ENVS`. Old saved tracks and stars do not fit the new maps, so `save.js` clears them once. Trains and settings are kept.
- **Problem:** changing one joint shifted every joint after it, because each piece starts at the slope the last one ended on. **Fix:** `regrade()` holds every other joint's height and works out the slopes again. The leftover ripple dies out within a few pieces.
- **Problem:** the surveyor ran out of memory in the city, because it kept every trial piece whole. **Fix:** it keeps only the recipe (piece and slope) and rebuilds the winner. City surveys went from up to 10 s to under 0.4 s, so Hint is quick too.
- **Problem:** thousands of buildings. **Fix:** one shader draws windows and shopfronts from the size of each box; a 4-unit grid of building numbers makes the clearance check instant.
- **Problem:** speckled windows and striped roofs. **Fix:** per-building values must be `flat` in the shader, or tiny rounding differences break the random numbers.
- **Problem:** tunnel exits looked black in the cab view. **Fix:** a daylight panel at each mouth, visible only while the cab is dark, that fades as you reach it.
- **Problem:** on leaving a tunnel, the outside view came back while the hill still hid the train. **Fix:** `hidden()` checks the line of sight and waits, for 75 units at most.
- **Problem:** haze hid the longer maps when zoomed out. **Fix:** fog starts further away as the camera pulls back.
- Ground is now drawn in chunks, so land outside the view costs nothing.
- **After changing terrain, buildings, piece sizes, costs or goals, run `npm run maps`, then `npm test`.**

## Step 7. Version 0.3: the local train
- Stops use their own random numbers, so older maps, budgets and saved tracks did not change.
- `platformOn()` in `src/core/stops.js` is the single rule for where a platform fits. The builder, the route finder and the running train all use it.
- The route finder plans one leg to each stop, then on to the terminus. A leg ends as soon as a platform fits on a piece, with a penalty for pointing the wrong way for the next stop.
- `Run` now takes a list of halts. Braking curves are worked out back from the next halt, then again after each departure.
- **Problem:** sunlight fell on underground platforms. **Fix:** the sun is switched off fully underground, while the room light only dims partly in a station.
- **Problem:** the front window view would have looked at the inside of the end wall. **Fix:** the eye sits just ahead of the glass.
- Station halls are cut out of the tunnel lining in `rails.js`; platforms, signs and people are in `render/stops.js`.
- Terrain changes still need `npm run maps`, and stops are part of the terrain.
- Raise the `?v=` number in `index.html` with each release, or browsers may keep the old game for a while.

## Step 8. Version 0.4: city levels, diesel, New York, two ends, saved games
**City rule**
- In the city, only a ramp of 1.9% or more may touch the street. The rule sits in `works()` in `track.js`, so the builder, joint editing and surveyor all obey it. Stations there have two `levels`.
- **Problem:** the surveyor cheated with zigzag "ramps" along the street. **Fix:** surface track through city streets costs far more (`COST.street`).
- Harbor City budgets changed, so `save.js` clears old Harbor City tracks and stars once.

**New York (`src/core/region.js`)**
- Shorelines are real longitude and latitude, typed in by hand and simplified. 54 × 33 km, about 10,500 buildings, ten street grids at their own angles. No seed: always the same map.
- **Problem:** thousands of houses in view. **Fix:** plain blocks beyond about 700 units, whole houses nearer, swapped one tile at a time. Rail meshes are merged per stretch (`squash()` in `render/net.js`).

**Network (`src/core/net.js`)**
- A line starts at a station or joint and ends at one. `graph()` turns lines into edges and nodes; a train may only pass a node from one side to the other, never reverse in it.
- Several tracks share one centre line. `h` on a sample is the extra half width, and bridges, bores and platforms all widen by it.
- Stations have four tracks: platforms outside, through tracks inside, so freight can wait there while locals pass.

**Signals (`src/core/sim.js`)**
- Each train is an ordinary `Run` with a speed cap from the signals. Track used both ways is locked as one zone. A train enters a junction or single track only if there is room beyond it.
- **Problem:** trains overlapped where tracks converge. **Fix:** signals stand back to where the tracks are far enough apart (`apart`).
- **Problem:** single track froze: a waiting train held the platform another needed. **Fix:** room is promised (`aim`) before a train enters a single track, and a direction that has waited 90 s goes next.
- Test: 5 mixes of 1, 2 and 3 tracks; trains must never be nearer than the track spacing.
- One track everywhere fails the goals; two tracks pass. Budgets come from `npm run net`.

**Laying from both ends (`track.js`)**
- `front` runs from the first station, `tail` backwards from the last; `pieces` is the end in use. `meet()` joins them into one ordinary line.
- **Problem:** rebuilding the tail forwards shifted slopes and lost a platform. **Fix:** tail pieces are turned round as they are (`turn()`) and saved with their own recipe.
- **Problem:** the surveyor laid freight lines too steep when working backwards, because a climb that way is a descent for the train. **Fix:** `rev`.

**Saved games (`save.js`)**: named copies sit beside the automatic save. Loading first keeps a copy called "Before the last load".

## Tested
- 33 tests (`npm test`): track rules, joints, city rule, platforms, all 17 first-choice contracts and 51 random ones, both-ends building, saves, the New York network, and signals.
- All 17 contracts built and run to the last station in Chrome, three stars each. New York stage 1 played by mouse and keyboard to three stars; stages 2 to 4 are proved by test.
- Touch input and layouts at 952×427 and 427×952 (Pixel 9 Pro size).
- **Not tested by me:** a real phone, a real graphics card, or sound by ear. New York is the heaviest map, so check that one first on the Pixel.
