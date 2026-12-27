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

Stars: arrive, meet the goal, stay in budget. Over budget is allowed, it just costs a star.

## Physics (real units, `src/core/physics.js`)
- Pull = lesser of tractive effort and power / speed.
- Resistance = 0.4% rolling + slope + 0.7 / radius in metres for curves + air drag.
- Curve speed = 4.47 × √radius (km/h, m). This is close to real practice.
- Each car feels the slope and curve under itself, so a train can carry speed over a short steep bit. That is why "heavier than the safe load" can still make it.

## Scale
The world is a relief model: 1 unit = 10 m across and 4 m up, so hills look 2.5× taller than they are. Trains are drawn about 10× oversize. All numbers shown are real units. Change this only in `config.js`.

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

## Tunnels and the camera
Entering a tunnel switches to the cab. Coming out returns to the view you had, as soon as the hill no longer hides the train. Changing camera inside the tunnel cancels that and keeps your choice.

## Next ideas, roughly in order of value
1. MTA-style local, a natural fit for Harbor City: 3 or 4 stops along the way; short platforms, quick starts, tight curves allowed.
2. Stops and switches: serve a mine or a village on the way.
3. Another land: coast and islands, or desert canyon.
4. Double-heading: a second engine for the hill.
