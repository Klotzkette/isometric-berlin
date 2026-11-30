import { expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { Group } from "three";
import { createIsometricCityCore, createProgressiveCityBuildings, type PrismPayload } from "../src/IsometricCityWorld";
import { splitProgressiveBuildings } from "../src/progressiveWorld";
import { buildingDetailProfile } from "../src/buildingDetailStreaming";
import { serializeObject3DForTransfer } from "../src/transferableObject3D";
import { disposeSurroundingCityRoot } from "../src/SurroundingCity";

function packetSignature(group: Group) {
  const { object, transfers } = serializeObject3DForTransfer(group);
  const materialIds = new Map<string, number>();
  const descriptor = JSON.stringify(object, (key, value) => {
    if (key === "uuid") {
      // Materials have fresh UUIDs on each construction. Preserve all sharing relationships.
      if (!materialIds.has(value)) materialIds.set(value, materialIds.size);
      return materialIds.get(value);
    }
    if (ArrayBuffer.isView(value)) {
      const bytes = new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
      return [value.constructor.name, bytes.length, createHash("sha256").update(bytes).digest("hex")];
    }
    return value;
  });
  return { descriptor: createHash("sha256").update(descriptor).digest("hex"),
    transferBytes: transfers.reduce((total, buffer) => total + buffer.byteLength, 0) };
}

test("the building-only worker transfers the complete city core's geometry and materials for a real district", async () => {
  const source: PrismPayload = await Bun.file(new URL("../public/mesh/regierungsviertel/lod2-prisms.json", import.meta.url)).json();
  const { remaining } = splitProgressiveBuildings(source.buildings, 160, buildingDetailProfile("mobile").batchSize);
  const options = { buildings: remaining[3], includeContext: false, smoothSurfaces: null };
  const prisms = { ...source, buildings: [] };
  const reference = createIsometricCityCore(prisms, null, null, null, options);
  const worker = createProgressiveCityBuildings(prisms, options);
  try {
    const expected = packetSignature(reference);
    expect(expected.transferBytes).toBeGreaterThan(400_000);
    expect(packetSignature(worker)).toEqual(expected);
  } finally {
    disposeSurroundingCityRoot(reference);
    disposeSurroundingCityRoot(worker);
  }
});
