/** Fresh source proof for both Wilhelmstraße families. Retain one record per
 * property instead of a pair and a descriptor. Never read a property through
 * a getter or assume that a previous validation survives a callback. */
const keys = ["schemaVersion", "references", "families", "runs", "estimates"] as const;
type Field = { key: string } & PropertyDescriptor;
export type MetaPin = {
  object: object;
  prototype: object | null;
  keyCount: number;
  fields: Field[];
};

function field(key: string, d: PropertyDescriptor): Field {
  return {key, value: d.value, writable: d.writable, enumerable: d.enumerable, configurable: d.configurable};
}

export function metadata(source: object) {
  return Object.fromEntries(keys.map(key => {
    const d = Object.getOwnPropertyDescriptor(source, key);
    return [key, d && "value" in d ? d.value : undefined];
  }));
}

export function metaPins(value: unknown, pins: MetaPin[] = [], seen = new Set<object>()): MetaPin[] | null {
  if (value === null || typeof value !== "object") return pins;
  if (seen.has(value)) return null;
  seen.add(value);
  const array = Array.isArray(value), prototype = Object.getPrototypeOf(value), names = Reflect.ownKeys(value);
  if (array) {
    if (prototype !== Array.prototype || names.length !== value.length + 1) return null;
    const indices = Array.from({length: value.length}, (_, i) => String(i));
    if (indices.some(key => !Object.hasOwn(value, key))) return null;
  } else if (prototype !== Object.prototype && prototype !== null) return null;
  const fields: Field[] = [];
  for (const key of names) {
    const d = Object.getOwnPropertyDescriptor(value, key);
    if (!d || !("value" in d) || typeof key !== "string" || (key !== "length" && !d.enumerable)) return null;
    fields.push(field(key, d));
    if (!metaPins(d.value, pins, seen)) return null;
  }
  pins.push({object: value, prototype, keyCount: names.length, fields});
  return pins;
}

/** Check the source links without forcing either of the lazy construction fields. */
export function sourcePin(source: object): MetaPin {
  return {
    object: source, prototype: Object.getPrototypeOf(source), keyCount: Reflect.ownKeys(source).length,
    fields: keys.map(key => field(key, Object.getOwnPropertyDescriptor(source, key)!)),
  };
}

export function sameMetadata(pins: readonly MetaPin[]): boolean {
  for (let i = 0; i < pins.length; i++) {
    const p = pins[i], object = p.object;
    if (Object.getPrototypeOf(object) !== p.prototype || Reflect.ownKeys(object).length !== p.keyCount) return false;
    const fields = p.fields;
    for (let j = 0; j < fields.length; j++) {
      const d = fields[j], q = Object.getOwnPropertyDescriptor(object, d.key);
      if (!q || !("value" in q) || !Object.is(q.value, d.value) || q.writable !== d.writable ||
          q.enumerable !== d.enumerable || q.configurable !== d.configurable) return false;
    }
  }
  return true;
}
