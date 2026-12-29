# Design

## The idea in one line
Laying track is a string of small bets: every piece shows at once what it costs and what it does to your goal.

## The track box: 9 pieces, one tap each

| Piece | Length | Radius | Turn | Good for |
|---|---|---|---|---|
| Short straight | 0.4 km | | | Fine placement |
| Medium straight | 0.8 km | | | |
| Long straight | 1.6 km | | | Cheap distance |
| Tight curve (L, R) | 0.47 km | 0.9 km | 30° | Steam only, 134 km/h limit |
| Medium curve (L, R) | 0.87 km | 2.0 km | 25° | Steam; slows high-speed to 200 km/h |
| Broad curve (L, R) | 1.41 km | 4.5 km | 18° | High-speed at 300 km/h |

Why these and not more:
- Broad curves are long and tight curves are short, so all nine ends land in different places on screen. The player points at a place, not at a menu.
- Bridge and tunnel are **not** separate pieces. Any piece becomes one when its height calls for it: 5 units above ground is a bridge, 10 below is a tunnel. That avoids three copies of every shape.
- **Level** is the bridge button in practice. It holds height, so dips become bridges and hills become tunnels.
- **Fit** follows the land, picking the cheapest sensible slope. The arrows override it in 0.5% steps.
- Near the station a gold **Join** piece appears and works out its own two curves. Lining up by hand was the fiddly, boring part.

## Adjusting joints
- Every joint shows as a white dot on the line and in the side view. Pick it in either place.
- Changing a joint moves **only that joint**. All others keep their height, and the pieces either side take up the new slopes. That makes a change easy to predict.
- **Even out** sets the same slope before and after a joint, the most common fix. **Lift from here** removes everything after it.
- For freight, an amber arrow in the side view marks the climb that limits the load, so you know which joint to work on.
- Undo steps back through laying, adjusting and lifting alike.

Things deliberately left out: free-hand drawing (no decisions), piece counts or inventory (budget already does that job), undo cost.

## What the player sees while building
1. The goal number for this train: heaviest safe load, or trip time. Always first, always live.
2. Spent against budget.
3. Length, total climb, steepest, tightest, bridge and tunnel length.
4. Side view of the line, with the land still ahead.
5. On the piece itself: slope, price, bridge or tunnel length, and any harm to the goal.

Green piece: fine. Amber: puts the goal or budget at risk. A piece the train cannot use is not offered.

## Trains

| | Limits while laying | What decides success |
|---|---|---|
| Steam freight | 4% slope | Tonnes: the worst train-length of climb plus curve drag |
| Steam passenger | 4% slope | Passengers and time |
| High-speed | 3.5% slope, 1.8 km radius | Time: curve speed limits, braking and acceleration |
| Local | 5% slope, any curve | Serving every stop, then time |

Stars: arrive, meet the goal, stay in budget. Over budget is allowed, it just costs a star.

## Physics (real units, `src/core/physics.js`)
- Pull = lesser of tractive effort and power / speed.
- Resistance = 0.4% rolling + slope + 0.7 / radius in metres for curves + air drag.
- Curve speed = 4.47 × √radius (km/h, m). This is close to real practice.
- Each car feels the slope and curve under itself, so a train can carry speed over a short steep bit. That is why "heavier than the safe load" can still make it.

## Scale
The world is a relief model: 1 unit = 10 m across and 4 m up, so hills look 2.5× taller than they are. Trains are drawn about 10× oversize. All numbers shown are real units. Change this only in `config.js`.

New York and Open Country use 1 unit = 2.25 m across and 0.9 m up (`terrain.scale`), so trains, houses and city blocks are close to their real size and the cities have room for real slopes. A 3% climb gains 27 m in every km.

## Lands

| Land | Level | Distance | What makes it hard |
|---|---|---|---|
| Willow Valley | Easy | 20 to 24 km | Two rivers, two lines of hills with gaps |
| Granite Pass | Medium | 20 km | Gorge, one winding pass, then a last ridge |
| Harbor City | Hard | 25 km | Suburbs, a wide river, then streets, blocks and towers |
| Twin Ranges | Expert | 30 to 33 km | Two mountain walls, three river crossings |

### City rules
- Track at ground level clears any building in its way and pays for it once ($0.5M for a house, up to $5M for a block).
- A line 2.5 units above the roof passes over. A tunnel (8 units down here, 10 elsewhere) passes under. Both leave buildings standing.
- Towers and the road bridges cannot be moved.
- Surface track in city streets costs extra, so it is not always the cheap answer.
- The grid lines up with both stations, and every third street is a wide boulevard, so there is always a clean way in.

**New random map** draws from 91 seeds the surveyor (`planner.js`) has solved with the same nine pieces. Budgets are 1.2× its cost, and time limits 1.1× its time.

### Banks and walls
| | Banks | Walls |
|---|---|---|
| Looks like | Grass slopes, wider the deeper you go | A narrow stone-lined passage with railings |
| Cost | Cheap earthwork | About $1.2M more per km for every 4 m of height or depth |
| Clears | More houses and trees | Little beyond the track itself |
| Where | Anywhere outside town blocks | Anywhere. Required in town blocks, quays and town parks, and beside streets |

- One button in the tray sets the choice for the next pieces. At a joint, "Use walls" or "Use banks" changes the two pieces that meet there. The rails do not move.
- Streets the line crosses get gates, a road bridge, a rail bridge or a closed end, whichever suits the height.

### Town plans
- Streets always lead somewhere. Districts end at a road, parks have a road round them, and towns are joined by country roads.
- Every station stands in its own square, in line with the streets around it.
- A new real-world map needs shorelines, district outlines with a street angle, parks and stations. `plan.js` does the rest.

## The local and its stops
Runs in Willow Valley (3 stops) and Harbor City (4 stops).
- Each stop has a ring, 550 m in reach. The line serves it when a platform fits inside: 620 m long, no steeper than 1.5%, no curve tighter than the broad piece, not across a tunnel mouth, and with no tower beside it.
- The game picks the best spot in the ring by itself. The piece label says "Serves Maple Grove", or why a platform will not fit, before you lay the piece.
- A platform costs $2M at street level, $5M elevated, $9M underground, plus any buildings beside it.
- The train is quick and climbs well, so speed is rarely the problem. The challenge is weaving between stops while arriving at each one straight and level.
- Every halt is 30 seconds. An edge pointer shows the next stop when it is off screen.
- Stops off to one side in turn stop the straight line across being the answer. In the city they sit on the boulevards.
- All stops are needed for the second star. The line can still open with stops missed.

## Tunnels and the camera
Entering a tunnel switches to the cab. Coming out returns to the view you had, as soon as the hill no longer hides the train. Changing camera inside the tunnel cancels that and keeps your choice.

From inside a tunnel the land is not drawn at all, except through the way out ahead (`holeAt` in `core/track.js`, `World.draw`). So nothing above can hang down into the bore.

## The New York network
Six stages on one shared railway (`src/core/services.js`): Newark Local, Bronx Local, Northeast Corridor, Harbor Freight, Port Washington Line, then Yankee Stadium and the Meadowlands together. A seventh stage, Free building, has no goals and is always open. Goals are places or tonnes an hour, both ways together. The opening timetable is set below the goals, so the player has to run more trains, and that is what makes single track fail.

| Tracks | Who uses what | Cost |
|---|---|---|
| 1 | One direction at a time | ×1 |
| 2 | One each way, right-hand running | ×1.6 |
| 3 | Passenger trains outside, freight in the middle, either way | ×2.1 |

A rush hour is 60 counted minutes after a warm-up. "Late" is compared with the same trip on an empty railway.

### Who decides what runs
- The player does, in the Trains window. A service is a list of stops, a type of train, trains an hour, cars and a first departure. The game only supplies the opening numbers.
- The player's own runs (`src/trains.js`) go between any two stations that a train can reach without turning round. They share the track and the signals but do not count towards stars. They are saved with the network.
- The types are in `src/core/fleet.js`. A goal service keeps carrying people, or goods. Every train fits a 140-unit platform track.
- The countdown of a waiting train is not a guess: `Sim.ahead()` runs the same railway ahead until that train moves, then puts everything back.

### Stadiums and the airport
- `arenas` and `field` in `src/core/region.js` hold the places. LaGuardia is laid out in the frame of runway 4/22 and joined to the shore field, so the ends of its runways reach into the bay.
- `terrain.keep()` marks ground that takes tunnels only.
- Six planes fly a fixed round (`render/places.js`): in over the bay, land, taxi, wait at the gate, taxi, take off.

### Major junctions
- Four stations have eight tracks: two to run through, six with platforms. Any number of lines can join at either end.
- A train that has to go back the way it came stops, waits 45 seconds, and leaves from the same platform.
- The limit is then the track outside. Lines that share one pair of tracks still share it.

### Gateways
- Each end of a real tunnel or bridge is a small station without platforms: 90 m of straight track at a set height that lines join from either side.
- A tunnel shaft lies 8.7 units down, deep enough to go straight under the river. A bridge end stands high enough to clear the streets and the water.
- They sit in each service's list of stops, so a line has to pass through them, but trains do not halt.
- After joining one, the next line starts by itself on the other side.

### Under water
A tunnel may cross any river, on every map, once its rails are 7.2 units below the water (6.5 m in New York). Real river tunnels lie in the river bed just like this. The old rule asked for the full depth below the bed, a 12-unit drop right after Jersey City, and there was no room for it.

### Open Country
The same rules with the limits taken off: `free: true` on the stage, three levels at each town, towers still in the way. It is the place to try a crossing before paying for it in New York.

### Brick arch bridges
- One bit in a piece (`EDGE.brick` in `core/config.js`), next to the one for walls. A save stores tracks + 10 for walls + 20 for brick, so old saves read the same.
- Steel is the default. The choice in the tray starts at steel on every visit to a map.
- `render/viaduct.js` draws piers down to the ground, arches between them with stone edges, and a row of lights along each arch.

### The Road North
- `core/north.js` holds the places with their heights. The land between is worked out from them, with ranges on top and one long spur up to the North Pole. Villages have houses only, no town blocks, so the line can stay on the ground.
- `core/village.js` is the plan of the North Pole village, and `render/pole.js` draws it. It is an original design. All its buildings are solid: track cannot be laid through them.
- `render/winter.js` puts snow on whatever faces the sky, lights the windows, and draws all small lights in one call. Other maps are not affected.
- No people wait at the stops here, and there are none in the village.

## Next ideas, roughly in order of value
1. Stops and switches: serve a mine or a village on the way.
2. Another land: coast and islands, or desert canyon.
3. Double-heading: a second engine for the hill.
