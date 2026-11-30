import type { SourceQuarterSourceV303 } from "./SourceQuarterPacketV303";
import { parseNetworkSource } from "./networkPlanSnapshot";
import { readGzipPacket } from "./readGzipPacket";

export type NetworkPacketDirectory = { urls: Record<string, [string, number, number]> };

/** A private response owns only the selected mode and district. Its compressed
 * bytes can still be reused from the HTTP cache after the scene lets go. */
export async function readNetworkPacket(
  bank: NetworkPacketDirectory | SourceQuarterSourceV303,
  key: string,
  signal = new AbortController().signal,
): Promise<SourceQuarterSourceV303> {
  signal.throwIfAborted();
  if (!("urls" in bank)) {
    // Bun and the development server read the same original source.
    if (bank.schemaVersion !== 1 || !bank.keys.includes(key) || !Object.hasOwn(bank.packets, key)) {
      throw new Error("Incomplete network packet source: " + key);
    }
    return { schemaVersion: 1, keys: [key], packets: { [key]: bank.packets[key] } };
  }
  const entry = bank.urls[key];
  if (!entry) throw new Error("Missing network packet: " + key);
  return readGzipPacket(entry, signal, text => parseNetworkSource(text, key));
}
