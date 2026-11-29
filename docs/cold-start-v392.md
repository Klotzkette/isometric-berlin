# Cold start in 1.0.272

## What changed

The block city used to compare the 88 source cells of two parliamentary interiors with building footprints across Berlin. The viewer now calculates each footprint’s bounds once and runs the original intersection test on the remaining candidates. The complete source inventory contains 29,818 buildings. Nine possible neighbouring buildings and 35 cell–footprint pairs remain for the exact test at these two sites. The waterfront openings use the same bounds check with their own intersection rule.

The block generator keeps consecutive building columns with identical coordinates along the other axis, heights and class in double-precision runs. This intermediate storage is released once the corresponding building or facade pass finishes. The rendered instance transforms, paint and draw order still come from the original columns.

The shared viewer entry no longer imports the standalone Drawn constructor with its 78 Alt-Mitte geometry packets. A Drawn start requests the complete original packets through its existing loader. The standalone synchronous constructor still includes its original data. When a server answers a street-data range request with a whole-file response, the reader continues on that response and releases it after the required frames have been read.

The viewer can read the number of bytes occupied by an installed U-Bahn access mask from the active access object. This lets it load the station entrance data when the access builder first needs it. Repeated facade checks can reuse a verified result for the privately fetched and recursively frozen building list. Mutable building inputs still go through the full checks.

The ground-opening pass first checks the triangle’s horizontal extent. Only triangles near an opening need all their vertex attributes. The original clipping algorithm calculates the resulting edges. Two measured street meshes containing 670,599 index entries took 23 ms instead of 191 ms to check at Nordbahnhof. For two parliamentary and waterfront openings, clipping took 58 ms instead of 208 ms. All resulting positions, colours and indices, groups and draw ranges matched version 1.0.271 across four alternating pairs.

For the first frame and later camera movement, the renderer can skip offscreen groups of block buildings, railway equipment, walls and architectural fittings. When a view cuts across many block-city rows, it skips the largest invisible gaps first. It submits the remaining instances in their original order in at most sixteen calls for the building layer. Bridges, quay walls and monuments use the corresponding check on triangle groups. Materials with unrecognised shader changes retain their original draw path.

## Full block geometry

An isolated comparison ran the mobile block generator under the same JavaScriptCore CPU profiler on all shipped core data. It includes model construction and excludes browser, network and GPU startup.

| Measurement | 1.0.271 | 1.0.272 |
| --- | ---: | ---: |
| Model construction | 67.00 s | 24.12 s |
| Column-processing stage | 50.02 s | 8.71 s |
| Instance count | 2,364,185 | 2,364,185 |
| Renderable objects | 437 | 437 |
| Geometry and instance buffer bytes | 232,347,467 | 232,347,467 |

The output digest covering the measured model names, transforms and buffers was identical, `3eab50ec60d6e3ff2ef175a5f09b90846b7c0fb3a8e7362eb046766434d69b1e`. The new scratch representation held 422,456 accepted columns in 121,780 runs using 5,898,240 allocated bytes. Its mobile west-facade subset used another 393,216 bytes.

## Browser cold starts

The complete packaged releases ran from a local HTTP server in fresh browsers with software graphics. The timer starts at navigation and stops after the first 3D frame has been presented, the selected landmark is in focus and the camera controls are available. The opening landmark was the Brandenburger Tor. These WebKit runs used the iPhone 16 device profile and a 530 × 889 pixel drawing buffer.

| First controllable view | 1.0.271 | 1.0.272 |
| --- | ---: | ---: |
| Day, mobile WebKit | 62.65 s | 51.40 s |
| Block city, mobile WebKit | 182.49 s | 70.40 s |
| Day, desktop Chromium (1100 × 760) | 48.97 s | 38.88 s |

An earlier cold reference run took 71.71 seconds in Day. Browser scheduling and machine load affect individual timings. The first block view fetched 357 resources totalling 148,682,958 decoded bytes, down from 432 resources and 162,905,545 decoded bytes. Both versions uploaded 90,453,460 bytes in 472 GPU buffer allocations. The entire staged Pages site is 993,383,511 bytes, an increase of 1,307 bytes.

The first Day frame submitted 4,613,341 triangles compared with 5,876,973, with all 218,423 lines in both images. The block buildings alone submitted 1,754,112 triangles compared with 5,336,976. Both full block images and both isolated block-city images matched pixel for pixel. The Day captures taken at different times varied at six pixels on a working traffic light. Switching the new filters on and off in the same scene produced identical pixels in both visual families at the opening camera, the reverse view and a central panorama.

Across the packaged model, images and non-script data in `mesh`, `dzi` and `assets`, all 6,432 files matched the previous release byte for byte (518,043,015 bytes).

The sampled WebKit content-process peak in these runs changed from 4,796,304 to 4,049,984 KiB in the block city and from 3,553,300 to 3,995,904 KiB in Day. These figures include the software rendering process on the test host. Physical iPhone measurements require an on-device run.

## Interrupted startup and camera changes

A WebKit test forced a WebGL context loss while the opening map data was loading. It sent the page to the background, restored the GPU context there and returned the page to the foreground. Construction stayed paused in the background, then completed with the original scene, camera and viewer runtime. Four quick selections moved the camera from the gate to the Reichstag, the Siegessäule, the Reichstag again and back to the gate with the same runtime.
