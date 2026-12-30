import { describe, expect, test } from "bun:test";

import {
  FEATURED_SIGHT_NAMES,
  SIMULATION_START_SIGHT_NAMES,
  SIMULATION_START_STORAGE_KEY,
  featuredSights,
  findSightBySlug,
  indexPlaceSearch,
  nextSimulationStartSight,
  parseViewHash,
  sightSlug,
} from "../src/viewNavigation";

describe("view navigation", () => {
  test("keeps the rail to five curated sights without shrinking the catalog", () => {
    const catalog = [
      { name: "Luiseninsel" },
      ...FEATURED_SIGHT_NAMES.map((name) => ({ name })),
      { name: "Quadriga mit Victoria" },
    ];

    expect(featuredSights(catalog).map((sight) => sight.name)).toEqual([
      ...FEATURED_SIGHT_NAMES,
    ]);
    expect(catalog).toHaveLength(7);
  });

  test("normalizes German sight names for portable deep links", () => {
    expect(sightSlug("Reichstagsgebäude")).toBe("reichstagsgebaude");
    expect(sightSlug("Bahnhof Berlin Friedrichstraße")).toBe(
      "bahnhof-berlin-friedrichstrasse",
    );
    expect(
      findSightBySlug(
        [{ name: "Reichstagsgebäude" }, { name: "Siegessäule" }],
        "siegessaule",
      )?.name,
    ).toBe("Siegessäule");
    expect(
      findSightBySlug(
        [{ name: "Bahnhof Berlin Friedrichstraße" }],
        "bahnhof-berlin-friedrichstra-e",
      )?.name,
    ).toBe("Bahnhof Berlin Friedrichstraße");
    expect(
      findSightBySlug(
        [{ name: "Queer Rainbow Memorial Berlin" }],
        "queer-rainbow-memorial-berlin",
      )?.name,
    ).toBe("Queer Rainbow Memorial Berlin");
  });

  test("parses landmark hashes and ignores obsolete flat-map mirroring", () => {
    expect(parseViewHash("#landmark=brandenburger-tor&view=N&flip=1")).toEqual({
      landmarkSlug: "brandenburger-tor",
      rotationValue: "N",
    });
    expect(parseViewHash("#bundeskanzleramt")).toEqual({
      landmarkSlug: "bundeskanzleramt",
      rotationValue: null,
    });
  });

  test("unavailable or obsolete storage still yields a valid opening", () => {
    expect(nextSimulationStartSight()).toBe(SIMULATION_START_SIGHT_NAMES[0]);
    expect(nextSimulationStartSight({
      getItem: () => { throw new Error("blocked"); },
      setItem: () => { throw new Error("blocked"); },
    })).toBe(SIMULATION_START_SIGHT_NAMES[0]);
    expect(nextSimulationStartSight({
      getItem: () => "retired place",
      setItem: () => {},
    })).toBe(SIMULATION_START_SIGHT_NAMES[0]);
  });

  test("uses a different civic start on every reload and wraps safely", () => {
    const values = new Map<string, string>();
    const storage = {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    };

    expect(nextSimulationStartSight(storage)).toBe("Bundeskanzleramt");
    expect(nextSimulationStartSight(storage)).toBe("Brandenburger Tor");
    expect(nextSimulationStartSight(storage)).toBe("Berliner Philharmonie");
    expect(nextSimulationStartSight(storage)).toBe("Berlin Hauptbahnhof");
    expect(nextSimulationStartSight(storage)).toBe("Kaiser-Wilhelm-Gedächtniskirche");
    expect(nextSimulationStartSight(storage)).toBe("Rotes Rathaus");
    expect(nextSimulationStartSight(storage)).toBe("Neue Nationalgalerie");
    expect(nextSimulationStartSight(storage)).toBe("Bundeskanzleramt");
    expect(values.get(SIMULATION_START_STORAGE_KEY)).toBe(
      SIMULATION_START_SIGHT_NAMES[0],
    );
  });
});

describe("place lookup", () => {
  const names = ["Park am Hauptbahnhof", "Hauptbahnhof", "Treptowers", "Alexanderplatz",
    "Schloßstraße", "Schönhauser Allee", "Brandenburger Tor", "Treptowers"];
  const lookup = indexPlaceSearch(names.map(name => ({ name })));
  const results = (query: string) => lookup(query).map(place => place.name);

  test("normalizes names and abbreviations and gives the exact place priority", () => {
    expect(results("Hbf")).toEqual(["Hauptbahnhof", "Park am Hauptbahnhof"]);
    expect(results("Alex")).toEqual(["Alexanderplatz"]);
    expect(results("schlossstrasse")).toEqual(["Schloßstraße"]);
    expect(results("allee schoenhauser")).toEqual(["Schönhauser Allee"]);
    expect(results("Brandenburg Gate")).toEqual(["Brandenburger Tor"]);
    expect(results("Trept-owers")).toEqual(["Treptowers"]);
    expect(sightSlug("Schönhauser Allee")).toBe("schonhauser-allee");
  });

  test("falls back to a single typo for full words and suppresses unrelated short matches", () => {
    for (const typo of ["Trept Towers", "Treptowres", "Treptowrs", "Treptowars"]) {
      expect(results(typo)).toEqual(["Treptowers"]);
    }
    expect(results("Brandenbugrer Tor")).toEqual(["Brandenburger Tor"]);
    expect(results("Tox")).toEqual([]);
    expect(results("...")).toEqual([]);
    expect(results("Treptwrs")).toEqual([]);
  });
});
