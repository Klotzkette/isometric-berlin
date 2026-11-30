# Startup and movement in 1.0.274

The complete GitHub Pages site occupies 957,704,722 bytes in 9,156 files, down from 993,387,028 bytes in 1.0.273. A cold browser fetches a subset of the site. Moving across the city brings additional geometry into the same tab.

## Downloading a district

The previous release stored the network detail for 1,366 district and presentation combinations in 43 JavaScript modules. Visiting one tile could import 31 more payloads into the browser's module cache. The new release keeps only a small directory of URLs in each module. It fetches the selected payload as a separate gzip asset and can cancel the transfer when the camera moves away. The browser can reuse the compressed response on a return visit. The complete set of compressed assets occupies 132,959,923 bytes.

For the eastern test tile `drawn:ring182-12_3` the previous release imported a 7,363,780-byte JavaScript bank. The new request is a 29,647-byte compressed body plus its small directory. The old bank size is measured before HTTP compression. Across all districts the median new body is 18,622.5 bytes. A privately decoded plan can also be frozen once and used directly by the builder. In an isolated JavaScript heap measurement, that removed a 16,811,232-byte temporary copy for the largest sampled block-mode plan.

The general district loader also used to import two Tierpark catalogues on every route. The seven tiles that use these catalogues now request them directly. This removes about 429 KB from the general loader before HTTP compression. For confirmed foreground tiles the viewer can start fetching the relevant facade and pavement sources while the tile itself is arriving.

In a controlled test near the Olympiastadion, the previous tile's data source took an extra 1.6 seconds to respond. Over three runs per release the newly selected adjacent tile reached the scene in a median of 1,917 ms in 1.0.273 and 488 ms in 1.0.274. The resulting 60,687 triangles and their buffer hash matched. A second test made three trips through real west and east tile packets with simulated network latency. The median across nine first arrivals fell from 474 to 354 ms. These timings end at publication to the scene. They exclude browser painting.

## Starting the city

The selected mode now loads its own architectural packet for six owners, including the AEG campus, the historic buildings in Mitte, the Staatsoper and the Staatsbibliothek. The default Day view previously downloaded both the drawn and block versions. A complete compiler test compared every output buffer in both modes. The six owners produced the same 219,064 drawn triangles and 510,734 block triangles, with identical colour, index and position bytes. The ordinary synchronous constructors still accept both modes.

The two surveyed street datasets encode centimetre coordinates and triangle indices separately. Decoding produces the original data including the same property order and coordinate strings. Both reconstructed datasets matched the original SHA-256 values, covering 7,217,170 bytes of JSON.

| Street data measurement | 1.0.273 | 1.0.274 |
| --- | ---: | ---: |
| JavaScript literals | 4,169,151 bytes | 2,228,845 bytes |
| Same literals under HTTP-style gzip compression | 3,374,620 bytes | 1,673,854 bytes |
| Largest single inflated field | 6,090,180 bytes | 1,443,012 bytes |
| Median time to decode both datasets in JavaScriptCore, nine alternating pairs | 214 ms | 115 ms |

The renderer checks the original vertex bounds of large groups of windows, columns and facades. It submits the source instances that can reach the view in their original order. Custom vertex transforms take the full drawing path. Touch devices also check whether the GPU has finished the previous frame before submitting another view. Camera input and tile loading can continue while that frame is in flight.

## Test coverage

The static data comparison checked all 6,432 existing model, image and non-script data files from 1.0.273, covering 518,043,015 bytes. The separate packet comparison decompressed each of the 1,366 new files and compared its contents to the corresponding data from the compiled 1.0.273 release. The construction checks also cover loading, aborting and retrying the new sources in both presentation modes.

The older isolated Drawn construction test harness fails the same 95 cases on both releases. It extracts the production constructor into a separate scope and its fixtures lack 23 imported modules and additional runtime bindings. This leaves a gap in its offline cancellation and ordering coverage. The browser recovery and travel tests below use the assembled viewer.

## Cold browsers and travel

The paired Day runs used fresh mobile WebKit processes with the iPhone 16 viewport, software graphics on Linux and the same local server. Archive compression was paused. Startup ends at the first complete, focused city frame with enabled controls. Each travel timer starts at the camera change and ends when the GPU confirms the first frame containing the requested district's geometry. The destination tile contributed 12,622 triangles in the west, 16,359 in the east and 12,622 on the return in both releases.

| Day test | 1.0.273 | 1.0.274 |
| --- | ---: | ---: |
| Cold start at the Brandenburger Tor | 58.795 s | 54.202 s |
| Decoded response bytes at first controls | 106,295,025 | 100,142,404 |
| First completed western tile frame | 8.880 s | 4.840 s |
| First completed eastern tile frame | 8.541 s | 6.604 s |
| First completed western tile frame on return | 4.787 s | 2.167 s |

The full 530 × 889 Day images at the gate matched pixel for pixel. An independent check changed a single traffic signal through its authored phases. Red and green differ at six pixels. For each fixed phase the optimized and full original drawing paths produced the same image.

The paired block-mode start at the same landmark fell from 72.401 to 67.424 seconds. Decoded response bytes at first controls fell from 148,686,475 to 144,648,401. The GPU received 3,932,992 triangles in the gate view, down from 6,297,784. The 5,763 lines and every pixel of the full image matched. The process peak during cold construction fell from 3,442,356 to 3,377,492 KiB.

The Day browser-process peak at startup was 3,781,372 KiB in 1.0.273 and 3,807,972 KiB in 1.0.274. This includes the software graphics implementation. The per-district allocation saving and the whole-process peak measure different things. The paired results describe this test host. A physical iPhone was unavailable.

A separate run used seven alternating western and eastern destinations with no screenshot readbacks. Both builds reached every destination, kept the correct tile geometry and recovered from a forced graphics loss. At the final western view before recovery both reported 203 geometries, seven textures and 70 shader programs. The maximum process RSS across that run was 3,552,688 KiB for 1.0.273 and 3,918,404 KiB for 1.0.274. In this run the cold start took 47.367 and 50.089 seconds respectively. This second Day pair reversed the startup timing order.

In a diagnostic copy of 1.0.274, disabling only the mobile GPU wait changed the seven-leg peak to 3,686,340 KiB. The two 1.0.274 runs already differed by hundreds of MiB during architecture construction, before either had submitted a city frame. Memory fell between repeated visits. The tests establish lower individual allocations, successful navigation and recovery, while the browser's peak process footprint varies materially between runs.

A third cold test ran the builds in reverse order. Across all three Day pairs, the median time to the first usable view was **56.152 seconds for 1.0.273 and 54.202 seconds for 1.0.274**. The reverse-order run again recorded a higher process peak for 1.0.274, up 9.0%. After construction settled, private anonymous memory was about 3,578 MiB for 1.0.273 and 3,525 MiB for 1.0.274. A diagnostic browser garbage collection after the timing interval reduced both. Five seconds later the corresponding readings were 2,711 and 2,574 MiB. These runs did not reproduce consistent growth of the retained scene after travel. They did reproduce higher transient peaks in the Day viewer.

WebKit also resumed a cold, hidden tab following graphics loss in the map-data phase. The restored scene retained its original camera. Four rapid landmark requests ended at the requested location, and a subsequent Olympiastadion visit rendered the correct 25,344-triangle district packet. Two touch zooms produced new frames there. Switching from Day to block mode and back at the gate loaded each family's geometry, restored the same camera pose twice and produced no HTTP or page errors.
