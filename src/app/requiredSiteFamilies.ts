// Both modes use the same constructors. Only these private data modules have
// independently complete, audited Drawn and Native packets.
const sources = new Map([
  ["AEGCampusV241", "aegCampusV241"],
  ["RequiredMitteV239", "requiredMitteV239"],
  ["IHZV241", "ihzV241"],
  ["Quartier207V241", "quartier207V241"],
  ["StaatsbibliothekV241", "staatsbibliothekV241"],
  ["StaatsoperV240", "staatsoperV240"],
]);
const packetNames = new Set(sources.values());
export function isRequiredSitePacket(filename: string): boolean {
  return filename.endsWith(".json") && packetNames.has(filename.slice(0, -5));
}

export type RequiredSiteFamily = "drawn" | "minecraft";

export function resolveRequiredSiteImport(specifier: string, importer?: string): string | undefined {
  const tagged = importer?.replaceAll("\\", "/").match(/^(.*\/)([^/]+)\.ts(\?required-family=(?:drawn|minecraft))$/);
  if (!tagged) return;
  const [, folder, owner, query] = tagged;
  if (owner === "RequiredSiteEnvelopesV209" && specifier.startsWith("./")) {
    const name = specifier.slice(2);
    if (sources.has(name)) return folder + name + ".ts" + query;
  }
  const packet = sources.get(owner);
  if (packet && specifier === "./data/" + packet + ".json") return folder + specifier.slice(2) + query;
}

export function requiredSitePacketFamily(id: string): RequiredSiteFamily | undefined {
  const tagged = id.replaceAll("\\", "/").match(/\/data\/([^/]+)\.json\?required-family=(drawn|minecraft)$/);
  return tagged && packetNames.has(tagged[1]) ? tagged[2] as RequiredSiteFamily : undefined;
}
