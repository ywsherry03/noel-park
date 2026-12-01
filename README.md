# Noël Park

[Play Noël Park in your browser](https://noel-starlight-park.ywsherrywang03.chatgpt.site)

Explore a snowy 3D Christmas park on foot. Pick a carousel horse, ride the gentle Sunset Coaster, ring the bell for a flying reindeer sleigh, or watch the snowfall from the Ferris wheel. Foxes and hares wander between the paths and the forest.

## Controls

| Action | Control |
| --- | --- |
| Walk | WASD or arrow keys |
| Look around | Drag the view |
| Board a nearby ride or ring the sleigh bell | E |
| Leave a ride | Esc |
| Open the park map | M |

Switch between day, dusk, and night in the park. Select **Music** to pause or resume the three instrumental carols.

## Run locally

From the repository root, run:

```sh
python3 -m http.server 8000 --directory dist
```

Open <http://localhost:8000> in a WebGL-enabled browser. The game uses vanilla JavaScript and WebGL. All images and music are bundled in `dist/`.
