import type { SourceQuarterSourceV303, SourceQuarterPlanV303 } from "./SourceQuarterPacketV303";

const parsedPlans = new WeakSet<object>();

/** All descendants of an independently owned JSON value become immutable. */
export function freezeSnapshot<T>(value: T): T {
  if (value && typeof value === "object") {
    for (const child of Object.values(value)) freezeSnapshot(child);
    Object.freeze(value);
  }
  return value;
}

/** The only source of trusted plans is JSON.parse without a reviver. Callers
 * cannot register mutable objects, getters, proxies or external aliases. */
export function parseNetworkSource(text: string, key: string): SourceQuarterSourceV303 {
  const source: SourceQuarterSourceV303 = JSON.parse(text);
  if (source?.schemaVersion !== 1 || !Array.isArray(source.keys) || source.keys.length !== 1 ||
      source.keys[0] !== key || !source.packets || Object.keys(source.packets).length !== 1 ||
      !Object.hasOwn(source.packets, key)) throw Error("Incomplete network packet: " + key);
  const plan = source.packets[key];
  if (!plan || typeof plan !== "object" || Array.isArray(plan)) throw Error("Invalid network plan: " + key);
  freezeSnapshot(plan);
  parsedPlans.add(plan);
  return source;
}

export function isParsedNetworkPlan(plan: SourceQuarterPlanV303): boolean {
  return parsedPlans.has(plan);
}
