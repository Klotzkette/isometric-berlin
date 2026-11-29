import type { Group } from "three";
import { createAltMitteCoreV169 } from "./AltMitteDrawnCoreV169";
import {
  createIsometricCityRuntimeStepsV359,
  type CityBuildProgressV309,
  type IsometricCityBuildOptions,
  type PrismPayload,
  type SurfacePayload,
} from "./IsometricCityWorld";
import type { VoxelPayload } from "./terrainPayload";
import type { TunnelPortalCourseInput } from "./TunnelPortals";

// Synchronous callers own the complete Drawn source before construction.
// The viewer supplies those same packets at its mode-specific loading gate.
export function createIsometricCity(
  prisms: PrismPayload,
  ground: VoxelPayload | null,
  tunnel?: TunnelPortalCourseInput | null,
  surfaces?: SurfacePayload | null,
  options: IsometricCityBuildOptions = {},
): Group {
  const steps = createIsometricCityStepsV309(prisms, ground, tunnel, surfaces, options);
  for (;;) {
    const next = steps.next();
    if (next.done) return next.value;
  }
}

export function createIsometricCityStepsV309(
  prisms: PrismPayload,
  ground: VoxelPayload | null,
  tunnel?: TunnelPortalCourseInput | null,
  surfaces?: SurfacePayload | null,
  options: IsometricCityBuildOptions = {},
  onCreate?: (root: Group) => void,
  onProgress?: (progress: CityBuildProgressV309) => void,
): Generator<void, Group> {
  return createIsometricCityRuntimeStepsV359(
    prisms, ground, tunnel, surfaces, options, onCreate, onProgress,
    () => createAltMitteCoreV169({ gateWingsV374: options.gateWingsV374 }),
  );
}
