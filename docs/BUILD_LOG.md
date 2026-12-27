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

## Tested
- 19 core tests: joins, curves, station join, limits, self-crossing, save and restore, load, stalling, curve speed, joints, city rules, all 12 first-choice contracts and 36 random ones.
- All 12 contracts built and run to the last station in Chrome.
- Real mouse, keyboard and touch input, including dragging joints in the side view; layouts at 952×427 and 427×952 (Pixel 9 Pro size).
- **Not tested by me:** a real phone, a real graphics card, or sound by ear.
- `index.html` loads its files with `?v=0.2.0`. Change that number with each release, or browsers may keep the old game for a while.
