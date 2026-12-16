import { regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";

type View = { position: [number, number, number]; target: [number, number, number]; fov: number };

/** These 23 town halls are in the required model. Keep this camera table
 * independent of the full wall records and of any live district request. */
export const civicViewsV405: Record<string, View> = {
  "Rathaus Mitte": { position: [3627, 87, -121], target: [3522, 23, -181], fov: 48 },
  "Rathaus Tiergarten": { position: [-2104, 81, -1006], target: [-2215, 16, -954], fov: 48 },
  "Rathaus Wedding": { position: [-826, 141, -2989], target: [-952, 24, -3169], fov: 48 },
  "Rathaus Friedrichshain": { position: [6036, 124, 674], target: [6139, 15, 496], fov: 48 },
  "Rathaus Kreuzberg": { position: [837, 125, 2986], target: [921, 20, 2806], fov: 48 },
  "Rathaus Pankow": { position: [2155, 77, -5443], target: [2224, 20, -5525], fov: 48 },
  "Bezirksamt Prenzlauer Berg / Fröbelstraße": { position: [4175, 226, -2185], target: [3858, 13, -2432], fov: 48 },
  "Rathaus Weißensee": { position: [6625, 73, -4351], target: [6636, 8, -4473], fov: 48 },
  "Rathaus Charlottenburg": { position: [-4436, 155, 191], target: [-4251, 30, 46], fov: 48 },
  "Rathaus Wilmersdorf": { position: [-3934, 90, 3037], target: [-4007, 13, 3163], fov: 48 },
  "Rathaus Spandau": { position: [-11616, 144, -1835], target: [-11521, 10, -2070], fov: 48 },
  "Rathaus Steglitz": { position: [-3527, 71, 6729], target: [-3611, 20, 6777], fov: 48 },
  "Rathaus Zehlendorf": { position: [-7841, 131, 9577], target: [-7939, 8, 9367], fov: 48 },
  "Rathaus Schöneberg": { position: [-2050, 137, 3925], target: [-1974, 30, 3738], fov: 48 },
  "Rathaus Tempelhof": { position: [910, 82, 6404], target: [852, 9, 6279], fov: 48 },
  "Rathaus Neukölln": { position: [4114, 129, 4396], target: [4287, 9, 4251], fov: 48 },
  "Rathaus Treptow": { position: [7181, 78, 4199], target: [7265, 9, 4099], fov: 48 },
  "Rathaus Köpenick": { position: [13648, 80, 8592], target: [13648, 13, 8465], fov: 48 },
  "Rathaus Marzahn": { position: [11582, 62, -656], target: [11495, 6, -717], fov: 48 },
  "Rathaus Hellersdorf": { position: [15852, 73, -1821], target: [15793, 11, -1720], fov: 48 },
  "Rathaus Lichtenberg": { position: [7427, 58, 532], target: [7333, 7, 507], fov: 48 },
  "Bezirksamt Hohenschönhausen / Große-Leege-Straße": { position: [9707, 59, -5134], target: [9786, 8, -5190], fov: 48 },
  "Rathaus Reinickendorf": { position: [-3140, 142, -7678], target: [-3022, 9, -7900], fov: 48 },
};

export const districtViewsV405: Record<string, View> = {
  "Rathaus Friedenau am Breslauer Platz": { position: [-2472, 70, 5207], target: [-2538, 24, 5104], fov: 48 },
  "Großsiedlung Marzahn": { position: [14343, 149, -3075], target: [14097, 19, -3306], fov: 50 },
  "Hellersdorf Richtung Hönow": { position: [17249, 102, -1915], target: [17104, 17, -2023], fov: 48 },
  "Großer Wannsee – Westufer": { position: [-14043, 64, 9510], target: [-14094, 5, 9464], fov: 53 },
  "Großer Wannsee – Ostufer": { position: [-13211, 72, 9487], target: [-13101, 5, 9417], fov: 53 },
  "Pfaueninsel – Nordufer": { position: [-16919, 62, 8924], target: [-17043, 8, 8999], fov: 50 },
  "Schwanenwerder – Inselstraße": { position: [-13818, 68, 7726], target: [-13885, 7, 7626], fov: 51 },
};

// A direct link gives its own packet priority, including during mobile staging.
for (const [name, id] of Object.entries({
  "Rathaus Friedenau am Breslauer Platz": "city183--5_9",
  "Großsiedlung Marzahn": "marzahn405-23_-6",
  "Hellersdorf Richtung Hönow": "marzahn405-28_-4",
  "Großer Wannsee – Westufer": "wannsee-v405--28_18",
  "Großer Wannsee – Ostufer": "wannsee-v405--26_18",
  "Pfaueninsel – Nordufer": "wannsee-v405--34_17",
  "Schwanenwerder – Inselstraße": "wannsee-v405--28_14",
  "Schulfarm Insel Scharfenberg – Gymnasium": "schulfarm-scharfenberg-v405",
  "Schulfarm Scharfenberg – Neues Schulhaus": "schulfarm-scharfenberg-v405",
})) regionalPlaceOwnersV380.set(name, [id]);
