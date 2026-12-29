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

## Step 9. Version 0.5: towns that are planned, clean edges, retaining walls
Reported: chopped road textures, streets to nowhere, ugly mounds and channels beside houses, stations dropped on top of rivers and streets, rough tunnel ramps, and Undo throwing the camera about.

**Why the streets were chopped.** The old ground shader drew endless street grids and cut them off wherever a zone ended, corner by corner of the ground mesh. No street knew where it went.

**Town plan (`src/core/plan.js`, used by New York and Harbor City, ready for any map)**
- Every patch of land gets a label (district, park, station square or nothing). Labels are blurred and traced, and each outline becomes a street, so a district always ends at a proper road.
- Each district's grid is clipped to its outline. A loose end is pulled back to the last cross street. Towns are joined by country roads. A test checks both ends of every street.
- Strips too thin for a block go to the neighbour (`slim()`), so two streets never run side by side.
- Buildings, parked cars and street trees are placed from the plan, never by guesswork.
- The plan goes to the shader as one small picture of distances (2 units per dot). Distances stay sharp when enlarged, so street edges are clean at any zoom.
- **Problem:** the middle line of curved streets came out broken. **Fix:** store the distance with its sign (left or right of the middle). A line where the sign changes is exact; a line where the distance is smallest is not.

**Station squares.** Each station has its own square, turned with the street grid, and streets run round it. The grid of a district is lined up with its station. Newark moved west off the Passaic, Jersey City off the marsh edge. Test: every square is dry land.

**Earthworks (`src/render/earth.js`)**
- The land is never pushed up or down any more. An exact opening is cut along the line (a mask texture the ground shader reads) and filled with strips: bed, then banks or walls that end exactly on the land.
- `surf()` in `terrain.js` gives the height of the drawn triangles, not of the smooth surface. Without it, thin gaps show along the edge.
- The ground also needs the mask when it casts shadows (`customDepthMaterial`), or every cutting lies in the shade of land that is no longer there.
- Where two lines run close, each strip stops halfway between them.
- **Banks** are cheap and wide. **Walls** are narrow and dearer (`COST.wall`). Walls are required in town blocks, quays and town parks, and wherever a bank would spill over a street. Saved with the piece: 10 is added to the track count.

**Tunnel mouths and bridge ends.** `headwall()` is cut to the exact shape of the cutting it stands in. Bridges start from a stone abutment. The old limit of 16 tunnel mouths is gone.

**Street crossings** (`streets()` in `track.js`): level crossing with gates; road bridge over a deep cutting; short rail bridge where a bank is high; otherwise a closed street end with barriers.

**Undo** no longer turns or zooms. It only slides the view if the end of the line is off the screen (`Rig.glance`).

**Also fixed:** changing a joint or the track count in the New York network could forget which buildings the line had cleared, so they stood in the track.

**Surveyor:** crossing checks made it four times slower. Streets are now filed by map square, and slopes are tried roughly first. Harbor City and New York budgets were surveyed again; `save.js` clears old lines there once, because streets and stations moved. Opened stages stay open.

## Tested
- 39 tests (`npm test`): everything from 0.4, plus streets (both ends of every one), buildings, station squares, walls, banks and crossings on Harbor City and New York.
- All 17 first-choice contracts built and run in Chrome, three stars each. New York stage 1 played to three stars; stages 2 to 4 are proved by test.
- Undo: heading, tilt and distance measured before and after, unchanged in both modes.
- Layouts at 952×427 and 427×952 (Pixel 9 Pro size), with the new Banks / Walls button.
- New York's plan takes about 4 s to work out on a slow test machine without a graphics card. Harbor City offers 11 random maps (each needs a fresh survey; run `npm run maps` with a higher number for more).
- **Not tested by me:** a real phone, a real graphics card, or sound by ear.

---
# Step 10: New York five times larger, Open Country, gateways (0.6)

**Asked for:** tunnels under rivers anywhere, Jersey City to Midtown possible, a New York map 5 times larger and more accurate with taller Manhattan towers, real tunnel and bridge ends to link up with, ten famous towers, Penn Station with Madison Square Garden, Grand Central, Manhattan stations underground and smaller for the island, a second large map with few rules, a zoom slider, zoom speed settings, and a brick wall where a tunnel stops.

**Why Jersey City to Midtown could not be built.** Three causes: a tunnel had to be 12 units below the station before it reached the river, the map left under 1 km to do it in, and the map was squashed 18% north to south. Fixed by the new depth rule (`BUILD.TUBE`), the larger map, and the shafts of the Uptown Tubes as places to aim for.

**The map (`src/data/nyc.js`, `core/region.js`, `core/big.js`)**
- Shores from the New York borough boundaries and census tracts, New Jersey and upper Hudson shores from surveyed points. True in both directions, 27,000 x 19,200 units.
- Outlines, districts and street lines are worked out once. Exact heights, street pictures and buildings are made per tile of 512 units, the first time anyone asks. Every tile gives the same result in any order.
- Manhattan has its own street grid: 274 m between avenues, 80 m between streets.
- **Problem:** about 60 streets ended in nothing. **Fix:** `trim()` leads them on to the next street or cuts them back.

**Drawing (`render/bigland.js`, `render/marks.js`)**
- The whole land is always there in a coarse form. Within about 1.5 km of the camera it is replaced tile by tile. A small picture tells the coarse land which tiles to leave out.
- Tall buildings are drawn up to 15 km away, so the skyline is there from New Jersey.
- Track is built in slices of about 1 km near the camera, and only changed slices are rebuilt.
- The opening cut for the railway (`earth.js`) is a window that follows the camera.
- **Problem:** land and water flickered from high up. **Fix:** the camera's near limit grows with distance.

**The surveyor** got lost on long routes and took up to three minutes. Fixes: long pieces while the goal is far, a penalty for running past the platform, streets looked up in small squares, and several short searches with different patience (`plans()` in `auto.js`). Most stretches now take under 2 seconds.

**Signals.** The new gateways showed two faults that were already there. Two freight trains could touch where two tracks meet a stretch with three. A short stretch of double track could trap two trains on a single line. Trains now wait back from the place where the tracks move over, and a gateway has as many tracks as the lines that meet there.

**Tunnel ends** are a brick wall with a buffer, underground stations too.

**Saves:** New York lines and stars are cleared once, because the map changed. Opened stages stay open. Open Country has its own save.

## Tested
- 47 tests (`npm test`). New ones: true distances, ten places that must be land or water, gateways, landmarks, a tunnel under five different stretches of water, Jersey City to Penn Station laid piece by piece, Open Country services.
- Jersey City to Penn Station also laid in Chrome through the game's own buttons: three lines, six pieces.
- All four stages three stars with the surveyor's network. All 17 contracts in Chrome.
- An old 0.5 save loads, and lines are kept after a reload.
- Layouts at 952x427, 427x952, 1280 and 1400 wide.
- New York takes about 6 s to work out on a slow test machine.
- **Not tested by me:** a real phone, a real graphics card, or sound by ear.

---
# Step 11: Long Island, stadiums, LaGuardia, your own trains (0.7)

**Asked for:** no orange line in the cab, no water or odd walls in tunnels, a countdown while a train waits, a say in how many trains run and of what type, train runs between any two stations on the same tracks, laying from either end of any station, a turn control above the zoom slider, tap a station to centre it, a slower button, a clear way to start a tunnel, Long Island with Woodside and Port Washington, three stadiums with stations, and LaGuardia with moving planes.

**Causes and fixes**
- **Orange line in the cab.** The coloured map lines depend on how far away the view is, and that distance stayed large when a train was tapped from the map. Now they are off in the cab.
- **Walls in tunnels.** Every tile of land has a skirt that hides gaps between coarse and fine land. They hung 7 units down, right into the bore. They are 1.8 now, foundations stop above the tunnels, and in a tunnel the land is drawn only through the exit.
- **Water in tunnels.** One flat sheet of water lay under the whole map, land included. It is now drawn only where there is water.
- **Stretched bricks.** The courses followed the points of the arch, not its length, and bent where a tunnel widened.
- **Could not lay from Penn Station after a run.** The rules allowed it. In a window about 1100 wide the Lay button was off the screen, and the ends of a used station were drawn as small white dots, like joints. The tray now wraps, and station ends are always green.
- **Streets through station squares.** Roads round a district ran straight across Woodside, Oak Point and two stadiums. They now stop at the square and go on from the other side.
- **Yankee Stadium station** first stood with a corner in the Harlem River, so it was moved about 100 m inland.

**New files:** `core/fleet.js` (types of train), `trains.js` (own runs, the Trains window, countdown), `render/places.js` (airport, planes, parked cars).

**Saves:** 0.6 saves load. New stations come after all the old ones, so their numbers stay the same. Budgets of the first four stages are never lower than in 0.6.

## Tested
- 55 tests (`npm test`). New ones: a 0.6 network loads, the new places are where they should be, the airfield rule, all six types of train on shared track, the countdown against the real wait, looking ahead changes nothing, no street across a square.
- All six stages three stars with the surveyor's network, and all 17 contracts in Chrome.
- In Chrome with a real mouse: Penn Station both ends after a run at 1100 wide, own runs added between two stations, train type changed, station tapped from high up, turn control, slower and faster.
- Cab rides down under the Hudson and the East River and out again: no walls, water or lines.
- Layouts at 952x427, 427x952, 1000, 1100 and 1280 wide.
- **Not tested by me:** a real phone, a real graphics card, or sound by ear.

## 0.7.1
**Reported:** a run from Penn Station to Grand Central was added, but no more runs from Grand Central could be.
- **Cause:** only stations a train can reach without turning round were listed, and nothing said why the rest were missing. The usual line to Penn Station and the short way to Grand Central both use the east end of Penn, so Newark was not offered. After adding a run, the button for the next one was also scrolled out of sight.
- **Fix:** stations that cannot be reached are listed in grey. The form says which end of which station has no track, or where a train would have to turn round, and Show me goes there. The button is always at the bottom of the window, and the next run starts from where the last one ended.

## 0.7.2
**Reported:** a line could be ended at Secaucus but not carried on from there, and finished lines were hard to select.
- **Cause 1:** a line may join any station, but only the stations of the current stage had green dots. In the first stages that left out Secaucus and Grand Central. **Fix:** every station and gateway can be tapped in every stage, and a Go on from button appears when a line arrives.
- **Cause 2:** only the small white joints reacted, and a line made of a single piece has none. **Fix:** tap anywhere on a line, from any height. It lights up, with buttons to change its tracks, change its joints or remove it.
- From high up, tapping a dot now centres the station. Before, it could start a line by accident.

---
# Step 12: Big junctions, redo, branches (0.8)

**Asked for:** major stations that take any number of lines and trains, redo, an easier way to branch (and to get back to the joint after an undo), changing the number of tracks on track already laid, and a view that keeps its distance from piece to piece.

- **Junctions** (Penn Station, Grand Central, Secaucus, Woodside: `hub: true` in `core/region.js`, sizes in `HUB` in `core/config.js`). Eight tracks instead of four, six with platforms. Each service gets the least busy platform on its side. Trains can turn round there, so any line reaches any other. The tracks spread out over 80 units before the station, with a crossover outside that.
- **Signals at junctions** compare the real rails: two trains wait for each other only where their ways come closer than 3.7 units.
- **Platforms used from both ends** are always measured from the same end (`note` and `flip` in `core/sim.js`), so a train that has turned round is still seen by the others.
- **Measured:** four services with 20 trains an hour each way through Penn. Before, 97 of 160 ran and the worst service was 19 minutes late. Now 152 of 160, and at most 5 minutes late.
- **Problem found on the way:** two lines from the same bridge could cross near the end of one of them, and trains brushed past each other by Yankee Stadium. Lines may now only touch where they really meet.
- **Redo**, and undo that brings back the joint or line you were working on (`shot`, `back` in `netmode.js`).
- **Branches:** the buttons name the place each way leads to, and Other way turns a new line round before its first piece.
- **Tracks:** the whole line from its own panel, or one span on either side of a joint.
- **View:** laying a piece, starting a line or going on from a station keeps the distance.
- 59 tests (`npm test`). New ones: turning round without a jump, 120 trains an hour through Penn without touching, no two lines too close.

---
# Step 13: The Road North, brick bridges (0.9)

**Asked for:** a map as large as the open one, from a residential village to Santa's North Pole in the far corner, with villages in valleys, stops higher up and a steep last climb. A flat platform at the North Pole, always above ground, no people and no elves. The downloaded train in the game. Brick arch bridges as an option anywhere, not the default.

- **The North Pole** is our own design. The pictures that were sent show a film, so they were used for the mood only (night, warm lights, a big tree) and nothing was copied.
- **The downloaded train** is tagged CC BY 4.0 by its uploader, but it looks taken from a commercial game. It is therefore used on Eric's computer only: `local/my-train.js`, kept out of git with `DOWNLOADS/`. The public game shows its own blue and gold night express.
- **The climb:** Snowfoot to the North Pole rises 312 units (280 m). The surveyor's line is 10.6 km long and never steeper than 3.0 %. The limit is 4 %.
- **Villages without town blocks:** the first version had small town centres. The rule for towns then put stations under the street, so Maple Hollow had a tiled underground platform. Now there are only houses, and every stop is at ground level.

**Problems and fixes**
- A line with walls, or now brick, lost the cost of its last piece when a saved game was loaded: the code for walls was read as a number of tracks. This was already wrong in 0.8 for walls. Fixed in `load` in `core/net.js`, with a test.
- New York and Open Country would not open, because an empty village counted as a village. Found by opening all large maps one after the other. Fixed, with a test.
- The road planner ran out of memory on this map: rounding made its shortest-way search go in circles. It now uses finer numbers on this map. The others keep theirs, so their roads stay where they were.
- Everything on the dark side was black at night. Buildings, trains and brick bridges now have a little warm light of their own.
- On a phone held upright the whole line did not fit. The camera may now pull back further.

**Tested**
- 63 tests (`npm test`). New ones: the climb, every stop above ground, five winter services without a stall and no track through a village building, brick only when chosen.
- In Chrome: all three large maps one after the other, brick bridges by day and by night and on a small map, the train of the public game and the one on this computer, cab view up to the square, layouts at 1300 x 760, 952 x 427 and 427 x 952.
- **Not tested by me:** a real phone, a real graphics card, or sound by ear.
