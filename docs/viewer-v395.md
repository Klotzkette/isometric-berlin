# Appearance and loading in 1.0.275

Ordinary facade windows now use a subtle vertical change in the existing glass colour. All 56,060 modeled window placements across 1,561 building parts match the preceding release. Their complete instance matrices were compared byte for byte. The glass finish uses the material on the original 24 vertices. Its eight triangles, frame outline and source colours are identical to the preceding release. This preserves the comparison that lets a detailed ministry or university facade replace its generic source windows. The finish adds no textures or draw calls. Paving and grass retain the original broad variation. Fine grain fades when it becomes too small for a screen pixel. Chromium and WebKit tests compared 28 material and zoom combinations with a reference rendered at 144 samples per pixel.

## Building the city

The complete 29,818-prism construction produced the same 213,746,048 bytes of rendering buffers for the 15 measured batches in both versions. This includes the order, colours and coordinates of 1,738,584 facade-line vertices. During construction the viewer writes the two endpoints and their dash spacing together. In two opening batches of 160 and 420 buildings, separate JavaScriptCore processes produced identical output. Elapsed time fell from 166 to 150 ms and from 619 to 401 ms, respectively. Peak process memory stayed within 2 MiB in both comparisons. A single diagnostic process constructing all 29,818 buildings at once reserved about 326 MB more process memory with the new code. Its geometry buffers had the same byte count. The browser builds progressively in batches. The route planner can address the eight Neue Nationalgalerie collision polygons directly. It previously searched 122,853 obstacle references in 41,075 cells. Across all 123 terrain bridge clusters the occupied row intervals reproduce the original visitation order. Their temporary typed arrays occupy 64,317 bytes, down from 7,730,622 bytes.

Exact vertex indexing uses smaller lookup tables when the input fits in 16 bits. XYZ lines and XYZ/RGB surfaces use all the original bits in the duplicate check. Packed meshes preserve UV seams, colour differences, signed zero and the 16-bit index boundary. The shared architectural kit transforms the eight distinct corners of each box and writes all 24 face vertices in their original order. Architectural ink reuses the identifiers of already welded corners while retaining Three’s face-angle test. All 252,528 bytes of ordered ink lines matched on a separate 420-building sample.

The Europacity planner reuses horizontal obstruction checks across floors of the same facade. The complete 91,736 drawn fittings and the 48,473 desktop and 35,658 mobile block fittings matched in three independent comparisons. For the drawn plan, seven alternating JavaScriptCore runs reduced median construction time from 224 to 76 milliseconds.

Surveyed source fields and the bridge and landmark meshes use compressed byte planes. Verification reconstructs the original property order, data types and bytes. Source download and decoding can finish earlier, and a superseded or timed-out startup request releases the caller even if the transport fails to deliver an abort event.

## Loading distant details

The viewer loads facade colours and the applicable elevated-rail, venue, rooftop and Stralau records together by tile and mode. The compiler verifies and emits 2,326 original records in 2,018 compressed files. Median file size is 1,568 bytes. Older browsers use a bounded inflater with the same output. A fixed-position camera with a tile in the west or east must reach an actual frame containing that tile's geometry to count as a successful visit.

At the Olympiastadion, the old colour bank alone occupied about 162 KB under gzip. The new file containing all affected detail there is 1,021 bytes. For the eastern test area the corresponding figures are 197 KB for the former colour bank and 6,253 bytes for the combined colour and rooftop file. These two examples cover the changed data requests. The base city geometry is a separate request.

In the desktop panorama at the Siegessäule, measured tree, traffic-signal and courthouse batches send 267,808 fewer triangles and seven fewer draw calls per pass. All 11,295 potentially visible tree and signal instances and all 15,649 potentially visible courthouse window instances remained in the submitted ranges. OpenGL comparisons of the tree and signal batches produced identical colour and depth-tested output at four original camera positions. Visible glass and water retain the transmission pass.

## Rendering a busy panorama

The renderer now holds onto the GPU's completion fence while an expensive frame is drawing. If the camera position, orientation, lens, viewport or lighting mode changes, a single additional slot can show the newest view. Repeated updates at the same position wait for the existing work. Pending detail and shadow updates remain scheduled. Context loss, suspension and renderer teardown release pending fences.

This addresses an observed case at the Siegessäule after zooming. The previous scheduler abandoned two fences after 22.3 and 18.6 seconds while the driver still reported outstanding work. In a same-build comparison changing only scheduling, the first GPU confirmation after submitting the stressed panorama went from 41.12 to 26.05 seconds. The new scheduler submitted no redundant city frame before that confirmation. Both views contained about 29.8 million triangles, including the transmission pass. These stress-test timings use Chromium with a software GPU.

## Mode changes

On touch devices, winter, daylight and flood can reuse a material's single linked program as long as the material is still assigned to a visible object. Hidden materials and old variants release their program references. The flood extension streams into its bounded output buffer, and leaving a flood view cancels an unfinished request. Returning to flood loads the complete extension again if necessary.

The first .275 candidate crashed in a long-lived WebKit session after simulated context loss, backgrounding, navigation, switching between drawn and block cities, and a sequence of framebuffer readbacks. The final build completed that same sequence through night, Schwellentraum, snow, flood and back to day. The returned frames contained 2,266,655 triangles in flood and 2,112,204 in daylight. The test recorded no WebGL loss during those mode changes and no page crash.

## Browser measurements

The mobile runs use WebKit on Linux with the iPhone 16 device profile. Desktop runs use Chromium with a software GPU. Times include scene construction and the first real render. The network test used a fresh browser cache, actual gzip responses, 12 Mbit/s shared across requests and 40 ms additional delay per request. The following browser comparisons were recorded on the build immediately before the final GPU scheduling change. They measure the same source data, geometry and materials. Site size refers to the final published files.

| Measurement | 1.0.274 | 1.0.275 |
| --- | ---: | ---: |
| Mobile cold start to usable controls, limited network | 85.282 s | 70.062 s |
| Same start to GPU confirmation | 85.485 s | 70.471 s |
| Encoded responses through usable controls | 57,276,400 bytes | 51,659,178 bytes |
| Local mobile cold start, first paired run | 48.481 s | 47.835 s |
| Peak summed process RSS through these controls | 4,048,532 KiB | 3,144,656 KiB |
| Fresh desktop trip to the Siegessäule, GPU-confirmed panorama | 49.049 s | 45.037 s |
| Local block-mode cold start to usable controls | 66.491 s | 62.952 s |
| Same block start to GPU confirmation | 68.128 s | 64.295 s |
| Seven district changes, median to first submitted frame with destination geometry | 4.116 s | 3.315 s |
| Peak summed browser process RSS on this route | 3,865,396 KiB | 3,543,020 KiB |
| Graphics-context restoration of the current scene on this route | 1.686 s | 1.064 s |
| Uncompressed published site | 957,704,722 bytes | 946,171,820 bytes |

Five of the seven local district changes reached a submitted destination frame earlier. In another three-stop run, GPU confirmation for the west, east and return views took 5.153, 6.906 and 2.641 seconds, compared with 3.727, 6.656 and 2.230 seconds previously. A submitted frame and a GPU-confirmed frame are different measurements. The two complete block-mode captures were pixel-identical across all 471,170 pixels, with 157 draws and 3,851,644 triangles in the measured city frame.

The desktop panorama submitted 28,780,828 triangles in its first measured frame in both versions. Replacing only the ground or window shader in alternating runs of the same scene preserved the draw and triangle counts. The median GPU-confirmed render of the isolated ground went from 953 to 929 ms over eight pairs. For the glass it went from 83 to 82 ms. The mobile and desktop wall times reflect the software test hosts. Physical iPhone 16, Mac and Windows hardware were not available in this test.

## Final build verification

The final mobile Day build reached controls in 42.930 seconds in the paired cold test, compared with 48.481 seconds on the earlier release. Summed browser process RSS through the first usable frame fell from 4,048,532 to 2,931,688 KiB. The west, east and return frames contained the complete expected visible target geometry (12,622, 16,359 and 12,622 triangles). GPU confirmation took 4.328, 7.909 and 2.880 seconds. The corresponding earlier times were 3.727, 6.656 and 2.230 seconds. Recovery from an induced loss of the graphics context completed.

On the final compiled desktop viewer, the stressed Siegessäule test submitted exactly 29,796,247 triangles in 5,497 draw calls in both scheduling versions. GPU confirmation after this submission improved from 41.123 to 25.498 seconds. The updated renderer kept the original pending fence and submitted no repeated frame at the same camera before confirmation.

After a real wheel gesture in the same desktop panorama, selecting the Olympiastadion east gate reached its authored camera and target. The main colour pass drew the 26,496 triangles expected for the desktop viewport. GPU confirmation after composition arrived 5.738 seconds after selection. The browser reported no error or lost context.
