# Rotating globe · A Three.js connection study

A cloud of geographic points outlines the continents. Markers and moving dots draw the eye to relationships between locations. Turn off the points or pause the rotation in the control panel to see which layer conveys the shape of the world and which conveys a connection.

<img width="844" alt="Archived globe preview with markers" src="https://github.com/thechenyuzhang/rotating-globe/assets/22360911/1c88ad39-9eb5-4f87-aa24-a323d3928e5d">

## Run and explore

From this directory, run `python3 -m http.server 8000 --bind 127.0.0.1` and open [the viewer](http://127.0.0.1:8000/). A WebGL browser and access to the CDN scripts in [index.html](index.html) are required. There is no package build step.

1. Open **Display** and hide the markers, then restore them. Compare the country positions with the point grid.
2. Switch off **rotateGlobe** under **Animations** and use orbit controls to inspect the scene. This flag controls the globe itself. The moving dots have their own animation.
3. Change the dot size under **Sizes** to see how quickly individual points merge at the current zoom level.

## From data to movement

[The data scripts](assets/data/) populate the scene before the load event. [Setup](scripts/index.js) attaches the point cloud, markers and lines to a common rotating group. The shader uses a black base texel because the archive has no Earth texture. The connections are bundled examples without a live traffic feed.

Run `node check-rotation.cjs` to replay one second at 30, 60 and 120 frames per second. All three should turn by 0.15 radians. A single frame can advance at most 100 ms after a tab resumes. This check stubs the renderer, so inspect shader compatibility in a browser separately.
