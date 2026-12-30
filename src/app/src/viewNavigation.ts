export type NamedSight = {
  name: string;
};

export type ViewHashState = {
  landmarkSlug: string | null;
  rotationValue: string | null;
};

export const FEATURED_SIGHT_NAMES = [
  "Berlin Hauptbahnhof",
  "Bundeskanzleramt",
  "Reichstagsgebäude",
  "Brandenburger Tor",
  "Siegessäule",
] as const;

export const SIMULATION_START_SIGHT_NAMES = [
  "Bundeskanzleramt",
  "Brandenburger Tor",
  "Berliner Philharmonie",
  "Berlin Hauptbahnhof",
  "Kaiser-Wilhelm-Gedächtniskirche",
  "Rotes Rathaus",
  "Neue Nationalgalerie",
] as const;

export const SIMULATION_START_STORAGE_KEY =
  "isometric-berlin.lastSimulationStart";

export type StartStorage = Pick<Storage, "getItem" | "setItem">;

type StartBrowser = Pick<Window, "localStorage" | "sessionStorage" | "history">;
const START_HISTORY_KEY = "isometricBerlinLastSimulationStart";

/** Storage access itself may throw. History survives same-tab reloads even when
 * localStorage is denied; preserve unrelated history state and the current URL. */
export function simulationStartStorage(browser: StartBrowser): StartStorage {
  let remembered: string | null = null;
  const valid = (value: unknown): string | null => typeof value === "string" &&
    SIMULATION_START_SIGHT_NAMES.some(name => name === value) ? value : null;
  return {
    getItem(key) {
      if (remembered !== null) return remembered;
      try { const value = valid(browser.history.state?.[START_HISTORY_KEY]); if (value) return value; } catch { /* No history access. */ }
      for (const field of ["sessionStorage", "localStorage"] as const) {
        try { const value = valid(browser[field].getItem(key)); if (value) return value; } catch { /* Try the next independent store. */ }
      }
      return null;
    },
    setItem(key, value) {
      remembered = value;
      for (const field of ["sessionStorage", "localStorage"] as const) {
        try { browser[field].setItem(key, value); } catch { /* A denied store does not block the others. */ }
      }
      try {
        const state = browser.history.state;
        if (state == null || (typeof state === "object" && !Array.isArray(state)))
          browser.history.replaceState({ ...state, [START_HISTORY_KEY]: value }, "");
      } catch { /* The selected place remains stable in this launch. */ }
    },
  };
}

/**
 * Advance through the curated start points without keeping a large session
 * object alive. The one tiny persisted name prevents consecutive reloads from
 * opening at the same place; private-storage failures degrade harmlessly.
 */
export function nextSimulationStartSight(
  storage: StartStorage | null = null,
): (typeof SIMULATION_START_SIGHT_NAMES)[number] {
  let previous: string | null = null;
  try {
    previous = storage?.getItem(SIMULATION_START_STORAGE_KEY) ?? null;
  } catch {
    // Storage can be unavailable in hardened/private browser contexts.
  }
  const previousIndex = SIMULATION_START_SIGHT_NAMES.findIndex(
    (name) => name === previous,
  );
  const next =
    SIMULATION_START_SIGHT_NAMES[
      (previousIndex + 1) % SIMULATION_START_SIGHT_NAMES.length
    ];
  try {
    storage?.setItem(SIMULATION_START_STORAGE_KEY, next);
  } catch {
    // The selected start remains valid for this load even without persistence.
  }
  return next;
}

export function featuredSights<T extends NamedSight>(sights: T[]): T[] {
  const byName = new Map(sights.map((sight) => [sight.name, sight]));
  return FEATURED_SIGHT_NAMES.flatMap((name) => {
    const sight = byName.get(name);
    return sight ? [sight] : [];
  });
}

export function sightSlug(name: string): string {
  return name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Separate search normalization from the spelling of published URLs.
const searchAliases = new Map([
  ["hbf", "hauptbahnhof"], ["alex", "alexanderplatz"], ["tv tower", "fernsehturm"],
  ["brandenburg gate", "brandenburger tor"], ["central station", "hauptbahnhof"],
]);
function searchSpelling(name: string) {
  return sightSlug(name).replace(/([aou])e/g, "$1").replaceAll("-", " ");
}

// One insertion, deletion, substitution or transposition between whole words.
function nearWord(a: string, b: string): boolean {
  if (a.length < 4 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length !== b.length) return a.length > b.length
    ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
  return a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

export function indexPlaceSearch<T extends NamedSight>(places: T[]) {
  const seen = new Set<string>();
  const entries = places.flatMap(place => {
    if (seen.has(place.name)) return [];
    seen.add(place.name);
    const name = searchSpelling(place.name);
    return [{ place, compact: name.replaceAll(" ", ""), parts: name.split(" ") }];
  });
  return (input: string) => {
    const query = searchSpelling(input);
    if (!query) return [];
    const words = (searchAliases.get(query) ?? query).split(" ");
    const joined = words.join("");
    const exact: T[] = [], prefix: T[] = [], partial: T[] = [];
    for (const { place, compact } of entries) {
      if (compact === joined) exact.push(place);
      else if (compact.startsWith(joined)) prefix.push(place);
      else if (words.every(word => compact.includes(word))) partial.push(place);
    }
    if (exact.length || prefix.length || partial.length) return [...exact, ...prefix, ...partial];
    return entries.filter(({ compact, parts }) => nearWord(joined, compact) ||
      words.every(word => compact.includes(word) || parts.some(part => nearWord(word, part))))
      .map(entry => entry.place);
  };
}

function legacySightSlug(name: string): string {
  return name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Preserve the same ordered resolution of current and historical names.
export function indexSightSlugs<T extends NamedSight>(sights: T[]): Map<string,T> {
  const index = new Map<string,T>();
  for (const sight of sights) {
    for (const slug of [sightSlug(sight.name),legacySightSlug(sight.name)]) {
      if (slug && !index.has(slug)) index.set(slug,sight);
    }
  }
  return index;
}

export function findSightBySlug<T extends NamedSight>(
  sights: T[],
  slug: string | null,
): T | null {
  if (!slug) {
    return null;
  }
  return (
    sights.find(
      (sight) =>
        sightSlug(sight.name) === slug || legacySightSlug(sight.name) === slug,
    ) ?? null
  );
}

export function parseViewHash(rawHash: string): ViewHashState {
  const hash = rawHash.replace(/^#/, "");
  if (!hash) {
    return { landmarkSlug: null, rotationValue: null };
  }
  const params = new URLSearchParams(
    hash.includes("=") ? hash : `landmark=${hash}`,
  );
  return {
    landmarkSlug: params.get("landmark"),
    rotationValue: params.get("view"),
  };
}
