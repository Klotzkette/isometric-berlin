import boundsByTile from "./data/marzahnHousingV405Index.json";

/** Complete parents may cross a 600 m bin. Cull by their real bounds. */
export const marzahnHousingHostsV405 = Object.entries(boundsByTile)
  .map(([id, bounds]) => ({ id, bounds: bounds as [number, number, number, number] }));
