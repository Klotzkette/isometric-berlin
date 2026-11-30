import { transferGatehouseCoresV374 } from "./BrandenburgGatehouseSourceV374";
import { retireStelenfeldAltMitteFloor } from "./stelenfeldAltMitteV385";
import { STELENFELD_LOD2_PARENT } from "./stelenfeldAltMitteNavigationV385";
import { MALL_PIAZZA_LOD2_PARENT } from "./mallBridgeNavigationV385";
import { retireRegisteredAltMitteGeometry, type AltMitteRegistrationV385 } from "./registeredAltMitteGeometryV385";
import mallBridges from "./data/mallAltMitteV385.json";
import { Group } from "three";
import {
  buildAuthoredCityChunk as buildCityChunkWithPaletteV362,
  type SurroundingCityChunk,
  type SurroundingOwnershipOptions,
} from "./SurroundingCityGeometry";
import { disposeSurroundingCityRoot } from "./disposeSurroundingCityRootV323";
import { freezeStaticSceneTransforms } from "./staticSceneTransforms";

export const ALT_MITTE_V169_GROUP =
  "Alt-Mitte complete resident source envelopes";
export const ALT_MITTE_V169_NATIVE_GROUP =
  "Alt-Mitte complete resident native source envelopes";

export type AltMitteCoreV169Source = {
  schemaVersion: 1;
  drawnChunks: { id: string; packet: SurroundingCityChunk }[];
  minecraftChunks: { id: string; packet: SurroundingCityChunk }[];
  sourceParents: unknown[];
  /** Required audited correction, constructed before the world is published. */
  hospitalCorrection?: SurroundingCityChunk;
  springerCorrection?: SurroundingCityChunk;
  /** Exact International source owner with evidenced open cantilever. */
  eastCinemasCorrection?: SurroundingCityChunk;
};

/** Unpublished exact shells yield within decoding. Returning early unwinds both
 * the active packet and all completed packets, before ownership transfers. */
export function* buildAltMitteCoreV169Steps(
  payload: AltMitteCoreV169Source,
  native = false,
  ownership: SurroundingOwnershipOptions & { gateWingsV374?: boolean } = {},
): Generator<void, Group> {
  if (payload.schemaVersion !== 1 || !Array.isArray(payload.sourceParents))
    throw new Error("Invalid Alt-Mitte core source");
  if (payload.sourceParents.includes("DEBE01YYK0000365") && !payload.hospitalCorrection)
    throw new Error("The audited hospital roof correction is required with its source owner");
  if (payload.sourceParents.includes("DEBE01YYK0000Eik") && !payload.springerCorrection)
    throw new Error("The current Springer building is required with its predecessor owner");
  const chunks = native ? payload.minecraftChunks : payload.drawnChunks;
  if (!Array.isArray(chunks)) throw new Error("Invalid Alt-Mitte core chunks");
  const root = new Group();
  root.name = native ? ALT_MITTE_V169_NATIVE_GROUP : ALT_MITTE_V169_GROUP;
  let geometryBytes = 0,
    bufferCount = 0;
  const ids = new Set<string>();
  const hasStelenfeld = payload.sourceParents.includes(STELENFELD_LOD2_PARENT);
  const hasMallBridges = payload.sourceParents.includes(MALL_PIAZZA_LOD2_PARENT);
  let completed = false;
  try {
    for (const chunk of chunks) {
      if (
        !chunk ||
        typeof chunk.id !== "string" ||
        !chunk.id ||
        ids.has(chunk.id)
      )
        throw new Error("Invalid or duplicate Alt-Mitte core chunk identity");
      ids.add(chunk.id);
      const decoded = yield* buildCityChunkWithPaletteV362(
        chunk.packet,
        `alt-mitte-v169-${chunk.id}`,
        native,
        false,
        ownership,
      );
      if (!native && ownership.gateWingsV374) transferGatehouseCoresV374(decoded.root, chunk.id);
      if (hasStelenfeld) retireStelenfeldAltMitteFloor(decoded.root, chunk.id, native);
      if (hasMallBridges) geometryBytes += retireRegisteredAltMitteGeometry(decoded.root, chunk.id, native,
        mallBridges as unknown as AltMitteRegistrationV385, "mallBridgeFacesV385", "mallBridgeLinesV385");
      decoded.root.name = `${root.name}: ${chunk.id}`;
      decoded.root.userData.sourceGeometry =
        "Geoportal Berlin LoD2; complete measured Alt-Mitte source envelopes";
      decoded.root.userData.unsurveyedGround = false;
      decoded.root.userData.sourceEnvelopeResident = true;
      root.add(decoded.root);
      geometryBytes += decoded.geometryBytes;
      bufferCount += decoded.bufferCount;
      yield;
    }
    if (payload.hospitalCorrection) {
      const id = "hospital-roof-v215";
      const correction = yield* buildCityChunkWithPaletteV362(payload.hospitalCorrection, id, native);
      correction.root.name = "Bundeswehrkrankenhaus modern flat roof and technical storey v215";
      correction.root.userData.sourceEnvelopeResident = true;
      correction.root.userData.hospitalRoofV215 = true;
      root.add(correction.root); ids.add(id);
      geometryBytes += correction.geometryBytes; bufferCount += correction.bufferCount;
      yield;
    }
    if (payload.springerCorrection) {
      const id = "springer-current-v215";
      const correction = yield* buildCityChunkWithPaletteV362(payload.springerCorrection, id, native);
      correction.root.name = "Zentrales Springergebäude current OSM envelope v215";
      correction.root.userData.sourceEnvelopeResident = true;
      correction.root.userData.springerV215 = true;
      root.add(correction.root); ids.add(id);
      geometryBytes += correction.geometryBytes; bufferCount += correction.bufferCount;
      yield;
    }
    if (payload.eastCinemasCorrection) {
      const correction = yield* buildCityChunkWithPaletteV362(payload.eastCinemasCorrection, "east-cinemas-v260", native);
      correction.root.name = "Kino International open cantilever source correction v260";
      correction.root.userData.sourceEnvelopeResident = true;
      correction.root.userData.eastCinemasV260 = true;
      root.add(correction.root);
      ids.add("east-cinemas-v260");
      geometryBytes += correction.geometryBytes; bufferCount += correction.bufferCount;
      yield;
    }
    root.userData = {
      textureFree: true,
      sourceEnvelopeResident: true,
      facadeStreamingIndependent: true,
      fullMobileIdentical: true,
      nativeMinecraft: native,
      blockNative: native,
      keepInMinecraft: native,
      sourceParents: payload.sourceParents,
      sourceChunkIds: [...ids],
      geometryBytes,
      bufferCount,
    };
    freezeStaticSceneTransforms(root);
    completed = true;
    return root;
  } finally {
    // The packet decoder disposes its own incomplete packet. Roll back every
    // earlier packet too on cancellation or a late malformed stream.
    if (!completed) disposeSurroundingCityRoot(root);
  }
}

/** Synchronous factory for standalone worlds; identical to staged publication. */
export function createAltMitteCoreV169FromSource(
  payload: AltMitteCoreV169Source,
  native = false,
  ownership: SurroundingOwnershipOptions & { gateWingsV374?: boolean } = {},
): Group {
  const steps = buildAltMitteCoreV169Steps(payload, native, ownership);
  let next = steps.next();
  while (!next.done) next = steps.next();
  return next.value;
}
