# TrainTracks

Lay a railway from town to town across 3D land, build the train, then see if it makes it.

**Play online:** https://leiser1234.github.io/traintrack/

**Play on this computer:** double-click `index.html`. No server, install or internet needed.

## Controls

| | Mouse and keyboard | Touch |
|---|---|---|
| Try a piece | Point at a glowing end, or Left / Right | Tap a glowing end |
| Lay it | Click, or Space | Tap it again, or Lay |
| Slope up or down | Up / Down | ▲ ▼ |
| Ground, elevated or tunnel | G / V / T | The three buttons in the tray |
| Hold level | B | Level |
| Banks or retaining walls | W | Banks / Walls button |
| Steel or brick bridges | R | Steel / Brick button |
| Undo / redo | Z / Y (or Ctrl+Z / Ctrl+Shift+Z) | The two arrows |
| Move, turn, zoom the view | Drag, right-drag, wheel | One finger, two fingers |
| Zoom | Slider on the left | Slider on the left |
| Turn and tilt the view | Drag the cube above the slider, or click it for an eighth turn | The same |
| Go to a station from high up | Click the station: the view centres on it, then zoom in | The same |
| How fast pinch and wheel zoom | Menu, Settings | Menu, Settings |
| Lay from the other station (the two ends can meet anywhere) | X | ⇄ button |
| End of track / whole map | F / O | Buttons on the right |
| Adjust a joint you already laid | Click a white joint, on the line or in the side view (or J) | Tap it |
| Change its height | Drag it in the side view, or Up / Down | Drag it, or ▲ ▼ |
| Next joint / same slope both sides / finish | Left and Right / E / Esc | ◀ ▶ / Even out / Done |

The light bulb asks the surveyor for the next piece on a working route.

**To start a tunnel**, press Tunnel, then lay. The line goes down a ramp, and signs show where the tunnel starts and ends. Press Ground to come up again.

**When a line is finished** you can also run any other kind of train on it, just for the ride. Stars count only with the contract's own train.

**In a city** the line runs over the street or under it. Press Elevated or Tunnel, then lay. Ramps through town blocks always get retaining walls. Elsewhere you choose: sloping banks are cheap but wide, walls are narrow but cost more.

## The New York network

One railway from Newark to Stamford and out to Port Washington, in six stages. The seventh, **Free building**, is always open: all of New York and Long Island with no budget and no goals. Every stage uses the track you already have. The map is 60 km across, drawn from the real shorelines, with trains, houses and blocks close to true size.

- **Gateways** are the real tunnels and bridges: the Uptown Tubes, North River and East River tunnels, and the Dock, Hackensack, Portal, Hell Gate, Harlem River and Pelham Bay bridges. A service has to link up with the ones on its way, the same as with stations.
- **Under a river:** press Tunnel. The line starts down in time for a deep station or shaft ahead. From 7 m below the water it may cross any river, anywhere. The label on each piece says how far there is to go.
- **Length** (1×, 2×, 4×, 8×) makes every piece longer, and every curve as much wider.
- Penn Station, Grand Central and Harlem lie below the street, and track in Manhattan runs above or below the street, never in it.

- Tap a green dot at a station to start a line. Lay one, two or three tracks side by side.
- When a line reaches a station, **Go on from** starts the next one at the other end.
- Tap anywhere on a finished line to change its tracks, change its joints or remove it.
- Tap a white joint to branch off, change its height, or change the number of tracks before or after it. The branch buttons say where each way leads. **Other way** turns a new line round before you lay its first piece.
- You can start at either end of any station, or at both and meet in the middle.
- The light bulb lays a whole stretch for you.
- **Trains** decides what runs. Each line there sends that many trains an hour from both ends. Change the type of train, the number of cars and the first departure. **Add a train run** sends trains of any type between any two joined stations, on the tracks you already have. Stations a train cannot get to are greyed out, with the reason and a **Show me** button that takes you to the place to lay track. Penn Station, Grand Central, Secaucus and Woodside are major junctions: eight tracks, and trains can turn round there to reach any line that is joined. At other stations trains only run through.
- Six types of train: local, high speed, steam passenger, diesel passenger, container freight, steam freight.
- While the day runs, **Add a train** sends one more. − and + make time run slower or faster. A train that has to wait shows how long it still has to wait.
- Then start the day and watch, follow a train, or skip to the result.
- Yankee Stadium, Citi Field and MetLife Stadium stand at their real places, each with a station. So does LaGuardia, with planes landing, taxiing and taking off. Track may pass under the airfield, not over it.
- Stars: every service runs; all goals met with trains under 4 minutes late on average; built within budget.

## Open Country

A second map as large as New York, for trying things out. Ten towns, two freight yards, wide rivers and a lake. No gateways, no budget, no goals. Every town takes track below, at or above ground, and any service can run as soon as its own stations are joined.

## The Road North

A winter night on a third large map. The line starts in Maple Hollow in the south west, crosses a river, and goes through villages in the valleys and two stops high up, Lark Ridge and Ravenscar. From Snowfoot it climbs 280 m to the North Pole, more than on any other stretch.

- The North Pole is a village of our own design: a six-sided square with a great lit tree, a toy workshop, a reindeer barn, a letter office and more. The stop is one flat floor, level with the rails, always above ground.
- Five services, among them the **Christmas Express** along the whole line. No budget and no goals. Every stop can be reached at ground level.
- The Christmas Express can run on the other large maps too: choose it under Trains.

## Brick bridges

Bridges are steel unless you choose otherwise. Press **Steel** in the tray (or R) to make the next ones brick arches, on any map. To change a finished bridge, tap the line or a joint. Brick costs a quarter more. Their lights come on at night.

## Saving

The game saves itself in the browser as you play. **Saved games** (disk button) keeps named copies, and can save everything to a file or open one. A file is the way to move your game to another computer or phone.

## A train model of your own (only on your computer)

If the file `local/my-train.js` is there, the Christmas Express uses the model in it. The folders `local` and `DOWNLOADS` are in `.gitignore`, so they are never uploaded. Without that file the game shows its own night train.

## Working on it

```
npm install
npm test          core rules, signals, and proof that every contract and stage can earn 3 stars
npm run build     rebuilds dist/traintracks.js, which index.html loads
npm run dev       live build at http://localhost:8123
npm run net       lays the New York network, runs all stages, rewrites src/core/netbudget.js and tests/refnet.json
npm run maps      surveys every land again and rewrites src/core/maps.js (a few minutes)
```

After any change in `src/`, run `npm run build` or the game will not change.

- `docs/DESIGN.md`: the rules, numbers and why the track set is what it is
- `docs/BUILD_LOG.md`: each step, each problem found, and its fix
- `docs/ANDROID.md`: how to turn this into the Pixel app
