# First input and river rendering in 1.0.273

Version 1.0.272 shortened construction of the city. Its cold-start test timed the first complete 3D frame submitted to the renderer with the selected place in focus and the controls enabled. A GPU can still be working on that frame when the viewer reports it ready. [Version 1.0.272 measurements](cold-start-v392.md)

The separate input test requests a trusted mouse-wheel event at the centre of the city canvas as soon as those conditions are met. It records when the event reaches the DOM and when the renderer next submits a city frame with the changed camera. It uses a fresh Chromium process at 1100 × 760 with SwiftShader software graphics, without a CPU profiler or screenshot readbacks during the timing interval.

When a desktop GPU is busy with the previous frame, the viewer now gives it time to finish and keeps the latest camera and scene changes pending. A separate change addresses the cost of the first frame itself. The Spree is a winding strip of water, and its citywide bounding sphere includes the Brandenburger Tor. Three.js therefore rendered the entire opaque city a second time for the river’s transmissive material even when the opening view contained no water. The viewer now checks the actual ribbon in short sections. When any section could be visible, the original river surface and its rendering pass remain available.

## First zoom at the Brandenburger Tor

In the isolated 1.0.272 reference run, the test host requested the wheel input within 5 ms of the browser reporting readiness. The viewer submitted 20 more city frames before the browser delivered that event to the canvas.

| Fresh process | First complete frame submitted | Ready to wheel delivery | Wheel delivery to changed frame submission | Navigation to changed frame submission |
| --- | ---: | ---: | ---: | ---: |
| 1.0.272 | 35.33 s | 95.12 s | 0.34 s | 130.79 s |
| 1.0.273, first run | 33.66 s | 5.74 s | 0.07 s | 39.46 s |
| 1.0.273, second run | 35.43 s | 6.28 s | 0.10 s | 41.81 s |

A separate GPU fence confirmed completion of the changed frame 8.29 and 9.24 seconds after the host sent the wheel input in the two 1.0.273 runs. The comparison times in the table measure frame submission on both releases. The same wheel input produced the same camera position and field of view.

## Image and water checks

In mobile WebKit the first Day frame at the gate used 524 draws and 2,317,190 triangles. Version 1.0.272 used 928 draws and 4,613,341 triangles. Both runs rendered 218,423 lines. The camera matched and all 471,170 pixels in the full opening images were identical. The first complete frame was ready after 46.17 seconds in 1.0.273 and 51.40 seconds in the original 1.0.272 test on this host.

Four camera positions tested the river against the full rendering path. In a riverside view where the Spree was the only transmissive surface, the new path retained it and matched every reference pixel. Hiding the river explicitly for comparison changed 188,688 pixels there. Directly above the river, hiding it changed 222,979 pixels.

The WebKit block view reached its first complete frame in 68.47 seconds, compared with 70.40 seconds in 1.0.272 and 182.49 seconds in 1.0.271. The isolated city image matched both releases pixel for pixel and the GPU received exactly the same 90,453,460 bytes in 472 buffer allocations. The independently timed full screenshots differed in a 60 × 13 pixel area at the selected landmark; 333 pixels changed there.

The complete Pages site is 993,387,028 bytes. This adds 4,824 bytes to version 1.0.271. All 6,432 model, image and non-script data files compared against that version have identical SHA-256 digests. In the block-mode cold test, the decoded resource total to the first frame fell from 162,905,545 to 148,686,475 bytes.

## Recovery and changing destination

Mobile WebKit recovered from a forced graphics-context loss while map data was loading. Construction stayed paused after the GPU came back in the background. Returning to the foreground completed the original scene with the same camera and viewer. The desktop test changed destinations three times in succession and verified a rendered frame at the last requested destination, the Siegessäule.
