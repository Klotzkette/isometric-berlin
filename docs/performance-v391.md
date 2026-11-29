# Startup, uploads and distant geometry in 1.0.271

The block city overlaps the loading of independent modules before it builds the first complete scene. Wall colour, roof colour and floor queries for the same cell share one footprint lookup. The first matching source prism and the first matching coloured prism still take precedence independently. The published survey data and mode-specific geometry remain the input to each draw.

After the first GPU upload, the viewer verifies who owns each large instance buffer immediately before releasing the redundant CPU copy. It checks the current scene bindings, including hidden owners and late additions. In five alternating local runs with 18,061 objects, median time in this CPU step fell from 4,722 to 293 ms. The 7,864,320 bytes restored from the parked matrices matched on every run. The isolated CPU time for the first desktop warmup registration of 20,000 objects fell from 91 to 21 ms.

The first paint of the core city precedes the ordinary outer-city loading. The manifest and outer renderer module then load together. A direct link to an outer destination can request its required tiles immediately. Outer tiles retain their original packet limits and draw order. For meshes whose shaders preserve vertex position, the renderer submits the index ranges that can intersect the current view. Bounds are derived from the actual packed coordinates. An unrecognised shader or changed geometry takes the ordinary full draw path.

In Chromium and WebKit, 18 paired WebGL renders per browser compared three source tiles at three fields of view in the drawn and block cities. All 7,074,000 pixels matched. In one view of Charlottenburg, the drawn tile submitted 8,014 triangles instead of 12,622. The block tile submitted 20,736 instead of 34,282. For the densest northeast tile tested, the triangle counts fell from 250,900 to 139,348 in the drawn city and from 423,162 to 160,512 in the block city. The savings vary with the visible city area.

The full production viewer was also tested with the range check switched on and off on the same loaded tiles. Three pairs in WebKit matched all 1,413,510 pixels. At a 12° field of view toward Ostkreuz, the outer tile submitted 10,407 instead of 16,359 triangles, with 10 draw calls instead of three.

During a jump, asphalt and paving can appear independently of each other. The viewer cancels requests if the tab is hidden or the graphics context is lost, then resumes the active view. It keeps in-flight work when a small movement merely changes the priority order of the same road cells. With one frame deliberately delayed to 800 ms, the median time to the first finished frame fell from 836 to 62 ms across six alternating runs using the published road file. All eight decoded frames matched byte for byte. Total transfer time in that scenario was approximately 0.95 seconds for both versions.

## Full-viewer timings

The cold runs used the two complete production builds, a fresh local WebKit browser context, the iPhone 16 viewport and software graphics. Each row compares one run per release.

| Measurement | 1.0.270 | 1.0.271 |
| --- | ---: | ---: |
| Drawn city, first controllable frame | 55.920 s | 56.299 s |
| Block city, first controllable frame | 173.373 s | 176.407 s |
| Drawn city, first GPU storage parking interval | 31.074 s | 28.461 s |
| First exact Charlottenburg tile after a camera jump | 7.137 s | 8.784 s |

The measured drawn startup uploaded 87,258,447 bytes across the same 1,142 WebGL buffer allocations. All three rapid outer-city jumps in the final WebKit run completed. Exact wall-clock gains vary with load, view and graphics hardware. The full cold block-city build remains the largest startup cost on this software renderer.
