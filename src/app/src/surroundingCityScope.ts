import regionalBoundary from "./data/regionalBoundaryV409.json";
import { Vector3, type PerspectiveCamera } from "three";
import { buildingDetailViewPoints } from "./buildingDetailStreaming";
import { memorialParcelGroundV378 } from "./memorialParcelGroundV378";
import addedCityV346 from "./data/addedCityScopeV346.json";
import { buddhistFrohnauGroundAtV347 } from "./BuddhistFrohnauGroundV347";
import marzahn from "./data/marzahnScopeV230.json";
import stralau from "./data/stralauScopeV299.json";
import { botanicalV230GroundAt } from "./botanicalV230Navigation";
import { westIndustrialV230TerrainAt } from "./westIndustrialV230Navigation";
import scope from "./data/surroundingCityScope.json";
import ringScope from "./data/ringCityScopeV182.json";
import coverageScope from "./data/cityCoverageScopeV183.json";
import outskirts from "./data/outskirtsScopeV187.json";
import northCity from "./data/northCityScopeV190.json";
import named from "./data/namedScopeV194.json";
import parks from "./data/namedScopeV198.json";
import eastCity from "./data/eastCityScopeV200.json";
import regional from "./data/regionalScopeV200.json";
import { surroundingPolygonContains } from "./SurroundingCityGeometry";
import { indexSurroundingFootprintV379 } from "./surroundingFootprintV379";
import { terrainGroundAt } from "./weinbergTerrainV176";
import { northParksV198GroundAt } from "./northParksV198Navigation";
import { eastParksV198GroundAt } from "./eastParksV198Ground";
import { tegelSpandauV198GroundAt } from "./tegelSpandauV198Navigation";
import { prisonsMemorialsV209GroundAt } from "./prisonsMemorialsV209Navigation";

const inCityFootprint = indexSurroundingFootprintV379([
  ...scope.footprint, ...ringScope.footprint, ...coverageScope.footprint, ...outskirts.footprint,
  ...northCity.footprint, ...named.footprint, ...parks.footprint, ...eastCity.footprint,
  ...regional.footprint, ...marzahn.footprint, ...stralau.footprint,
]);

// The exact new-only Kladow/Gatow and Tegel polygons, with original holes.
// A world-family remount can keep its walker on the established 3 m datum
// before any city tile is resident. Actual resident height/roads retain priority.
const inAddedFootprint = indexSurroundingFootprintV379(addedCityV346.footprint);
export function addedCityScopeGroundAtV346(x:number,z:number):number|null {
  return inAddedFootprint(x, z) ? addedCityV346.groundY : null;
}

/**
 * Known display ground is available before any outer chunk request. A mobile
 * world-family remount must keep a walker in their new district while loading.
 * The small source scope contains no building, road or render geometry.
 */
export function surroundingScopeGroundAt(x: number, z: number, native = false): number | null {
  const memorialGround = memorialParcelGroundV378(x,z);
  if (memorialGround !== null) return memorialGround;
  const frohnauGround = buddhistFrohnauGroundAtV347(x, z, native);
  if (frohnauGround !== null) return frohnauGround;
  const namedGround = botanicalV230GroundAt(x, z, native) ?? westIndustrialV230TerrainAt(x, z, native) ?? northParksV198GroundAt(x, z, native) ??
    eastParksV198GroundAt(x, z) ?? tegelSpandauV198GroundAt(x, z, native) ??
    prisonsMemorialsV209GroundAt(x, z);
  if (namedGround !== null) return namedGround;
  if (surroundingPolygonContains(scope.core, x, z)) return null;
  return inCityFootprint(x, z) ? terrainGroundAt(x, z, scope.groundY, native) : addedCityScopeGroundAtV346(x,z);
}


/** Existing terrain and the detailed core take precedence. The ring plus
 * Potsdam uses the same walking datum while the exact local tile arrives. */
export function regionalGroundV409(x: number,z: number): number | null {
  const [west,north,east,south] = regionalBoundary.bounds;
  if (x<west || z<north || x>east || z>south || surroundingPolygonContains(scope.core,x,z)) return null;
  return surroundingPolygonContains(regionalBoundary,x,z) ? 3 : null;
}

/** A camera looking into the extension can request the regular district
 * stream while the first core GPU upload is still being parked. */
export function cameraNeedsSurroundingGroundV379(x: number, z: number, native: boolean): boolean {
  return !surroundingPolygonContains(scope.core, x, z) &&
    (surroundingScopeGroundAt(x,z,native) !== null || regionalGroundV409(x,z) !== null);
}


/** Sample a moving phone's actual lens after the core frame has been presented.
 * A short coalescing window lets rapid camera hops resolve to their destination.
 * A settled phone never repeats the ground queries. */
export function createSurroundingCameraProbe(mobile: boolean) {
  let nextCheckAt = 0;
  let waitingForView = false;
  let first = true;
  const near = new Vector3(), far = new Vector3();
  return (timestamp: number, moved: boolean, camera: PerspectiveCamera,
    focus: { x: number; y: number; z: number }, native: boolean): boolean => {
    if (mobile && !waitingForView) {
      if (!moved && !first) return false;
      first = false;
      waitingForView = true;
      nextCheckAt = Math.max(nextCheckAt, timestamp + 150);
    }
    if (timestamp < nextCheckAt) return false;
    waitingForView = false;
    nextCheckAt = timestamp + 250;
    if (cameraNeedsSurroundingGroundV379(focus.x, focus.z, native)) return true;
    // At a shallow pitch the actual ground at the upper third can be several
    // districts behind the pivot. Only rays intersecting the camera clip volume
    // count. A level or upward ray must never request imaginary terrain.
    if (camera.position.y - focus.y <= 300) {
      camera.updateMatrixWorld();
      for (const y of [.33, .6]) for (const x of [-.8, 0, .8]) {
        near.set(x, y, -1).unproject(camera);
        far.set(x, y, 1).unproject(camera);
        const t = (3 - near.y) / (far.y - near.y);
        if (t < 0 || t > 1 || !Number.isFinite(t)) continue;
        near.lerp(far, t);
        if (cameraNeedsSurroundingGroundV379(near.x, near.z, native)) return true;
      }
      return false;
    }
    return buildingDetailViewPoints(camera, focus, mobile ? "mobile" : "full")
      .some(([x, z]) => cameraNeedsSurroundingGroundV379(x, z, native));
  };
}
