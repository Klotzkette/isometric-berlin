import { estateViewsV416 } from "./estateViewsV416";
import { legendsViewsV411 } from "./legendsViewsV411";
import { museumsViewsV411 } from "./museumsViewsV411";
import { wallsViewsV411 } from "./wallsViewsV411";
import { weddingViewsV411 } from "./weddingViewsV411";
import { schoolViewsV411 } from "./schoolViewsV411";
import { peopleViewsV411 } from "./peopleViewsV411";
import { riverViewsV410 } from "./riverViewsV410";
import { westViewsV410 } from "./westViewsV410";
import { mitteViewsV410 } from "./mitteViewsV410";
import { prenzViewsV410 } from "./prenzViewsV410";
import { kreuzViewsV410 } from "./kreuzViewsV410";
import { palacesViewsV409 } from "./palacesViewsV409";
import { potsdamBaseViewsV409 } from "./potsdamBaseViewsV409";
import { orbitalViewsV409 } from "./orbitalViewsV409";
import { boroughsViewsV409 } from "./boroughsViewsV409";
import { scienceViewsV409 } from "./scienceViewsV409";
import { placesRequiringAllOwners, regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";
import { potsdamBaseHostsV409 } from "./potsdamBaseIndexV409";
import { monumentViewsV406 } from "./monumentViewsV406";
import { institutionViewsV406, staticInstitutionViewsV406 } from "./institutionViewsV406";
import { ringViewsV406 } from "./ringViewsV406";
import { mobilityViewsV406 } from "./mobilityViewsV406";
import { civicViewsV405, districtViewsV405 } from "./districtViewsV405";
export { civicViewsV405, ringViewsV406, staticInstitutionViewsV406 };
import {mitteWestViewsV383} from "./mitteWestViewsV383";
import { potsdamerPlatzViewsV385 } from "./potsdamerPlatzViewsV385";
import {kollwitzKiezViewsV381} from "./kollwitzKiezViewsV381";
import {berlinPlaceViewsV380} from "./berlinPlaceViewsV380";
import { charlottenburgerTorViewsV379 } from "./charlottenburgerTorViewsV379";
import { tierparkEastViewsV379 } from "./tierparkEastViewsV379";
import { zooWestViewsV379 } from "./zooWestViewsV379";
import { historicArchitectureViewsV378 } from "./historicArchitectureViewsV378";
import { memorialViewsV378 } from "./memorialsV378Stops";
import { retailViewsV378 } from "./retailV378Index";
import { tegelViewsV378 } from "./tegelLandscapeViewsV378";
import { transportViewsV378 } from "./transportViewsV378";
import { waterwayViewsV378 } from "./waterwayViewsV378";

export const berlinPlaceViewsV378: typeof memorialViewsV378 = {
  ...legendsViewsV411, ...museumsViewsV411, ...wallsViewsV411, ...weddingViewsV411, ...schoolViewsV411, ...peopleViewsV411,
  ...riverViewsV410, ...westViewsV410, ...mitteViewsV410, ...prenzViewsV410, ...kreuzViewsV410,
  ...palacesViewsV409, ...potsdamBaseViewsV409, ...orbitalViewsV409, ...boroughsViewsV409, ...scienceViewsV409,
  ...institutionViewsV406, ...monumentViewsV406, ...mobilityViewsV406,
  ...civicViewsV405, ...districtViewsV405,
  ...estateViewsV416,
  ...charlottenburgerTorViewsV379,
  ...tierparkEastViewsV379,
  ...zooWestViewsV379,
  "Kurfürstendamm 17 – Hotel Boulevard": { position: [-2792,23,1552], target: [-2736,16,1554], fov: 48 },
  "Hardenbergstraße 21 – aletto Hotel": { position: [-2828,30,1298], target: [-2862,16,1328], fov: 48 },
  "Breitscheidplatz und Gedächtniskirche": { position: [-2369,91,1623], target: [-2480,21,1519], fov: 48 },
  ...historicArchitectureViewsV378,
  ...memorialViewsV378,
  ...retailViewsV378,
  ...tegelViewsV378,
  ...transportViewsV378, ...ringViewsV406,
  ...waterwayViewsV378,
  "Treptowers": { position: [6012, 62, 2490], target: [6049, 60, 2744], fov: 40 },
  "Hermannplatz in Neukölln": { position: [3576, 82, 3710], target: [3541, 3, 3610], fov: 51 },
  "Weserstraße – Fahrradstraße in Neukölln": { position: [3995, 32, 3585], target: [4031, 3, 3605], fov: 52 },
  "Weserstraße – südöstlicher Abschnitt": { position: [4748, 39, 4157], target: [4715, 3, 4129], fov: 52 },
  ...berlinPlaceViewsV380,
  ...kollwitzKiezViewsV381,
  ...mitteWestViewsV383,
  ...potsdamerPlatzViewsV385,
  "Bundesschlange am Moabiter Werder": { position: [-885,85,130], target: [-920,15,-20], fov: 58 },
  "Bundesinnenministerium am Moabiter Werder": { position: [-704,75,-112], target: [-579,21,-323], fov: 40 },
  // Bezirksamt Mitte mapped this venue for the election of 20 September 2026.
  "Wahllokal 2026 am Poststadion": { position: [-755,48,-1139], target: [-782.79,8,-1195.36], fov: 53 },
  "Poststadion im Fritz-Schloß-Park": { position: [-635,185,-981], target: [-900,9,-1230], fov: 51 },
};

// A named palace needs the matching park or city block in its first view.
// Subsequent neighbourhood packets remain independent of this arrival gate.
for (const [name, {target:[x,,z]}] of Object.entries(palacesViewsV409)) {
  const block = potsdamBaseHostsV409.find(({bounds:[w,n,e,s]}) => x>=w && x<e && z>=n && z<s);
  const owners = regionalPlaceOwnersV380.get(name);
  if (name === "Heilandskirche Sacrow") {
    // The municipal boundary crosses two retained Wannsee parcels.
    regionalPlaceOwnersV380.set(name,["outer187--37_19","outer187--38_19"]);
    placesRequiringAllOwners.add(name);
  } else if (block && owners && !owners.includes(block.id)) {
    // Older shared links must open on the same paving and riverbank as
    // the new views from Luisenplatz and the Alte Fahrt.
    const forecourt = name === "Brandenburger Tor Potsdam" ? "havel410-luisen"
      : name === "Museum Barberini" || name === "Stadtschloss Potsdam" ? "havel410-ufer" : undefined;
    regionalPlaceOwnersV380.set(name,[block.id,...owners,...(forecourt ? [forecourt] : [])]);
    placesRequiringAllOwners.add(name);
  }
}
