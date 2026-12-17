import { placesRequiringAllOwners, regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";

// Independent, linkable platform views. Targets stay above the previous
// elevated crossing / graded owner, including the Gesundbrunnen concourse.
type RingViewV406 = {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
};

export const ringViewsV406: Record<string, RingViewV406> = {
  "S-Bahnhof Gesundbrunnen": { position: [1425, 75, -3375], target: [1298, 17, -3304], fov: 50 },
  "S-Bahnhof Schönhauser Allee": { position: [3129.7, 65.0, -3348.1], target: [3046.2, 7.0, -3314.6], fov: 50 },
  "S-Bahnhof Prenzlauer Allee": { position: [3768.0, 65.0, -2722.7], target: [3747.2, 7.0, -2810.2], fov: 50 },
  "S-Bahnhof Greifswalder Straße": { position: [4736.0, 65.0, -2267.3], target: [4646.1, 7.0, -2262.8], fov: 50 },
  "S-Bahnhof Landsberger Allee": { position: [5659.9, 78.6, -971.9], target: [5675.1, 20.6, -1060.7], fov: 50 },
  "S-Bahnhof Storkower Straße": { position: [6384.2, 65.0, -321.3], target: [6346.9, 7.0, -403.3], fov: 50 },
  "S-Bahnhof Frankfurter Allee": { position: [6900.9, 65.0, 516.9], target: [6978.5, 7.0, 562.5], fov: 50 },
  "S-Bahnhof Ostkreuz": { position: [6645.9, 73.5, 1993.7], target: [6601.7, 15.5, 1882.6], fov: 50 },
  "S-Bahnhof Treptower Park": { position: [6158.2, 65.0, 2891.9], target: [6072.7, 7.0, 2920.1], fov: 50 },
  "S-Bahnhof Sonnenallee": { position: [5614.8, 65.0, 5335.8], target: [5597.0, 7.0, 5247.6], fov: 50 },
  "S-Bahnhof Neukölln": { position: [4810.1, 65.0, 5533.3], target: [4757.3, 7.0, 5606.2], fov: 50 },
  "S-Bahnhof Hermannstraße": { position: [3870.4, 65.0, 5864.9], target: [3923.8, 7.0, 5792.5], fov: 50 },
  "S-Bahnhof Tempelhof": { position: [665.6, 65.0, 5375.4], target: [750.4, 7.0, 5345.1], fov: 50 },
  "S-Bahnhof Südkreuz": { position: [-622.7, 71.5, 4728.4], target: [-519.1, 13.5, 4788.3], fov: 50 },
  "S-Bahnhof Schöneberg": { position: [-1374.5, 71.5, 4292.7], target: [-1422.9, 13.5, 4368.6], fov: 50 },
  "S-Bahnhof Innsbrucker Platz": { position: [-2071.6, 65.0, 4549.9], target: [-2138.7, 7.0, 4489.9], fov: 50 },
  "S-Bahnhof Bundesplatz": { position: [-2881.4, 65.0, 4464.8], target: [-2950.5, 7.0, 4522.5], fov: 50 },
  "S-Bahnhof Heidelberger Platz": { position: [-4145.7, 65.0, 4316.7], target: [-4146.7, 7.0, 4226.7], fov: 50 },
  "S-Bahnhof Hohenzollerndamm": { position: [-4901.3, 65.0, 3362.7], target: [-4896.6, 7.0, 3272.8], fov: 50 },
  "S-Bahnhof Halensee": { position: [-5545.5, 65.0, 2517.6], target: [-5541.1, 7.0, 2427.7], fov: 50 },
  "S-Bahnhof Westkreuz": { position: [-6104.1, 71.5, 1809.3], target: [-5995.2, 13.5, 1858.7], fov: 50 },
  "S-Bahnhof Messe Nord / ZOB": { position: [-6024.3, 65.0, 1021.8], target: [-5998.7, 7.0, 1108.1], fov: 50 },
  "S-Bahnhof Westend": { position: [-5860.6, 65.0, -124.6], target: [-5906.6, 7.0, -47.2], fov: 50 },
  "S-Bahnhof Jungfernheide": { position: [-4784.3, 65.0, -1348.8], target: [-4862.4, 7.0, -1393.5], fov: 50 },
  "S-Bahnhof Beusselstraße": { position: [-2748.3, 65.0, -1741.7], target: [-2825.7, 7.0, -1787.6], fov: 50 },
  "S-Bahnhof Westhafen": { position: [-1726.6, 65.0, -1927.5], target: [-1804.4, 7.0, -1972.9], fov: 50 },
  "S-Bahnhof Wedding": { position: [-214.2, 71.5, -2610.9], target: [-192.2, 13.5, -2698.2], fov: 50 },
};

// The two graded stations cross ordinary 512 m survey tile boundaries.
// Include the platform tips as well as the concourse before linked arrival.
for (const [name, ids] of Object.entries({
  "S-Bahnhof Gesundbrunnen": ["2_-7","3_-7"],
  "S-Bahnhof Landsberger Allee": ["11_-3","11_-2","10_-3"],
})) {
  regionalPlaceOwnersV380.set(name,ids);
  placesRequiringAllOwners.add(name);
}
