# NOTICE

This project, **Isometric Berlin**, is an independent, derivative work
inspired by **Isometric NYC** by Andy Coenen.

## Stadtlicht

The startup map uses the original project image in `dzi/regierungsviertel/startup-map.jpg`.
The archived illustration `berlin.webp` is an AI-generated artist’s impression of Berlin.
The 3D scene uses the source data credited below. Manrope is distributed
under the [SIL Open Font License 1.1](src/app/public/manrope-license.txt).

## Upstream

- Repository: <https://github.com/cannoneyed/isometric-nyc>
- Website: <https://isometric.nyc>
- Write-up: <https://cannoneyed.com/projects/isometric-nyc>
- License: MIT, © 2025 Andy Coenen

The project scaffolding (directory layout, agent-guidance files,
documentation structure, `pyproject.toml` shape) follows the upstream
NYC project. All Berlin-specific code, data, models, and rendered
tiles are produced independently for this repository.

## Data sources used by this project (additive fusion)

- **Berlin heritage and public art, v1.0.291.** [Evidence by site](docs/heritage-v411.md)
  includes the [portrait register](docs/people-v411.md), [walls](docs/walls-v411.md),
  [school and park](docs/school-v411.md), [courts and Domfriedhof](docs/wedding-v411.md)
  and [Museum Island](docs/museums-v411.md). Map data © [OpenStreetMap
  contributors](https://www.openstreetmap.org/copyright), ODbL 1.0,
  via Geofabrik. Buildings and boundary data from Geoportal Berlin, with
  the data licences and dated records linked in the site notes.
  Sculpture inventories, archival photographs and architectural references
  inform the procedural models. No third-party photos are distributed.

- **Historic Potsdam and Berlin neighbourhoods, v1.0.290.** See the
  [site sources and modelling limits](docs/neighbourhoods-v410.md).
  They include Geoportal Berlin, the retained project surveys and
  © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)
  under ODbL 1.0, via Geofabrik. The [Potsdam register](docs/potsdam-v410.md)
  includes the Brandenburg extract dated 16 December 2026. Reference
  photographs are not embedded in the street or building geometry.

- **Berlin, Potsdam, Kleinmachnow and the A10 in v1.0.289.** The
  [regional source notes](docs/region-v409.md) document the Berlin and
  Brandenburg extracts from Geofabrik, © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)
  (ODbL 1.0). The additional [Berlin detail](docs/boroughs-v409.md) and
  [airport corridor](docs/science-v409.md) also use Geoportal Berlin's
  official locality, building and tree data with the credits specified in
  the linked records. See the [municipal sources](docs/potsdamBaseV409.md),
  [architectural references](docs/palaces-v409.md) and [orbital sources](docs/orbital-v409.md)
  for contributions, display estimates and reproduction instructions.

- **Berlin architecture and landscapes in v1.0.285.** [Town halls](docs/townhalls-v405.md), [Mitte and the eastern housing estates](docs/marzahn-mitte-v405.md), [Schulfarm Scharfenberg and northern Berlin](docs/scharfenberg-v405.md) and [the Wannsee shores and islands](docs/wannsee-v405.md) use Geoportal Berlin LoD2, DOP20, surface and terrain data and © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under the ODbL. The linked records distinguish measured building parts, mapped paths and landings from estimated window divisions, finishes, planting and other illustrative details.


- The updated SportPark Poststadion geometry and Fritz-Schloß-Park trees use Berlin's public tree survey and LoD2, OpenStreetMap footprints, the 2026 Berlin true orthophoto and GeoBasis-DE/LGB elevation data. The shapes and colours are interpreted for this viewer. [Survey details and licences](docs/fritz-sportpark-v390.md)

- **Urban landmarks and public places in v1.0.258.** Model geometry draws on the Berlin monument register, official LoD2 building surfaces, street surveys, terrain and canopy models, and Berlin orthophotos. © OpenStreetMap contributors supplied mapped public paths, streets, railways, retail sites and structures under ODbL 1.0. WSA Spree-Havel and the Berlin bridge register supplied bridge measurements. War-graves registers, cemetery authorities, public operators and historical records inform the individual site descriptions. The linked reports identify each source and its extent. [Location reports and data references](docs/berlin-landmarken-und-stadtwege-v378.md) · [OpenStreetMap attribution](https://www.openstreetmap.org/copyright)

- **Building exteriors in v1.0.257.** Land Berlin supplied the textured Berlin LoD2 model with 2013 oblique imagery and the 2014 geometry update. The historical Berlin layer hosted by 3DCityDB provided wall-aligned reference views. Geoportal Berlin supplied current LoD2 and ALKIS building records. © OpenStreetMap contributors supplied mapped building and entrance attributes under ODbL 1.0. Architectural, photographic and operator references for individual buildings are recorded in the facade survey. The application draws geometric interpretations of the source observations. [Official historical dataset](https://fbinter.stadt-berlin.de/fb_daten/beschreibung/lod2.html) · [Survey and individual source records](docs/grosse-gebaeude-fassaden-v377.md)

- **Berlin allotment gardens (v1.0.240):** The [Berlin allotment inventory](https://daten.berlin.de/datensaetze/kleingartenbestand-berlin-wfs-350d69ef),
  [ALKIS](https://daten.berlin.de/datensaetze/alkis-berlin-amtliches-liegenschaftskatasterinformationssystem-wfs-66e083ae),
  [ATKIS](https://daten.berlin.de/datensaetze/atkis-basis-dlm-prasentationsdienst-wfs-d4316e05),
  [2026 true orthophotos](https://daten.berlin.de/datensaetze/digitale-farbige-trueorthophotos-2026-dop20rgbi-wms-3801a94c)
  and [2020 vegetation heights](https://daten.berlin.de/datensaetze/vegetationshohen-2020-umweltatlas-b3a1d6a1)
  are from Geoportal Berlin. OpenStreetMap contributors (ODbL-1.0) supply mapped
  paths and vegetation. Display interpretations and coverage are described in
  [the allotment notes](docs/allotments-v360.md).

- **Berlin transit:** [VBB Verkehrsverbund Berlin-Brandenburg GmbH](https://unternehmen.vbb.de/digitale-services/datensaetze/)
  provides timetable, stop and access records under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  [Berlin's BVG WFS](https://gdi.berlin.de/services/wfs/oepnv_ungestoert) provides the bus-network cross-check
  under dl-de-zero-2.0. OpenStreetMap contributors (ODbL-1.0) supply supplemental routes and stairs.
  Model scope and sources are recorded for [bus berths](docs/bus-stops-v334.md),
  [rail access](docs/rail-access-v334.md), [elevated stations](docs/named-elevated-stations-v334.md)
  and [Katzengrabensteg](docs/katzengrabensteg-v334.md).

- **District court facades:** Berlin LoD2 and the Berlin heritage office guide
  the facade relief at [Wedding](docs/wedding-court-v333.md) and
  [Charlottenburg](docs/charlottenburg-court-v333.md). External photographs
  are referenced in those notes. Ornament dimensions and colors are estimates.

- **Public amenities:** Berlin Geoportal, Polizei Berlin, Berliner Wasserbetriebe
  and Berliner Bäder-Betriebe supply public location records. OpenStreetMap
  (ODbL-1.0) supplies mapped shop, mailbox, basin and equipment identities.
  Individual source links, admission rules and estimated display details are
  recorded in [the public amenities notes](docs/public-amenities-v332.md).

- **Regierungsviertel material study (v1.0.197):** The Bundestag building
  history and the owner's v285 Reichstag photograph guide the sandstone.
  Federal Government architecture photographs (Stefan Müller and
  Bundesregierung/Krünkelfeld) and the owner's v287 views guide the Chancellery.
  Steinhof Restaurierung and the Landesdenkmalamt Berlin document the gate.
  The visual references remain external and the material values are illustrative.
  [Individual references](docs/government-materials-v311.md)

- **Nordbahnhof, Helmholtzplatz and Danziger Straße (v1.0.197):** Retained
  LoD2 and DGM1 from Geoportal Berlin (dl-de/zero-2-0) and OpenStreetMap
  (ODbL-1.0) anchor the local refinements. The Landesdenkmalamt, Bezirksämter
  Mitte and Pankow, WICONA and MYJUMP supply external architectural and place
  references. [Site-specific credits and fit](docs/north-context-v312.md)

- **Europacity rail and signage (v1.0.197):** Retained OpenStreetMap
  (ODbL-1.0), Geoportal Berlin DGM and bDOM (dl-de/zero-2-0) and Berlin's
  bridge register anchor the crossing. DKB's campus photograph and the SAP
  entrance contractor Atanassow document the modelled signs. Placement and
  small fittings use the estimates recorded with the source data.
  [Rail and sign references](docs/europacity-rail-v313.md)

- **BND art and Otto-Weidt-Platz (v1.0.197):** The federal art inventory
  documents Ulrich Brüschke’s *0° Breite* and Stefan Sous’s untitled Corten work.
  Berlin's orthophoto and surface model (dl-de/zero-2-0) anchor the open courts.
  The Berlin Senate and retained OpenStreetMap (ODbL-1.0) document the granite
  fountain and its location. [Art, fountain and site references](docs/public-art-v314.md)

- **Charité and Scheunenviertel (v1.0.165):** Berlin LoD2 (dl-de/zero-2-0)
  and retained OpenStreetMap (ODbL-1.0) anchor complete source geometry and
  mapped entrances. Museum references: Rustler Schriever Architekten /
  Architektenkammer Berlin and Berliner Medizinhistorisches Museum, photographs
  by Marcus Ebener. The previously credited Schibo Ruska reference remains
  CC BY-SA 4.0. Charité's public bridge account supports the elevated crossing.
  All photographs remain external references; no pixels are bundled. Small
  fittings and bridge clearances are labelled estimates. See [v265 evidence
  and checks](docs/charite-scheunen-v265.md) and the packaged reference ledger.

- **Prenzlauer Berg, gate embassies and allotments (v1.0.164):** Retained Berlin
  LoD2 (dl-de/zero-2-0) and OpenStreetMap (ODbL-1.0) anchor these refinements.
  Gewobag / Sabine Dobre and Stiftung Planetarium Berlin / Natalie Toczek
  supply external Wasserturm and planetarium references.
  UK Government Art Collection exterior photography (© Crown Copyright),
  Moore Ruble Yudell and Borgert Architekten (photograph Franz Brück) supply
  external reference only; no image is bundled or used as a texture. Existing
  US Schlaier/public-domain and French Geoprofi Lars/CC BY-SA4.0 notices remain.
  Small architectural fittings and cultivation groups are display estimates.
  Complete sources, exact replacement receipts and garden clearances are in
  [the v264 evidence](docs/sites-gardens-v264.md) and the packaged reference ledger.

- **Transport ministry and Scharnhorststraße heating plant (v1.0.157):**
  Retained Berlin LoD2 (dl-de/zero-2-0) anchors the historic ministry, its two
  Max Dudler additions and the heating plant. The BMV supplies the current
  address; Max Dudler's project gallery and BMH IBW Architekten support the
  architectural interpretation. Gallery photographs remain reference-only,
  with copyright retained by Max Dudler / the project photographers. BEW's
  project and construction accounts and LAGetSi's 26 October 2022 permit
  support the two 35 m steel stacks, positioned at retained OpenStreetMap
  nodes 12361082516 and 12361082517 (ODbL-1.0). The obsolete 150 m chimney
  is already absent from the delivered local geometry; no source is deleted.
  Small facade and stair dimensions are estimates. Individual URLs and
  licences ship in `visual_reference_attribution.json`; see
  [source receipts and checks](docs/invaliden-civic-v257.md).

- **Columbiahalle (v1.0.157–v1.0.158):** User-provided facade and concert
  photographs and three recordings, supplied 21 October 2026, guide the exterior
  and a bounded illustrative concert. Original photographs remain references
  only. At the owner's request the recordings are included as compact silent
  H.264 derivatives, loaded individually on demand, without audio tracks and
  with their original aspect ratios. Retained Berlin LoD2 (dl-de/zero-2-0)
  and OpenStreetMap (ODbL-1.0) anchor the shell and mapped entrances. Venue
  identity: Columbiahalle Gastro- und Betriebs GmbH. See [original media
  receipts](docs/columbiahalle-v257.md) and [additional recordings and
  references](docs/columbiahalle-v258.md).

- **Littenstraße, Alexanderplatz and Leipziger Straße (v1.0.157):**
  Retained Berlin LoD2 (dl-de/zero-2-0) and OpenStreetMap (ODbL-1.0)
  anchor all additions. Courthouse and restaurant references: Landesdenkmalamt
  Berlin (09011278, 09011253; LDA-Archiv, Bittner 2008), Landgericht Berlin II
  and Zur letzten Instanz – Sperling OHG. CUBIX: Tchoban Voss Architekten,
  photographs © Klemens Renner. RathausPassagen: WBM; tenant identities:
  Deiters and BowlingCenter am Roten Rathaus. TV tower entrance: TV-Turm GmbH.
  Alte Münze and Palais: LDA 09020051 and operator account. Leipziger Straße:
  Berlin Mitte 2019 study, WBM 3/2024 and Bundesministerium der Finanzen.
  External photographs: Jörg Zägel, *Berlin, Mitte, Molkenmarkt, Münze 02*
  (2009); Jwaller, *B-Molkenmkt* (2008); Axel Mauruszat,
  *Leipziger-Str-40+41* (2014), each CC BY-SA 3.0. Individual source and
  licence links ship in `visual_reference_attribution.json`. No reference
  pixels or protected plans are bundled; small fitting dimensions are
  estimates. See [scope and evidence](docs/mitte-architecture-v257.md).

- **Nilpferdhaus and Reichstag (v1.0.156):** Retained Berlin LoD2
  (dl-de/zero-2-0) and OpenStreetMap (ODbL-1.0) remain the geometric sources.
  Zoo Berlin, schlaich bergermann partner and Glas Trösch support the
  hippopotamus-house recognition; aerial reference © SNOWBOUND via SBP.
  Bundestag and Berlin Mitte distinguish the existing visitor containers
  from the planned BIZ and provide unity-flag dimensions. Bronze base
  photograph: Sir James, CC BY-SA 3.0, already credited individually.
  The memorial follows Stiftung Denkmal, Dani Karavan and the retained
  Mike Peel photograph, CC BY-SA 4.0; exhibition reference © Stiftung Denkmal.
  Small fittings and paving outlines are estimates; no reference pixels,
  protected plans or exhibition texts are bundled. See
  [evidence and validation](docs/reichstag-zoo-v256.md).

- **Playgrounds, Zoo and Tierpark (v1.0.155):** Berlin's official GRIS
  playground inventory, retrieved 20 October 2026, is licensed
  [dl-de-zero-2.0](https://www.govdata.de/dl-de/zero-2-0). Twenty unique
  playground records are ranked by gross cadastral area, not net playable area.
  Explicitly requested additional sites are separately identified. Retained
  OpenStreetMap (ODbL-1.0) and Berlin LoD2 (dl-de/zero-2-0) anchor boundaries,
  mapped equipment, paths, enclosures and buildings. Zoo/Tierpark operator
  publications guide recognition only; no photographs or illustrated plans
  are redistributed. Unmeasured small dimensions remain display estimates.
  See [selection, sources and checks](docs/playgrounds-zoo-v255.md).

- **Six main streets and ordinary houses (v1.0.154):** Retained Berlin LoD2
  (dl-de/zero-2-0) and the 29 September 2026 OpenStreetMap extract (ODbL-1.0)
  supply existing facade planes, commercial-use points, road courses, traffic
  controls and explicit material tags. Shop fittings, small curb dimensions and
  centreline-to-verge signal offsets are display estimates. No tenant-name
  assertion or reference image is bundled. See [evidence and checks](docs/main-streets-v254.md).

- **Gymnasium Steglitz courtyard (v1.0.151):** Five additional owner-supplied
  courtyard photographs guide the rear Aula, clock gable, modern school wing,
  gym context and sports court. Berlin LoD2 (dl-de/zero-2-0) and retained
  OpenStreetMap (ODbL-1.0) remain the geometric sources. No supplied photograph
  or photographic texture is redistributed. Unmeasured decorative dimensions,
  court markings and furnishings are bounded visual estimates.

- **Schools and Choriner courtyards (v1.0.150):** Retained Berlin LoD2
  (dl-de/zero-2-0) and OpenStreetMap (ODbL-1.0) supply the complete source geometry.
  The owner's October 2026 Gymnasium Steglitz photographs, the
  [school's virtual tour](https://rundgang.gymnasiumsteglitz.de/#g281),
  [official inspection](https://dashboard.gymnasiumsteglitz.de/f/Bericht-06Y13.pdf)
  and [KLW renovation account](https://www.klw-berlin.de/gymnasium-steglitz/)
  guide its facade and actual courtyard sports hall.
  John-Lennon's exterior reference is
  [Kvikk, 3 March 2013](https://commons.wikimedia.org/wiki/File:Berlin_Mitte_Zehdenicker_Stra%C3%9Fe_17_(09080444).JPG),
  [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
  Choriner Höfe recognition follows
  [Frank Schiffer](https://frankschiffer.com/projekte/haus-aus-stein/),
  [HAAS](https://haas-architekten.de/projekte/wohnbauten/choriner-hoefe) and
  [Collignon](https://www.collignonarchitektur.com/de/projekte/choriner-hoefe);
  the distinct Zehdenicker Straße 7A follows its
  [Gewobag project record](https://www.gewobag.de/bauen-in-berlin/bauprojekte/zehdenicker-strasse-7-a-in-prenzlauer-berg/).
  These are external references, not bundled photographs or plans; no free
  image-reuse licence is asserted for institutional or supplied photographs.
  Small dimensions and colours remain procedural estimates. Exact audited
  earlier facade estimates are replaced while all measured geometry survives.
  See [scope, evidence and validation](docs/schools-courtyards-v250.md).

- **Embassies, civic sites, Steglitz and Kulturforum (v1.0.146):** Retained
  OpenStreetMap identities/footprints (ODbL-1.0), Berlin LoD2 and official
  DGM1/DOP evidence (dl-de/zero-2-0), and the cited institutional, architectural
  and heritage accounts guide these bounded refinements. Small facade, memorial
  and street fittings are procedural estimates; the Willy-Brandt-Haus retains
  its delivered 21 m display height rather than claiming a newly measured shell.
  No reference photographs, plans, image pixels or photographic textures ship.
  See [Nordic Embassies and KAS](docs/nordic-kas-v246.md),
  [Steglitz](docs/steglitz-details-v246.md),
  [Gemäldegalerie and Piazzetta](docs/kulturforum-piazzetta-v246.md), and
  [civic-site evidence](geo_data/regierungsviertel/civic-v246-source.json).
  Green headquarters photograph: [Molgreen, 30 October 2024](https://commons.wikimedia.org/wiki/File:20241030_xl_1220-B%C3%BCndnis_90_Die_Gr%C3%BCnen_Parteizentrale,_Platz_vor_dem_Neuen_Tor_1,_Berlin.jpg),
  [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
  Gymnasium Steglitz photograph: [Muns, 18 May 2012](https://commons.wikimedia.org/wiki/File:120518-Gymnasium-Steglitz-Heesestra%C3%9Fe.JPG),
  [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
  [Robert-Koch-Denkmal](https://bildhauerei-in-berlin.de/bildwerk/robert-koch-denkmal-7894/):
  Detlev J. Pietzsch, 2009; [Spiegelwand](https://bildhauerei-in-berlin.de/bildwerk/spiegelwand-5559/):
  Susanne Kähler, 2009; both photographs via Bildhauerei in Berlin,
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  Piazzetta photographs: [© BBR / Cordia Schlegelmilch, 2012](https://www.museum-der-1000-orte.de/bauwerke/bauwerk/piazzetta)
  and [© Staatliche Museen zu Berlin / Maximilian Meisse](https://www.smb.museum/museen-einrichtungen/kulturforum/besuch-planen/lageplan/).
  These and the official [Willy-Brandt-Haus exterior](https://www.willy-brandt-haus.de/fileadmin/user_upload/Das_Haus/Architektur-Willy-Brandt-Haus-4.jpg)
  and [Rosa-Luxemburg-Stiftung account/views](https://www.rosalux.de/news/id/43270/neubau-eroeffnet)
  are external references only; no free image-reuse license is asserted.
  The already credited Fridolin freudenfett / Peter Kuley Gemäldegalerie image
  (CC BY-SA 3.0) remains a reference. Complete per-source records are appended
  to the packaged Wikimedia and additional-reference attribution manifests.

- **Museum-island bridges (v1.0.143):** Retained OpenStreetMap footprints and
  street attributes (ODbL-1.0) and Berlin monument records guide the three
  bounded bridge refinements. Small structural/ornamental dimensions and
  colours remain illustrative. No photographs or textures are bundled.
  See [sources and validation](docs/spree-bridges-v243.md).

- **Spree bridges (v1.0.142):** Retained OpenStreetMap bridge outlines and road
  attributes (ODbL-1.0), the Berlin bridge inventory and Landesdenkmalamt
  descriptions guide bounded bridge refinements. Untagged vertical dimensions,
  railing members and paint intervals are display estimates. No photographs or
  textures are bundled. See [evidence](docs/spree-bridges-v242.md).

- **Staatsbibliothek Unter den Linden and Quartier 207 (v1.0.141):** Retained
  Geoportal Berlin LoD2 (dl-de/zero-2-0), OpenStreetMap (ODbL-1.0) and primary
  architectural accounts support the bounded building refinements. Unmeasured
  facade fittings and colours are procedural estimates; reference photographs
  are not bundled. See [source evidence](docs/refinements-v241.md).

- **Staatsoper and Hotel de Rome (v1.0.140):** Retained Berlin LoD2
  (dl-de/zero-2-0) and OpenStreetMap identities (ODbL-1.0), public heritage
  and architectural accounts, and individually credited reference views guide
  the bounded facade corrections. Complete measured envelopes remain retained;
  unsurveyed fittings and material colours are display estimates. No photographs
  or photographic textures ship. See [sources and validation](docs/refinements-v240.md).

- **District town halls (v1.0.127):** The 23 pre-2001 borough sites include
  the twelve present main administrative seats. Identity and architectural cues
  use official Berlin district/heritage records. Building geometry uses retained
  Berlin LoD2 and OpenStreetMap; unmeasured fallback heights, colors and facade
  subdivisions remain display estimates. No photographic textures are used.
  See [site inventory and primary sources](docs/townhall-inventory-v227.md) and
  [scope and validation](docs/refinements-v227.md).
- **Kreuzberg, Friedrichshain, A103 and old-Mitte pavements (v1.0.126):**
  Retained official ALKIS district boundaries and Berlin LoD2 buildings
  (dl-de/zero-2-0), together with retained OpenStreetMap road, pavement and
  material records (ODbL-1.0), anchor this bounded refinement. Unsurveyed
  glazing and bridge-height details remain display estimates. Original source
  geometry and prior models remain retained; no photographic textures ship.
  See [scope, sources and verification](docs/refinements-v226.md).

- **District houses, Uber Arena and Warschauer Straße (v1.0.125):** Retained
  Berlin LoD2 source sheets (dl-de/zero-2-0) and OpenStreetMap envelopes and
  attributes (ODbL-1.0) anchor the refinement. The Wilmersdorf selection uses
  the official ALKIS Ortsteil boundary (dl-de/zero-2-0, retrieved 16 October 2026).
  Unsurveyed window treatment,
  station structural subdivisions and lettering remain procedural estimates;
  cited public architectural accounts support recognition. No photographs or
  photographic textures ship. See [district appearance](docs/district-houses-v225.md)
  and [arena/station sources and ownership](docs/arena-station-v225.md).

- **Nationalgalerie terrace sculptures (v1.0.121):** OpenStreetMap contributors
  (ODbL-1.0) supply the retained anchors for Alexander Calder's *Têtes et Queue*
  and Henry Moore's *Archer*. Owner photographs guide independent simplified
  procedural models; no photographs, scans or textures are bundled. Artwork
  identities and material/dimensional facts were checked against the museum,
  Calder Foundation and Bildhauerei in Berlin. See [sources, attribution and
  dimensional qualifications](docs/nationalgalerie-sculptures-v221.md).

- **Theatre neighbourhood corners (v1.0.119):** Retained Berlin LoD2 and heritage identities anchor two exact facade corrections. Kvikk’s Albrechtstraße 12 photograph (30 April 2012, CC BY-SA 3.0) and the already credited Jörg Zägel Mori-Ôgai photograph guide original procedural recognition details. No imagery is bundled. See [references and estimates](docs/theatre-corners-v219.md).

- **Cattelan exhibition (v1.0.117):** Owner-supplied October 2026 photographs and video guide original simplified procedural representations of Maurizio Cattelan’s NIGHT exhibition. Artworks remain © Maurizio Cattelan; this independent scene is not a scan or official exhibition reconstruction. No photographs, video, portraits or font assets are bundled. Retained Berlin LoD2 anchors the building. See [sources and estimates](docs/cattelan-v217.md).

- **LEGOLAND entrance (v1.0.116):** OpenStreetMap attraction identity (ODbL-1.0), retained Berlin LoD2 and DOP 2025 (dl-de/zero-2-0), operator directions and the credited July 2022 Commons photographs by Singlespeedfahrer (CC0 1.0) guide the procedural entry and current giraffe. No imagery is bundled. LEGO/LEGOLAND names identify the depicted place; this independent model is not endorsed by the operator. See [source and estimate record](docs/legoland-v216.md).

- **Hospital and Kieler Eck correction (v1.0.115):** Retained Berlin LoD2, official DOP/bDOM and mapped OpenStreetMap identities anchor the bounded roof and facade corrections. Original source records remain retained; obsolete roof interpretations are replaced only at explicitly identified owners. Public architectural references guide estimated facade details. See [scope and source records](docs/refinements-v215.md).

- **Hospital and neighbourhood refinements (v1.0.114):** Retained Berlin LoD2
  (dl-de/zero-2-0), OpenStreetMap (ODbL-1.0), cited hospital/architect accounts
  and individually credited free photographs anchor the bounded additions.
  Unsurveyed facade fittings remain recognition estimates. The red medical
  helicopter and repeatable flight are original requested illustrations, not
  actual operator branding or a real flight procedure. No photographic textures
  ship. See [scope and source records](docs/refinements-v214.md).

- **Old-Mitte source-surface appearance (v1.0.113):** Retained Geoportal Berlin
  LoD2 wall and roof planes (dl-de/zero-2-0) and strictly associated OpenStreetMap
  material/colour attributes (ODbL-1.0) guide the bounded appearance correction.
  Directional light and untagged material separation are graphic interpretations;
  existing generic windows are not claimed as surveyed openings. No new imagery
  is distributed. See [evidence and limits](docs/alt-mitte-appearance-v213.md).

- **Citywide presentation (v1.0.111):** Existing Berlin LoD2 envelopes
  (dl-de/zero-2-0) and retained OpenStreetMap colour/material attributes
  (ODbL-1.0) remain the source basis. Generic plaster/stone palettes and
  height-relative light are illustration choices, not a new facade survey.
  No new photographs, textures or geographic data are bundled. See
  [scope and verification](docs/city-polish-v211.md).

- **Sunken venues and Charlottenburger Tor (v1.0.101):** Official Berlin DGM1
  and retained LoD2 geometry (dl-de/zero-2-0), mapped OpenStreetMap site/wing
  boundaries (ODbL-1.0), and cited heritage/operator descriptions anchor the
  bounded corrections. Ground interpolation, transition aprons and unsurveyed
  seating or roof fittings remain documented display interpretations. Existing
  architectural detail and unrelated terrain are retained. See the
  [release evidence](docs/release-v1.0.101-review.md).

- **Named parks, Panke, Tegel, Spandau and Köpenick (v1.0.98):** Retained
  OpenStreetMap geometry (ODbL-1.0), official Berlin LoD2 and DGM1
  (dl-de/zero-2-0), and cited heritage/operator descriptions supply the source
  basis. Sculpture, facade fittings and unsurveyed dimensions are documented
  recognition estimates. Full previous evidence remains; the erroneous Tegel
  shore patch has a bounded correction receipt. See
  [the release evidence](docs/release-v1.0.98-review.md).

- **Linden corridor frontages (v1.0.97):** Retained Berlin LoD2 walls and
  OpenStreetMap street/owner identities anchor the bounded architectural
  additions. Heritage, parliamentary and architect descriptions guide material
  and facade recognition. Unsurveyed opening positions remain documented
  display estimates; all previous source geometry stays intact. No new
  photograph or photographic texture is distributed. See the
  [release evidence](docs/release-v1.0.97-review.md).

- **Teufelsberg and Drachenberg (v1.0.95):** Berlin DGM1 and LoD2
  (dl-de/zero-2-0) anchor terrain and measured station envelopes; OpenStreetMap
  (ODbL-1.0) supplies source plans and the open plateau. Radome recognition is
  explicitly distinguished from coarse measured roof proxies. The four people,
  kite patterns, wind and ribbon motion are original illustrative additions,
  not surveyed current occupancy. External free visual references retain their
  individual credits. See [scope and verification](docs/release-v1.0.95-review.md).

- **Kreuzberg, airports and western lakes (v1.0.94):** Retained Berlin LoD2
  and DGM terrain (dl-de/zero-2-0), together with full OpenStreetMap source
  routes, shores, islands and building footprints (ODbL-1.0). Dedicated
  architectural fittings and unsurveyed road widths are recognition estimates.
  Existing source credits remain available; no photographic pixels are used
  as scene textures. See [the release evidence](docs/release-v1.0.94-review.md).

- **Zionskirchplatz and Arkonaplatz (v1.0.93):** Retained Berlin LoD2 walls and
  DGM terrain (dl-de/zero-2-0) combine with OSM streets, paths and public-space
  anchors (ODbL-1.0). Facade subdivisions, material colours and representative
  flea-market fittings are documented display estimates. Existing source
  geometry and earlier frontage details remain. Free photographs are external
  visual references, individually credited in both Wikimedia manifests; no
  photograph or photographic texture ships. See [scope and verification](docs/release-v1.0.93-review.md).

- **Central approaches and station details (v1.0.92):** Existing Berlin LoD2
  (dl-de/zero-2-0) and OSM (ODbL-1.0) envelopes and anchors remain the metric
  basis. Small portal, railing, sign and roof-member subdivisions are documented
  reference-guided display estimates. The exact coarse Zoo entrance canopy owner
  is retained in evidence and replaced only by its open source-bound model.
  Freely licensed photographs remain external references, individually credited
  in both Wikimedia manifests; no photographic pixels are distributed.
  See [scope and verification](docs/release-v1.0.92-review.md).

- **Rail, northern neighbourhoods and Grunewald (v1.0.90):** Retained OpenStreetMap
  routes, administrative boundaries, buildings and public-space geometry (ODbL-1.0)
  combine with official Berlin LoD2 and DGM1 (dl-de/zero-2-0). Source-derived heights
  are distinct from approximate station grades, untagged facade subdivisions and
  unnamed cemetery markers. Only audited exact coarse owners are replaced by
  complete named source models; terrain corrections retain source plan vertices.
  External freely licensed photographs are individually credited in both Wikimedia
  manifests, with no pixels bundled. See [northern coverage](docs/north-city-v190.md),
  [northern sites](docs/north-sites-v190.md), [parks](docs/park-sites-v190.md) and
  [release review](docs/release-v1.0.90-review.md).

- **Volksbühne, Suhrkamp, Pfefferberg and Alexanderplatz (v1.0.89):** Retained
  Berlin LoD2 source sheets (dl-de/zero-2-0) and OpenStreetMap identities
  (ODbL-1.0) anchor bounded architectural additions and the Räuberrad's exact
  mapped position. Heritage/operator accounts guide recognition; unmeasured
  facade subdivisions, colours and sculpture proportions are documented
  interpretations. External freely licensed references by Gerd Eichmann,
  Lukas Beck, New York-air, Carl Ha, Fridolin freudenfett and Bahnfrend are
  individually credited in both Wikimedia manifests. Photographs remain
  reference-only; no photographic pixels or textures ship. Existing source
  models and public-space courses remain intact. See [Volksbühne](docs/volksbuehne-v189.md),
  [Suhrkamp/Pfefferberg](docs/suhrkamp-pfefferberg-v189.md) and
  [Alexanderplatz](docs/alexanderplatz-v189.md).

- **District facades and western squares (v1.0.88):** Retained Berlin LoD2,
  ALKIS district boundaries and DOP2025 (dl-de/zero-2-0), together with
  OpenStreetMap street, building and garden geometry (ODbL-1.0), anchor the
  bounded refinements. Generic window rhythms, small roof/facade members and
  basin dimensions are documented display estimates. All previous city
  packets and attributions remain. UraniaeV's 2019 Urania photograph and
  Roy Zuo's dated 2024 condition reference (CC BY-SA 4.0), and
  Singlespeedfahrer's 2022 Lützowplatz fountain photograph (CC0), are credited
  individually in both Wikimedia manifests. No photographic pixels are
  distributed. See [district facades](docs/district-facades-v188.md),
  [western squares](docs/west-squares-v188.md) and
  [Urania/Lützowplatz](docs/urania-luetzow-v188.md).

- **Finite outskirts and landmark recognition (v1.0.87):** The retained
  29 September 2026 Geofabrik Berlin extract supplies exact OSM building,
  street, water, woodland and Tierpark feature courses (ODbL-1.0). Berlin LoD2
  supplies known measured building parts and envelopes (dl-de/zero-2-0).
  Operator, university, district and heritage accounts guide independently
  authored recognition. Unmeasured facade divisions, structural annotations,
  generic outer terrain and woodland-tree placement remain documented display
  estimates. Source conflicts retain their original profiles and explicit
  treatment; all prior city packets remain. No new photograph, protected site
  plan or image texture is distributed. See [coverage](docs/outskirts-v187.md),
  [western landmarks](docs/west-landmarks-v187.md),
  [southwest landmarks](docs/southwest-landmarks-v187.md) and
  [Tierpark/Köpenick](docs/east-landmarks-v187.md).

- **Alt-Mitte facade review (v1.0.86):** The complete retained ALKIS/LoD2 and
  OSM catalogue anchors the former-district selection and source wall edges.
  All previous sources remain. Small profiles and window light/shadow are
  procedural display interpretation, not newly surveyed windows or ornament.
  No additional imagery is distributed. See [inventory and limits](docs/alt-mitte-v186-audit.md).

- **Schools and neighbourhood accents (v1.0.85):** Existing Berlin LoD2/terrain
  (dl-de/zero-2-0) and retained OSM ways/owners (ODbL-1.0) anchor the small
  additions. Unsurveyed facade/seat/plant sections remain display estimates;
  original source models and packets remain intact. Andreas Praefcke's May 2008
  *Berlin Markthalle VI Fassade Ackerstrasse 2.jpg* (CC BY 3.0) is an external
  reference only, credited in both Wikimedia manifests. No photographic pixels
  are bundled. See [schools](docs/schools-v185.md),
  [public places](docs/public-places-v185.md), [north](docs/north-v185.md) and
  [southern streets](docs/south-kiez-v185.md).

- **Southern city and architectural refinement (v1.0.83):** Retained OSM
  footprints/roads (ODbL-1.0), Berlin LoD2 and DGM1 (dl-de/zero-2-0) supply
  bounded geometry and relief. Official museum, court, heritage and artist
  descriptions guide recognition. Source disagreements and unmeasured facade,
  roof and sculpture subdivisions remain explicitly documented estimates.
  Freely licensed external reference photographs are credited in both Wikimedia
  manifests; no new photographic pixels are shipped. See
  [coverage](docs/city-coverage-v183.md), [courts](docs/justice-palace-v183.md),
  [gallery and sculpture](docs/spree-nationalgalerie-v183.md).

- **Ringbahn neighbourhoods, Steglitz and civic outlines (v1.0.82):** The retained
  29 September 2026 Geofabrik Berlin extract supplies OpenStreetMap footprints
  and road/path courses (ODbL-1.0); official Berlin LoD2 supplies measured
  building surfaces and envelopes (dl-de/zero-2-0). Official Berlin spring-2025
  orthophotography is visual QA only. Published operator, heritage and artwork
  records guide recognition details; unmeasured facade/scaffold subdivisions,
  missing heights and widths remain labelled display estimates. The owner's
  Kreisel photographs remain reference-only. Colin Smith's *Rathaus Steglitz
  (Steglitz Town Hall)* photograph is credited under CC BY-SA 2.0 in both
  Wikimedia manifests. No photographic pixels or textures are bundled.
  See [ring scope and sources](docs/ring-city-v182.md),
  [Steglitz evidence](docs/steglitz-v182.md) and
  [civic recognition evidence](docs/city-recognition-v182.md).

- **Outer connections and Ringbahn stations (v1.0.80):** The retained OSM
  extract supplies exact street and station outlines (ODbL-1.0); available
  Berlin LoD2 evidence supplies source heights (dl-de/zero-2-0). Inferred road
  widths, unsourced envelope heights and added Kreisel frame divisions remain
  explicitly labelled display estimates. No photograph or texture is bundled.
  See [connectors](docs/outer-connectors-v180-sources.md) and
  [stations](docs/ring-stations-v180-sources.md).

- **Thin outer outlines (v1.0.79):** exact OpenStreetMap routes and footprints
  from the retained Geofabrik Berlin extract, ODbL-1.0. Messe Berlin, the Berlin
  Senate and the Kreisel developer supply published envelope heights; unmapped
  vertical subdivisions remain labelled display estimates. No photographs or
  textures are bundled. See [sources](docs/outer-thin-outlines-v179-sources.md).

- **Four Zionskirchplatz frontages (v1.0.75):** The retained Berlin LoD2/OSM
  owners receive thin, source-bound facade details. Two external references,
  Oh-Berlin.com's 2011 corner photograph (CC BY 2.0) and Ansgar Koreng's 2016
  panorama (CC BY-SA 3.0 DE), guide independently authored colours and
  subdivisions. Both are credited in both Wikimedia manifests; no photo pixels
  are bundled. The old Café 103 mark is explicitly historical. See
  [scope and sources](docs/zionskirchplatz-v175.md).


- **BND, Bernauer Straße, Zionskirche and Weinbergspark (v1.0.74):**
  Retained Berlin LoD2 and OSM geometry anchor the headquarters, church and
  present-day memorial. Complete official museum surfaces replace exactly two
  older estimated OSM envelopes. The missing BND upper hierarchy and church
  spire use published architecture facts; height-source conflicts and local
  ornament estimates are documented. The playground material boundary uses
  the official Berlin spring-2025 orthophoto (dl-de/zero-2.0), clipped to retain
  mapped sandpits, pitches and paths. Reference photographs by Jan Kleihues /
  Stefan Müller (CC BY-SA 4.0), Olaf Kosinsky (CC BY-SA 3.0 DE), Ansgar Koreng
  (CC BY 3.0 DE), Roland Arhelger and Traktorminze (CC BY-SA 4.0) are individually
  credited in both Wikimedia manifests. No photographs or plan images are
  bundled. Existing source packets and all unrelated details remain unchanged.
  See [sources and verification](docs/release-v1.0.74-review.md).


- **Zoo and City West (v1.0.65):** Complete Berlin LoD2 buildings and retained
  OSM identities anchor Bahnhof Zoo, Amerika Haus, Kranzler Eck, Huthmacher-Haus,
  Schleusenkrug and the Zoo grounds. OSM supplies platform courses, paths,
  habitat boundaries and ponds. The Zoo's proprietary visitor map is not
  traced or bundled. Thin facades, hall glazing, furniture and habitat rock
  relief are documented procedural estimates. Freely licensed reference
  photographs are individually credited in both Wikimedia manifests and remain
  reference-only. Earlier city geometry and street packets are preserved;
  only explicitly identified coarse owners are replaced by complete source
  models. See [release review](docs/release-v1.0.65-review.md).

- **Neuer See, Spanish Embassy and Siegessäule gatehouses (v1.0.64):**
  Berlin LoD2 supplies retained building geometry, OpenStreetMap anchors the
  café site, lake, pier and children's sandpits, and official Berlin DOP spring
  2025 supports local alignment and the explicitly recorded toilet-height
  conflict. Official operator and heritage descriptions guide recognition
  detail. Inspected Commons references supply additive material and facade
  cues, with every photographer and licence mirrored in the source and public
  Wikimedia manifests. Café references are by Lear 21 and Fridolin freudenfett
  (CC BY-SA 4.0) and Schlaier (public-domain dedication). Embassy references are
  by Marek Śliwecki (CC BY-SA 4.0) and Sargoth (public domain); gatehouse
  references are by Me677 (public domain) and Paul Korecky (CC BY-SA 2.0).
  All photographs remain
  reference-only; no photographic pixels, crops, fonts or textures are bundled.
  Seasonal furniture, boats and canopies, fine facade subdivisions and the
  one-storey toilet display height are documented estimates. Existing city
  detail and full mobile drawn geometry remain intact. See the
  [source and release review](docs/release-v1.0.64-review.md).

- **Berlin squares and City West streets (v1.0.63):** Berlin LoD2 supplies
  retained building surfaces and OpenStreetMap supplies current feature,
  street, basin and access identities. Official operator, artist and heritage
  descriptions guide independently authored recognition detail. New external
  Wikimedia references are by Lukas Beck (CC BY-SA 4.0), Manfred Brückels
  and Enrico Mevius (CC BY-SA 3.0) for the eastern fountains/clock; Gellerj
  with perspective correction by Arch2all (CC BY-SA 3.0), Dosseman
  (CC BY-SA 4.0), OTFW, Berlin and Manfred Brückels (CC BY-SA 3.0) for
  KaDeWe, Wittenbergplatz and Ernst-Reuter-Platz; and Bgabel, Arild Vågen
  (CC BY-SA 3.0) and Fridolin freudenfett (CC BY-SA 4.0) for Hackescher Markt,
  the Hackesche Höfe and Rosenthaler Platz. All eleven per-file records are
  mirrored in the source and public Wikimedia manifests. They remain
  reference-only: no photographic pixels, font or texture are bundled.
  The displayed intact Schwebender Ring is a documented reconstruction choice,
  not a claim about the active 2026 construction site. Facade subdivisions,
  fountain jets and the KaDeWe glass-roof proportions remain display estimates.
  See the [source and release review](docs/release-v1.0.63-review.md).


- **City West and Karl-Marx-Allee (v1.0.61):** official Berlin LoD2 and retained
  OpenStreetMap identities anchor the refined tower and avenue geometry.
  The Europa-Center operator documents its ten-metre rotating star; LANGHOF
  and Hofmann Naturstein document the contrasting Upper West and Zoofenster
  facade materials. Europa-Center photographs by Manfred Brückels
  (CC BY-SA 3.0) and Ole Neitzel (CC BY-SA 4.0), and a view of both Breitscheidplatz
  towers by Fridolin freudenfett (CC BY-SA 4.0), guide procedural recognition
  detail. Karl-Marx-Allee references by H.Helmlechner (CC BY-SA 4.0) and
  Colin Smith (CC BY-SA 2.0) distinguish the domed and stepped tower pairs. Individual credits are mirrored in the Wikimedia manifests.
  Fine facade subdivisions remain display interpretations. Existing source
  records and unrelated geometry are retained; no photographic texture is
  bundled or loaded. See the [release/source review](docs/release-v1.0.61-review.md).


- **Kulturforum and northern railway (v1.0.60):** Berlin LoD2 supplies the
  retained complete concert-hall and museum shells. OpenStreetMap anchors the
  entrances, rail courses, tunnel mouths, Döberitzer Grünzug and its paths.
  Grün Berlin distinguishes the opened green corridor from later works.
  Photographs by Membeth (CC0), Ansgar Koreng, Raimond Spekking and Renya66
  (CC BY-SA 4.0), and Manfred Brückels (CC BY-SA 3.0) guide concert-hall
  materials and recognition details. Museum references are by Marsupium and
  Oursana (CC0) and Fridolin freudenfett / Peter Kuley (CC BY-SA 3.0);
  Falk2 (CC BY-SA 3.0) guides the open northern mainline portal.
  Per-file credits are mirrored in the Wikimedia manifests. Rail grades,
  structural member sizes and fine facade subdivisions remain display
  estimates. Original sources and exact terrain outside the railway cuts are
  retained. No photograph or photographic texture is bundled or loaded.
  See the [source and release review](docs/release-v1.0.60-review.md).

- **Bounded surrounding-city outlines (v1.0.59):** 85 official Berlin LoD2
  kilometre tiles supply 37,556 parent footprints and vertical source
  envelopes outside the retained v1.0.58 city. The Geofabrik Berlin extract
  dated 29 September 2026 supplies additional uncovered OSM building outlines,
  mapped road courses, water, parks and rail. Source hashes, tile URLs and
  feature identities accompany the small independently loaded chunks.
  ALKIS Ortsteile establish the complete Moabit and Prenzlauer Berg boundary
  additions; the other requested connecting areas are explicitly versioned
  presentation lobes. LoD2 and ALKIS use dl-de/zero-2-0; OSM uses ODbL 1.0.
  Flat outer terrain, untagged road widths, untagged OSM building heights and
  the neutral palette are labelled display estimates. The new buildings are
  intentionally simple massing, with a separate two-metre block interpretation
  in Minecraft. This does not replace or simplify any existing central-city
  model, street, shoreline or landmark. No photograph or texture is added.
  See the [bounded source and reproduction contract](docs/data.md#surrounding-city-outlines-v1059).

- **Eastern Charité / university campus and Fernsehturm pavilions (v1.0.55):**
  Berlin LoD2 source identities, outlines and roof evidence anchor the added
  anatomy institutes, Humboldt Graduate School and veterinary campus buildings.
  The Tieranatomisches Theater retains the unmodified coarse source beside a
  documented display correction for its main body, drum and dome. Official
  monument and HU descriptions distinguish the permanent buildings from the
  temporary Audimax II. Campus references by Manfred Brückels and Kvikk
  (CC BY-SA 3.0), Immanuel Giel (public domain), and Bernd Czyborra / Schibo
  (CC BY-SA 4.0) guide the individual historic facades. Complete LoD2 pavilion
  sheets and LDA entry `09065023`
  anchor the Fernsehturm entrance wings and folded roofs. Conbrio and Dieter
  Brügmann photographs (CC BY-SA 3.0) guide its glazing and gallery details;
  individual credits are mirrored in both Wikimedia manifests. No photograph,
  crop or photographic texture is bundled. Fine subdivisions remain display
  estimates. See the [release source review](docs/release-v1.0.55-review.md).

- **Gedächtniskirche visual correction (v1.0.54):** opposing freely licensed
  reference photographs by W. Bulach, Pymouss and Geoprofi Lars (CC BY-SA 4.0),
  alongside the retained Hwyrd reference, establish the open octagonal
  belfry, gabled upper faces, stepped copper fracture, unequal west-side
  turrets, circular west opening and elevated eastern ruin arches. Existing
  OSM identities, source-wing plans and published ensemble heights remain
  the anchors. Unpublished intermediate dimensions and individual masonry
  details remain procedural display estimates. All six additional inspected
  files have individual credits in both Wikimedia manifests and the
  [visual audit](docs/gedaechtniskirche-visual-audit-v154.md). No photograph,
  crop or photographic texture is bundled or loaded.

- **Kaiser-Wilhelm-Gedächtniskirche and Bikini Berlin (v1.0.53):** the
  church ensemble retains OSM ways `15218371`–`15218375` and its documented
  71 m ruined tower, 20.5 m octagonal church and 53.3 m hexagonal bell tower.
  Bikini Berlin retains all 103 mapped OSM building parts under current way
  `364457341`; earlier display prisms `64457341` and `-5419303` remain
  recorded beside the refined model. Local facade grids, masonry, clock and
  crown subdivisions are procedural display interpretations, not surveys.
  External photographs by Hwyrd, Bahnfrend and Alice Wiegand (CC BY-SA 4.0)
  guide material and recognition detail. Their individual credits are mirrored
  in both Wikimedia manifests and the [reference catalogue](references/wikimedia/README.md).
  No photograph, crop or photographic texture is bundled or loaded.
  See [church source distinctions](docs/gedaechtniskirche-v153.md) and
  [Bikini Berlin source distinctions](docs/bikini-berlin-v153.md).

- **Potsdamer / Leipziger Platz and Wilhelmstraße (v1.0.51):** complete
  official LoD2 wall/roof sheets retain the Mall, Voßpalais, plaza perimeter,
  old/new Environment Ministry, Forum tower, Haus Huth and Hyatt envelopes.
  Primary architect and institutional accounts identify materials and frontage
  hierarchy; licensed Commons photographs guide procedural recognition detail.
  The Czech Embassy keeps its source envelope beneath bronze glazing and
  folded granite bands. The Alter Dessauer figure retains its OSM anchor.
  Individual author, file and licence records are mirrored in both Wikimedia
  manifests. No photograph or texture is bundled. Bay widths, ornament and
  sculpture anatomy are display interpretations, not measured facade surveys.
  See the [release source review](docs/release-v1.0.51-review.md) and its
  building-specific source records.

- **Schillerdenkmal, Gendarmenmarkt (v1.0.45):** the retained OSM node
  `262457570` anchors Reinhold Begas's marble monument. Landesdenkmalamt
  Berlin and Bildhauerei in Berlin establish the six-step octagonal base,
  8 m socle, 2.95 m poet, four allegories, basins, lion masks and iron enclosure.
  Nine external Commons photographs by Anil Öztas, Ladiszlai and Manfred
  Brückels (CC BY-SA 4.0 / 3.0) guide procedural anatomy, drapery and ornament;
  their individual credits are mirrored in both manifests. Intermediate
  dimensions remain display estimates. No photograph or texture is bundled.
  See [sources and conflicts](docs/schiller-monument-v145.md).

- **Mitte landmarks (v1.0.38):** retained LoD2 walls, roofs and OSM identities
  anchor HU, Maxim Gorki Theater, Neue Wache, the Gendarmenmarkt ensemble and
  Humboldt Carré / Hengeler Mueller at Behrenstraße 42. Original low fallback
  blocks and generalized closed roofs remain retained beside documented
  display corrections. The Neue Wache hall and oculus are open; the Kollwitz
  figure is procedural recognition geometry. Bebelplatz keeps its sealed glass
  aperture and empty shelves. The Gendarmenmarkt square follows official
  evidence for the completed 2025 paving. Generic Mitte facades use existing
  material and storey evidence. Local member dimensions are not a facade survey.
  Six additional external Commons photographs by Ansgar Koreng, Daniel Schwen,
  World3000, Jörg Zägel and Max Christophel / Project Motion are individually
  credited in both manifests. No photograph or photographic texture is bundled.
  See [Neue Wache](docs/neue-wache-v138.md), [HU and Gorki](docs/gorki-building-v138.md),
  [Gendarmenmarkt](docs/gendarmenmarkt-v138.md) and
  [Behrenstraße 42 / Mitte](docs/behren42-mitte-v138.md).

- **Pariser Platz and western Unter den Linden (v1.0.30):** retained ALKIS
  cadastral parcels anchor the western public-space envelope; OSM road,
  sidewalk, plaza, grass and gravel features determine the source partition.
  Eastern pavement infill, continuous widths where tags are absent, kerb
  dimensions and colours are documented display reconstruction. Original
  source data and authored gardens are retained; no photograph is added.
  See [evidence and validation](docs/brandenburg-approach-v130-review.md).

Per owner policy this project uses **additive data fusion** across
all permitted sources (see [`docs/data.md`](docs/data.md) and
[`AGENTS.md`](AGENTS.md) §4):

- **Humboldthafen, economic ministry and Invalidenfriedhof (v1.0.14):**
  original LoD2 and OSM records remain retained. The first scene uses the correct
  harbour footprints; H3's measured inner wall and lower source roofs resolve its
  covered courtyard. PBP's built-project account and official DOP 2025 support
  the interpretation. Original ministry wall/roof surfaces and the official
  aerial guide its historic and modern roofs and solar strip; unpublished roof
  subdivisions and module spacing remain display estimates. Minecraft restores
  29 existing mapped grave markers, while the detailed Scharnhorst tomb remains
  intact. No new photograph or runtime texture is bundled. See the
  [harbour source contract](docs/humboldthafen-buildings-refinement.md),
  [ministry source contract](docs/economic-ministry-refinement-v114.md),
  [release review](docs/release-v1.0.14-review.md) and
  [cemetery audit](docs/invalidenfriedhof-audit-v114.md).

- **Potsdamer Platz traffic tower (v1.0.12):** the retained OSM way
  `241572310` and its original perimeter anchor the modern replica. Berlin's
  transport history and the sculpture inventory support the 8.50 m height,
  five supports, glazed cabin, clocks and horizontal signals. Local dimensions,
  orientation and the slow light cycle are explicitly approximate display
  choices. Three external CC BY-SA 4.0 photographs by BugWarp and Luis Alvaz
  are individually credited in both manifests; no photograph is bundled.
  See [evidence and signal uncertainty](docs/potsdamer-traffic-tower.md).

- **BahnTower, Musikinstrumentenmuseum and Spreebogen bank (v1.0.11):**
  the original tower prisms, museum parts, mapped park and river records remain
  preserved. Original LoD2 roof planes correct flattened crowns and the museum's
  basement-to-street height error; the separate entrance pavilion is retained.
  Rooflights, facade subdivisions, the geometric DB sign and intermediate
  landscape grades are documented display reconstruction. Four newly inspected
  Commons photographs of the tower are individually credited in both manifests;
  existing licensed museum and park references are reused without bundling photos.
  See [BahnTower evidence](docs/db-tower-refinement.md),
  [museum correction](docs/music-museum-correction-v111.md) and
  [Spreebogen evidence](docs/spreebogen-bank-refinement.md).

- **Friedrichstraße and Schiffbauerdamm architecture (v1.0.10):** all 52
  existing LoD2 prism records remain retained. The 2 March 2026 official tile
  adds the Admiralspalast's 205 original wall/roof surfaces, with explicit
  vertical translations preserving the existing viewer ground. Berlin's
  monument inventory, restoration architects and the building operators
  support facade identities and materials; ordinary bay dimensions and
  ornament are procedural estimates. Eight inspected Commons photographs by
  Matt Cec, Jörg Zägel, Ansgar Koreng, Dguendel and Molgreen are individually
  credited in both manifests. See
  [source and architecture evidence](docs/friedrichstrasse-architecture-refinement.md).

- **Pergamonmuseum, Neues Museum and Alte Nationalgalerie (v1.0.10):** all
  26 official LoD2 parts and the prior OSM records remain retained. The
  Landesdenkmalamt, Staatliche Museen zu Berlin and David Chipperfield
  Architects provide building and restoration evidence. The open
  Nationalgalerie portico, glazed Neues Museum courts, roof ornaments and
  local member sizes are source-labelled procedural additions. Seven
  inspected CC BY-SA 4.0 photographs by HerrAdams, Raimond Spekking, Roy Zuo,
  Ad Meskens and Bahnfrend are credited individually. The misnamed *Berlin
  Neues Museum from Berliner Dom 02.jpg* depicts Alte Nationalgalerie and is
  identified accordingly. See [source conflicts](docs/museum-triad-refinement.md).

- **Berliner Dom, Altes Museum and granite bowl (v1.0.10):** all eighteen
  official LoD2 source parts and prior OSM records remain retained, including
  the separate overlapping portico. The cathedral's architecture account,
  Staatliche Museen zu Berlin, the monument inventory, Bildhauerei in Berlin
  and official DOP 2025 support the bounded procedural subdivisions. The
  Dom's 98 m complete silhouette is a published dimension; intermediate
  cupola and lantern dimensions are display estimates. The bowl at exact
  OSM node `376689138` is red granite, with a published 6.9 m diameter.
  Five references by Alexander Hüsing, Chainwit., Ansgar Koreng,
  Janericloebe and Times are individually credited. The three v1.0.10 groups
  add twenty external reference records (251 total in each manifest);
  photographs, crops and textures are not bundled or loaded. See
  [Dom and museum evidence](docs/dom-altes-museum-refinement.md) and the
  [complete per-file credit catalogue](references/wikimedia/README.md).

- **3D building models (LoD2) — Berlin:**
  [Geoportal Berlin / FIS-Broker](https://daten.berlin.de/datensaetze/3d-gebaeudemodelle-lod2-berlin),
  licensed under
  [Datenlizenz Deutschland – Zero – Version 2.0](https://www.govdata.de/dl-de/zero-2-0).
  No attribution legally required; provided here for transparency.

- **ALKIS / DOP / DGM (optional support layers) — Berlin:**
  Geoportal Berlin, dl-de/zero-2-0.

- **Berlin tree catalogues, public lighting and 1989 Wall route:**
  bounded official WFS extracts from Geoportal Berlin, licensed under
  dl-de/zero-2-0. These anchor individual tree dimensions where recorded,
  lamp positions/types and the Vorderlandmauer trace.

- **Berlin 3D Mesh Model 2025:** official photogrammetric geometry and
  aerial textures from the June 2025 survey, downloaded from the
  [Berlin 3D Downloadportal](https://www.businesslocationcenter.de/berlin3d-downloadportal/).
  Use and modification are permitted under the portal's
  [license terms](https://www.businesslocationcenter.de/berlin3d-downloadportal/resources/terms/terms.de.html).
  Required provider credit: **Berlin Partner für Wirtschaft und
  Technologie GmbH**. Raw OBJ/texture archives remain gitignored; the
  repository contains only bounded, compressed WebGL derivatives.

- **OpenStreetMap:** © OpenStreetMap contributors, licensed under the
  [Open Database License (ODbL) v1.0](https://opendatacommons.org/licenses/odbl/1-0/).
  See <https://www.openstreetmap.org/copyright>.

  The bounded building-attribute supplement in
  `src/app/src/buildingAttributeSource.json` also derives from OpenStreetMap.
  It retains selected public building/roof material, colour and floor-count
  tags with source way identities and retrieval provenance. LoD2 remains the
  geometry authority. Equal floor subdivisions and material-only colour
  swatches are procedural display estimates; mapped counts do not establish
  individual window positions.

- **Heidestraße / Otto-Weidt-Platz (v1.0.9):** 140 retained LoD2 and OSM
  parts receive source-labelled facade subdivisions across 21 groups. KSP
  Engel identifies the older KPMG building at Heidestraße 58; Staab and the
  Autobahn GmbH imprint identify its headquarters at Heidestraße 15. The
  BUWOG, Budapester Höfe and QH buildings remain separate architectural
  families. Floor counts and materials follow the documented source roles;
  windows and loggia members remain procedural, not surveyed. Four inspected
  Commons references by NutzerAusBerlin (CC0), Definitiv (CC BY 4.0) and
  Singlespeedfahrer (CC0) are credited individually in both manifests.
  See [corridor evidence](docs/europacity-architecture-refinement.md).

- **50Hertz and EINZ refinements (v1.0.9):** the original five 50Hertz LoD2
  parts retain metric footprints and maximum heights. Current OSM way
  `1224022429` and 50Hertz's seven-floor announcement supplement the completed
  extension; its prior default 21 m record stays preserved beside an explicitly
  estimated 31 m display height. The two coarse pitched roof envelopes are
  subdivided into the photographed flat plates and bounded service housings.
  LOVE / kadawittfeldarchitektur and Züblin provide architectural and completion
  evidence. Two inspected June 2026 photographs by Roy Zuo (CC BY-SA 4.0)
  are credited in both manifests; no image is bundled. The misplaced EINZ
  podium overlay is removed while its source parts remain. See
  [evidence and source conflicts](docs/fifty-hertz-refinement.md).

- **Bellevue and Großer Stern refinements (v1.0.8):** original Geoportal
  LoD2 wall/roof planes preserve all fourteen palace parts and the permanent
  presidential office footprint. DOP 2025 and the Federal President's
  [palace account](https://www.bundespraesident.de/DE/amt-und-aufgaben/amtssitze/schloss-bellevue/schloss-bellevue_node.html),
  [office account](https://www.bundespraesident.de/DE/amt-und-aufgaben/bundespraesidialamt/gebaeude/gebaeude_node.html)
  and [renovation information](https://www.bundespraesident.de/DE/amt-und-aufgaben/amtssitze/baumassnahmen-am-berliner-amtssitz/baumassnahmen-am-berliner-amtssitz_node.html)
  support the established architectural fabric. The office's coarse conical
  LoD2 roof is subdivided inside its source envelope into the photographed
  glass lantern and outer roof rim. No unverified current scaffold or future
  competition proposal is reproduced.
  Bildhauerei in Berlin's [Bismarck record](https://bildhauerei-in-berlin.de/bildwerk/bismarck-denkmal-4617/)
  and [Moltke record](https://bildhauerei-in-berlin.de/bildwerk/moltke-denkmal-5323/)
  support materials, figures and historic changes; both use exact OSM nodes.
  Lost Bismarck reliefs/fountains remain absent. Moltke's published historic
  11.5 m height is not presented as a current survey: the replacement uses an
  explicitly documented photo-based current pedestal estimate.
  Eight Commons photographs are credited individually in both manifests and
  [the reference catalogue](references/wikimedia/README.md), including
  Achim Raschka's *Siegessäule TopView6.JPG* (CC BY-SA 3.0). Photographs are
  references only; no textures are bundled. See [Bellevue evidence](docs/bellevue-refinement.md)
  and [monument evidence](docs/bismarck-moltke-refinement.md).

- **Abgeordnetenhaus and Gropius Bau architecture:** the
  [Berlin parliament architecture record](https://www.parlament-berlin.de/das-haus/architektur),
  its [building brochure](https://www.parlament-berlin.de/media/download/541),
  the [Landesdenkmalamt Abgeordnetenhaus entry](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09096004)
  and [Gropius Bau entry](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09031246)
  support the facade materials and storey/window order. The Gropius Bau keeps
  all four delivered LoD2 parts and their heights. Abgeordnetenhaus keeps the
  exact main footprint, six courtyard holes and six separate annexes. Its
  official main part incorrectly reports only 3 m height, also confirmed in
  the 2 March 2026 source tile; the replacement wall and centre heights are
  documented photo-proportioned display estimates, not surveyed dimensions.
  Visual references are the parliament's official press facade photograph
  by Peter Thieme and Manfred Brückels's
  [Gropius Bau Berlin 1.jpg](https://commons.wikimedia.org/wiki/File:Gropius_Bau_Berlin_1.jpg)
  (CC BY-SA 3.0; reference-only, credited in both Wikimedia manifests).
  No photograph or texture is bundled. See
  [Abgeordnetenhaus evidence](docs/abgeordnetenhaus-refinement.md) and
  [Gropius Bau evidence](docs/gropius-bau-refinement.md).

- **Jakob-Kaiser-Haus and Marie-Elisabeth-Lüders-Haus architecture:** the
  Bundestag's [Jakob-Kaiser-Haus account](https://www.bundestag.de/besuche/architektur/kaiserhaus/architektur/architektur-198866)
  establishes the eight-house structure, separate northern and southern
  blocks, varied courts and the connections between houses 2/6 and 4/8.
  [gmp's houses 4 and 8 record](https://www.gmp.de/de/projekte/398/jakob-kaiser-haus-abgeordnetenburos-des-deutschen-bundestages-hauser-4-und-8)
  documents limestone, cedar and folding exterior shading. The Bundestag's
  [Marie-Elisabeth-Lüders-Haus account](https://www.bundestag.de/besuche/architektur/luedershaus/architektur)
  supports the library rotunda, circular hearing-room opening, coffered hall
  roof and exterior stair reading; its old extension schedule is not used as
  evidence of present-day construction status. Berlin LoD2 and OSM remain
  the metric and identity anchors. The current LoD2 Jakob-Kaiser-Haus north
  block has incomplete upper-storey coverage on its eastern side, also verified
  in the 2 March 2026 CityGML. Its added upper wing retains the exact eastern
  portion of the existing podium plan and its courtyard hole. The 22 m eaves
  height is a display estimate based on the Bundestag's overall architectural
  description, not a surveyed height for this wing. The original source podium
  remains unchanged, and pedestrian collision follows the displayed supplement.
  External visual QA uses Matthias Süßen's
  [*Jakob-Kaiser-Haus-2025-06-msu-6595.jpg*](https://commons.wikimedia.org/wiki/File:Jakob-Kaiser-Haus-2025-06-msu-6595.jpg)
  and [*Jakob-Kaiser-Haus-2025-06-msu-6620.jpg*](https://commons.wikimedia.org/wiki/File:Jakob-Kaiser-Haus-2025-06-msu-6620.jpg)
  ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)), plus the
  already credited *Lueders-haus.jpg* and *M E Lueders Haus.jpg* (CC BY-SA 3.0).
  Local facade articulation is procedural, non-surveyed recognition detail;
  no new photograph or photographic texture is bundled or loaded.

- **Humboldthafen building ensemble architecture:** [KSP Engel](https://www.ksp-engel.com/projekte/humboldt-hafen-eins)
  and project manager [KVL](https://www.kvlgroup.com/referenzen/humboldthafen-eins)
  document HumboldtHafenEins's open upper courts, public passage, arcade and
  asymmetric glass-fibre-concrete facade fins. [Schüco's H3B/H4B account](https://www.schueco.com/carboncontrol-lu-de/start/humboldthafen)
  identifies the two seven-storey courtyard buildings and their distinct
  residential and commercial facade systems. These completed buildings remain
  separate from earlier competition alternatives. Exact building footprints,
  courtyard holes and source heights remain attributed Berlin LoD2 geometry;
  window spacing, small projections and material shades are display estimates.
  External visual QA uses Elisauer's
  [*Humboldthafen Berlin Blick vom Futurium.jpg*](https://commons.wikimedia.org/wiki/File:Humboldthafen_Berlin_Blick_vom_Futurium.jpg)
  and BugWarp's
  [*Berlín en agosto de 2024 - BugWarp (50).jpg*](https://commons.wikimedia.org/wiki/File:Berl%C3%ADn_en_agosto_de_2024_-_BugWarp_(50).jpg)
  ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)), and Leonhard
  Lenz's [*Humboldthafen Berlin from Hugo-Preuß-Brücke 2022-10-07 01.jpg*](https://commons.wikimedia.org/wiki/File:Humboldthafen_Berlin_from_Hugo-Preu%C3%9F-Br%C3%BCcke_2022-10-07_01.jpg)
  ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)). Elisauer's
  September 2019 photograph supplies facade cues only, not current construction
  status. All three files are attribution-only references; no photograph,
  crop or image texture is bundled or loaded.

- **Historic Charité Campus Mitte architecture:** the
  [Landesdenkmalamt ensemble record](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09011080%2CT)
  documents the historic material palette and building hierarchy. The
  [Charité museum reopening account](https://www.charite.de/service/pressemitteilung/artikel/detail/wieder_geoeffnet_berliner_medizinhistorisches_museum)
  establishes the large display windows and entrance changes made in
  2020–2023. Institutional campus addresses and the attributed OSM museum POI
  distinguish the Pathological Institute, museum and Friedrich-Althoff-Haus;
  Berlin LoD2 supplies their footprints and height envelopes. External visual
  QA uses Leonhard Lenz's
  [*Friedrich-Althoff-Haus Charité Campus Mitte 2024-05-09 01.jpg*](https://commons.wikimedia.org/wiki/File:Friedrich-Althoff-Haus_Charit%C3%A9_Campus_Mitte_2024-05-09_01.jpg),
  and Schibo's [*Charité CCM, Virchowweg 14, 2025.jpg*](https://commons.wikimedia.org/wiki/File:Charit%C3%A9_CCM,_Virchowweg_14,_2025.jpg)
  and [*Charité CCM, Virchowweg 16, 2025.jpg*](https://commons.wikimedia.org/wiki/File:Charit%C3%A9_CCM,_Virchowweg_16,_2025.jpg)
  (all [CC0](https://creativecommons.org/publicdomain/zero/1.0/)). Window arches,
  pale plaster fields, gable articulation and dormer proportions are procedural
  display reconstructions, not facade surveys. Per-file credits accompany the
  viewer; no photograph, campus-map artwork or photographic texture is bundled
  or loaded.

- **Siegessäule shaft and gallery (factual and visual evidence):** the
  [Landesdenkmalamt inventory](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09050419),
  [official historical panel](https://www.berlin.de/kunst-und-kultur-mitte/geschichte/erinnerungskultur/gedenktafel-datenbank/id-1084_geschichte-der-siegessaeule.pdf)
  and [Bildhauerei in Berlin](https://bildhauerei-in-berlin.de/bildwerk/siegessaeule-4706/)
  support the four-drum shaft, sixty lower trophies, upper laurel, eagle-frieze
  capital and octagonal gallery. Local proportions and carving/rail subdivisions
  remain procedural. The existing BugWarp CC0 photograph is used only for QA;
  no new image asset or texture is distributed. See
  [architecture evidence and limits](docs/siegessaeule-architecture.md).

- **Spreebogenpark, Gustav-Heinemann-Brücke, Hugo-Preuß-Brücke and Potsdamer
  Platz public realm (factual and metric evidence):** exact plan axes come
  from attributed OSM ways `34834265`, `1128036906`, `4395332`, `15405394`
  and `26109166`. The
  [Berlin Spreeweg flyer](https://www.berlin.de/sen/uvk/_assets/natur-gruen/landschaftsplanung/20-gruene-hauptwege/weg-1/flyer_flanieren_entlang_der_stadtspree.pdf)
  describes the Spreebogenpark landscape; the
  [Max Dudler project record](https://www.maxdudler.de/en/projects/0102-gustay-heinemann-bruecke/?cid=4&orderby=location)
  supplies the Gustav-Heinemann structural dimensions; and Berlin's
  [bridge inventory](https://www.berlin.de/sen/uvk/_assets/verkehr/infrastruktur/brueckenbau/masterplan-bruecken-berlin/mpb_anhang_1_brueckenliste_bestand.pdf)
  supplies both bridge envelopes. Berlin Mitte's
  [Potsdamer Platz renewal page](https://www.berlin.de/ba-mitte/politik-und-verwaltung/aemter/strassen-und-gruenflaechenamt/planung-entwurf-neubau/quartier-am-potsdamer-platz-1135231.php)
  and the official
  [public-lighting WFS](https://gdi.berlin.de/services/wfs/beleuchtung)
  anchor the current pedestrian corridor. Local support spacing, Gartenspur
  rhythm, paving subdivisions and furniture are procedural display
  reconstructions, not fixture surveys. No source photograph or texture is
  bundled.

- **Potsdamer Platz / Tilla-Durieux-Park owner panoramas:** three
  owner-supplied Kollhoff observation-deck views bound the local Stabi gold,
  terracotta and grey upper facades, planted roofs, glass roof lights and
  lawn/tree colours. All 20 building groups retain their 276 committed
  Geoportal Berlin LoD2 parts and their original envelopes. Upper-storey
  subdivision, roof-light elevation/camber and service details are procedural
  display estimates, not survey data. No supplied photograph, crop or image
  texture is bundled or loaded. See `docs/potsdamer-panorama.md`.

- **Pariser-Platz civic architecture (factual and architectural evidence):**
  the [Stiftung Brandenburger Tor](https://stiftungbrandenburgertor.de/max-liebermann-haus/)
  documents the Max-Liebermann-Haus critical reconstruction;
  [2Portzamparc](https://www.2portzamparc.com/en/projects/french-embassy-berlin/)
  and [Borgert Architekten](https://www.borgert-architekten.de/projekte/franzosische-botschaft)
  document the French Embassy facade system;
  [Moore Ruble Yudell](https://www.moorerubleyudell.com/project/united-states-embassy-berlin/)
  documents the US Embassy; and the
  [Akademie der Künste](https://adk.de/besuch/veranstaltungsorte/pariser-platz),
  its [institutional history](https://adk.de/ueber-uns/akademie-geschichte)
  and [Baunetz Wissen](https://www.baunetzwissen.de/fassade/objekte/kultur-bildung/akademie-der-kuenste-in-berlin-70588)
  document the Akademie facade and visible circulation. The
  [European Commission representation](https://germany.representation.ec.europa.eu/uber-uns/europaisches-haus_de)
  identifies the European House at Unter den Linden 78, separately from the
  Starbucks corner at number 80. Berlin LoD2 and OSM
  remain the metric and identity anchors. Five free Wikimedia files were used
  only for visual QA: Roy Zuo,
  [*Max-Liebermann-Haus und Palais am Pariser Platz, 24-05-2025.jpg*](https://commons.wikimedia.org/wiki/File%3AMax-Liebermann-Haus_und_Palais_am_Pariser_Platz%2C_24-05-2025.jpg)
  (CC BY-SA 4.0); Geoprofi Lars,
  [*Französische Botschaft Berlin.jpg*](https://commons.wikimedia.org/wiki/File%3AFranz%C3%B6sische_Botschaft_Berlin.jpg)
  (CC BY-SA 4.0); Schlaier,
  [*US Amerikanische Botschaft Berlin Embassy of the United States in Berlin.JPG*](https://commons.wikimedia.org/wiki/File%3AUS_Amerikanische_Botschaft_Berlin_Embassy_of_the_United_States_in_Berlin.JPG)
  (public domain); and Manfred Brückels,
  [*Akademie der Kuenste Berlin 2.jpg*](https://commons.wikimedia.org/wiki/File%3AAkademie_der_Kuenste_Berlin_2.jpg)
  (CC BY-SA 3.0); and Roy Zuo,
  [*Europäisches Haus, Unter den Linden 78, 24-05-2025.jpg*](https://commons.wikimedia.org/wiki/File:Europ%C3%A4isches_Haus,_Unter_den_Linden_78,_24-05-2025.jpg)
  (CC BY-SA 4.0). No photograph is bundled, projected, traced or used as a
  facade texture.

- **Unter den Linden and Wilhelmstraße recognition facades:** Berlin LoD2
  parents `DEBE01YYK00001KP`, `DEBE01YYK00003En`, `DEBE01YYK00001vY`,
  `DEBE01YYK0000A6r` and `DEBE01YYK00002Es` remain the metric building
  anchors. OSM relation `24516`, node `514864739`, way `195071820` and nodes
  `1412218896` and `1665158255` retain the identities of the British Embassy,
  Russian Embassy, Aeroflot / Russian Trade Mission, Cafe Einstein and
  Dussmann. The [Einstein Unter den Linden site](https://www.einstein-udl.com/)
  and [Dussmann imprint](https://www.kulturkaufhaus.de/de/service/impressum)
  support address context. Bay spacing, masonry courses, signs and colour
  fields are bounded procedural display details.
  External visual QA: Jörg Zägel,
  [British Embassy](https://commons.wikimedia.org/wiki/File:Berlin,_Mitte,_Wilhelmstrasse,_Botschaft_Grossbritannien.jpg),
  [Russian Embassy](https://commons.wikimedia.org/wiki/File:Berlin,_Mitte,_Unter_den_Linden_55-65,_Russische_Botschaft.jpg) and
  [Russian Trade Mission](https://commons.wikimedia.org/wiki/File:Berlin,_Mitte,_Unter_den_Linden_51-53,_Handelvertretung_der_Russischen_Foederation.jpg)
  (each CC BY-SA 3.0); JoachimKohler-HB,
  [Dussmann KulturKaufhaus 2026](https://commons.wikimedia.org/wiki/File:Dussmann_Das_Kulturkaufhaus_in_Berlin_(2026).jpg)
  (CC BY-SA 4.0). Per-file credits accompany the viewer. No photograph, crop
  or image texture is bundled or loaded.

- **Center / former Sony Center and TIPI am Kanzleramt (architectural
  evidence):** the
  [Arup Journal engineering report](https://www.arup.com/globalassets/downloads/arup-journal/the-arup-journal-2000-issue-2.pdf),
  [JAHN project page](https://jahn.studio/work/sony-center/) and the 24-part
  attributed OSM plan bound the Forum roof; local membrane curvature and
  uncited component spacing remain display reconstruction. The
  [TIPI venue page](https://www.tipi-am-kanzleramt.de/de/theater/tipi-am-kanzleramt.html)
  and its
  [July 2024 technical information](https://www.tipi-am-kanzleramt.de/_Resources/Persistent/0/1/3/9/0139b75bd22d148179852011cf066a1968138877/TIPI_Technikinfo_07_2024.pdf)
  supply the published auditorium envelope. The TIPI visual QA files and
  credits are recorded in the Wikimedia manifest; no source photograph is
  bundled or projected. `PIGOR & EICHHORN` is fictional viewer display text
  authored by the user/project owner, not by the venue; the accompanying
  `NUR HEUTE ABEND` line is also presentation text. Neither is attributed to
  the venue or presented as a current programme.

- **Bode-Museum and Grill Royal / Riverside:** the official Berlin LoD2
  tiles `391_5820` and `390_5820` (source creation 2026-03-02,
  dl-de/zero-2-0) anchor all twelve building parts, both museum dome envelopes
  and five open courts. OSM relation `4211594`, way `105733634` and node
  `2884321484` retain their semantic roles. The
  [Landesdenkmalamt museum description](https://www.berlin.de/landesdenkmalamt/welterbe/museumsinsel-berlin/bode-museum-654566.php),
  [Museumsinsel building account](https://www.museumsinsel-berlin.de/gebaeude/bode-museum/)
  and [Grill Royal](https://www.grillroyal.com/) support recognition and
  address context. Facade subdivisions, dome curvature, furnishings and
  carvings are procedural, non-surveyed display details.
  External visual QA: Gunnar Klack,
  [Grill Royal / Riverside, April 2017](https://commons.wikimedia.org/wiki/File:Grill-Royal-Riverside-Hotel-Friedrichstr-Berlin-Mitte-04-2017.jpg)
  ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/));
  C.Mezzo-1, [Bode-Museum](https://commons.wikimedia.org/wiki/File:Bode-Museum.jpg)
  (public domain); Till Niermann,
  [Bode-Museum front detail](https://commons.wikimedia.org/wiki/File:Bode-Museum_front_detail.jpg)
  ([CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)).
  Per-file credits accompany the viewer. No photograph, crop or texture is
  bundled or loaded; even the two signs use the project's drawn stroke alphabet.

- **Sony Center surroundings and Beisheim ensemble:** thin facade details
  retain the attributed Berlin LoD2 bodies and exterior edges. The
  [JAHN project description](https://jahn.studio/work/sony-center/) supports
  the Filmhaus atrium, office curtain walls and Esplanade balcony/glass-bay
  reading. The [Beisheim architecture account](https://www.beisheim-center.de/de/background)
  supports the distinct Ritz-Carlton, office, Marriott and Parkside facades.
  Window spacing and local projections are procedural display approximations.
  External visual QA credits: Raimond Spekking,
  [Beisheim Center, Berlin-1776.jpg](https://commons.wikimedia.org/wiki/File:Beisheim_Center,_Berlin-1776.jpg)
  (CC BY-SA 4.0); Dosseman,
  [Bellevuestraße 2 9596.jpg](https://commons.wikimedia.org/wiki/File:Bellevuestra%C3%9Fe_2_9596.jpg)
  (CC BY-SA 4.0); Bukk,
  [Berlin Kemperplatz.jpg](https://commons.wikimedia.org/wiki/File:Berlin_Kemperplatz.jpg)
  (public domain); Lukas Beck,
  [Potsdamer Straße, 2021-12-18](https://commons.wikimedia.org/wiki/File:Berlin_Potsdamer_Platz_lub_2021-12-18_img10_Potsdamer_Stra%C3%9Fe.jpg)
  (CC BY 4.0). Per-file notices are mirrored in the public attribution manifest;
  no photograph, crop or photo texture is bundled or fetched by the viewer.

- **Berliner Ensemble roof sign and current public art (factual and visual
  evidence):** the
  [Berlin monument record](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09011192),
  [theatre history](https://www.berliner-ensemble.de/index.php/das-theater-am-schiffbauerdamm)
  and [roof-sign account](https://www.berliner-ensemble.de/magazin/berlin-leuchtet)
  supplement the LoD2/OSM building anchors. The Brecht monument uses the
  [Deutsche Digitale Bibliothek record](https://www.deutsche-digitale-bibliothek.de/item/5ALSSIMTMT2PKBR7UXTZZASRRBP7K366),
  [DEFA Stiftung film record](https://www.defa-stiftung.de/en/films/film-search/bertolt-brecht-platz/)
  and [Bildhauerei in Berlin inventory](https://bildhauerei-in-berlin.de/bildwerk/bertolt-brecht-denkmal-5412/).
  Manfred Brückels' Commons photograph
  [*Bertolt Brecht, Skulptur von Fritz Cremer am BE in Berlin.jpg*](https://commons.wikimedia.org/wiki/File%3ABertolt_Brecht%2C_Skulptur_von_Fritz_Cremer_am_BE_in_Berlin.jpg)
  (CC BY-SA 3.0) was used only as a visual reference. The current Helene Weigel
  work follows the Berliner Ensemble's
  [project page](https://www.berliner-ensemble.de/eine-skulptur-fuer-helene-weigel)
  and [unveiling account](https://www.berliner-ensemble.de/magazin/helene-weigel-hat-einen-neuen-platz).
  Press photographs by Moritz Haase were inspected only on those source pages;
  no press image, portrait crop or derived texture is bundled. All displayed
  sculptural shapes remain procedural recognition geometry, not survey meshes.
  The Bildhauerei-in-Berlin record supplies the six-metre circular sett stage,
  seated bronze on the open bench and three black-stone steles, and separates
  Fritz Cremer's sculpture, Peter Flierl's installation design and Carlo
  Wloch's stonework/steles. The monument's poem and quotations remain identified
  only as site facts: no copyrighted poem or quotation is reproduced, and the
  procedural stele incisions are deliberately non-legible.

- **Weidendammer Brücke (factual, metric and cultural evidence):** exact plan
  centre and bearing come from OSM bridge way
  [`6228081`](https://www.openstreetmap.org/way/6228081) under the ODbL
  attribution above. The official
  [Masterplan Brücken inventory](https://www.berlin.de/sen/uvk/_assets/verkehr/infrastruktur/brueckenbau/masterplan-bruecken-berlin/mpb_anhang_1_brueckenliste_bestand.pdf)
  (data status June 2025) controls the current 69.48 x 25.17 m envelope, while
  [Landesdenkmalamt object `09030074`](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09030074)
  controls the protected three-opening system, two granite-clad piers,
  neo-Baroque railing/lamp ornament and paired forged eagles. Local rail-field,
  feather and present-day love-lock placement is deterministic procedural
  recognition geometry, not a fixture or lock-by-lock survey. The cultural
  association with Wolf Biermann's *Ballade vom preußischen Ikarus* follows a
  [documented bridge account](https://www.tagesspiegel.de/kultur/die-weidendammer-brucke-ein-konstrukt-aus-liebe-luft-und-eisenguss-2538784.html)
  and is retained as a factual reference; no song lyric is reproduced. No bridge photograph,
  plan image, portrait, canvas asset or derived texture is bundled or loaded.

- **Sandkrugbrücke (metric and structural evidence):** exact deck axes come
  from OSM ways [`36260393`](https://www.openstreetmap.org/way/36260393) and
  [`248010193`](https://www.openstreetmap.org/way/248010193) under the ODbL
  attribution above. The official
  [Masterplan Brücken inventory](https://www.berlin.de/sen/uvk/_assets/verkehr/infrastruktur/brueckenbau/masterplan-bruecken-berlin/mpb_anhang_1_brueckenliste_bestand.pdf)
  fixes structure `BW 3446035` and its current 32.6 x 28.8 m envelope. The
  [GRASSL project record](https://www.grassl-ing.de/projekt/sandkrugbruecke_42.html)
  supplies five rows of two-hinged frames, 34.10 m overall length, 32.60 m
  structural span, 29.52 m construction width and 1.10 m structural depth.
  The old 21 m clear opening, 4.93 m clearance and roadway subdivision remain
  explicitly labelled display assumptions. External visual QA uses Lukas
  Beck's [*Berlin Sandkrugbrücke lub 2023-05-11.jpg*](https://commons.wikimedia.org/wiki/File:Berlin_Sandkrugbr%C3%BCcke_lub_2023-05-11.jpg)
  ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)) and Ansgar
  Koreng's [*Sandkrugbrücke, Berlin-Mitte, 160824, ako.jpg*](https://commons.wikimedia.org/wiki/File:Sandkrugbr%C3%BCcke,_Berlin-Mitte,_160824,_ako.jpg)
  ([CC BY 3.0 DE](https://creativecommons.org/licenses/by/3.0/de/)); these
  photographs support the four lamp masts and horizontal railing reading.
  Member sections, cross-girder spacing and rail subdivisions are procedural
  recognition geometry. Per-file credits accompany the viewer; no source
  photograph, crop, drawing or texture is bundled or loaded.

- **Zollpackhof (source conflict and visual evidence):** the two exact
  Berlin LoD2 footprints under parent `DEBE01YYK0002Tak` remain the metric
  plan anchors. Their 26.046 m and 17.639 m source heights, rechecked in the
  [2 March 2026 tile](https://gdi.berlin.de/data/a_lod2/atom/LoD2_389_5820.zip),
  conflict with the photographed low restaurant and Remise. The replacement
  4.2 m walls and 8.4/7.7 m overall heights are non-surveyed display estimates.
  The [restaurant](https://www.zollpackhof.de/the-restaurant.html) and
  [beer-garden](https://www.zollpackhof.de/the-beergarden.html) operator records
  supply present-day venue context and the chestnut's more-than-150-year age
  statement. Existing credited visual references are Schibo's
  [*Zollpackhof-Berlin.jpg*](https://commons.wikimedia.org/wiki/File:Zollpackhof-Berlin.jpg)
  and Leonhard Lenz's
  [*Zollpackhof Berlin 2024-05-09 01.jpg*](https://commons.wikimedia.org/wiki/File:Zollpackhof_Berlin_2024-05-09_01.jpg)
  (both [CC0](https://creativecommons.org/publicdomain/zero/1.0/)). Window,
  dormer, roof and furniture subdivisions are procedural recognition details.
  No new image asset or photographic texture is added to the viewer.

- **Bundeswirtschaftsministerium (architectural and visual evidence):**
  the ministry's [architecture account](https://www.bundeswirtschaftsministerium.de/Redaktion/DE/Textsammlungen/Ministerium/architektur.html)
  distinguishes the main Invalidenstraße building from the older
  Invalidenhaus wings. Their committed LoD2 plans and heights remain the
  envelopes. Main-house window frames, pilasters and curved pediment cues use
  Bärbel Miemietz's
  [*2022-10-10 Bundesministerium Wirtschaft Klimaschutz 06.jpg*](https://commons.wikimedia.org/wiki/File:2022-10-10_Bundesministerium_Wirtschaft_Klimaschutz_06.jpg)
  ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)) and Lukas
  Beck's Sandkrugbrücke photograph credited above for external visual QA.
  Local facade subdivisions and projections remain non-surveyed recognition
  geometry. Per-file credits accompany the viewer; no photograph, crop or
  derived texture is bundled or loaded.

- **Konrad-Adenauer-Haus (factual and architectural evidence):** exact plan
  geometry and glass material come from
  [OSM way `25999445`](https://www.openstreetmap.org/way/25999445) under the
  ODbL attribution above. The
  [building archive](https://www.konrad-adenauer.de/seite/gebaeude/), the
  [current CDU account](https://www.cdu.de/aktuelles/cdu-deutschlands/das-konrad-adenauer-haus-feiert-den-25-geburtstag/)
  and the [CDU archive](https://archiv.cdu.de/node/1151) document the six-storey
  elliptical inner body, transparent winter garden and ship-like composition.
  Local floor bands, deck taper and frame spacing are deterministic,
  non-surveyed recognition geometry. v1.0.25 uses Ansgar Koreng's
  [2014 view](https://commons.wikimedia.org/wiki/File%3A141101_Berlin_Konrad-Adenauer-Haus.jpg)
  ([CC BY-SA 3.0 DE](https://creativecommons.org/licenses/by-sa/3.0/de/)) and
  Reinhold Möller's
  [2024 view](https://commons.wikimedia.org/wiki/File%3ABerlin_Konrad-Adenauer-Haus-20241207-RM-102533.jpg)
  ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)) to refine
  the glass grid, office ribbons, upper decks and entrance. Building lettering
  is procedural geometry. No photograph or photographic texture is bundled or
  loaded. See [source contract](docs/cdu-refinement-v125.md).

- **CSD memorial place at Ahornsteig (factual and visual evidence):**
  [Bezirksamt Mitte](https://www.berlin.de/ba-mitte/aktuelles/pressemitteilungen/2026/pressemitteilung.1699951.php)
  and the
  [Berlin.de state portal](https://www.berlin.de/aktuelles/10556192-958090-ahornbaum-und-regenbogenbank-erinnern-an.html)
  document the newly planted French maple, protective metal grid and
  rainbow-coloured bench; the
  [rbb24 report](https://www.rbb24.de/panorama/beitrag/2026/08/berlin-anschlag-csd-baumpflanzung-gedenkort.html)
  and owner-supplied press screenshots only bound the current visual reading.
  Exact ensemble placement comes from
  [OSM node 14076715427](https://www.openstreetmap.org/node/14076715427) under
  the ODbL attribution above. Local part dimensions and arrangements are
  explicitly non-surveyed display estimates. No page photograph, press image,
  supplied screenshot or texture derived from one is bundled in the project.

- **Heidestrasse / B96 street-edge owner references (visual evidence only):**
  three owner-supplied August 2026 street views bound the visible facade
  hierarchy of the KPMG/EINZ tower, the green FUNBOX reception dome and ticket
  entrance, and the low Oggi's/Mubis food-stall frontage. Berlin LoD2 and the
  existing OSM/landmark anchors remain the metric authority for buildings,
  roads and placement. Local fins, pilotis, awnings, signs, hoarding panels and
  planted-roof subdivisions are procedural display estimates rather than
  surveyed geometry. No supplied photograph, crop, event artwork, tracing or
  photographic texture is bundled or loaded by the viewer.

- **Kaiser-Wilhelm-Gedächtniskirche owner reference (visual evidence only):**
  one owner-supplied portrait street photograph bounds the recognisable gold
  clock, triple belfry opening, open lower arch, weathered ruin colour and
  green-grey broken crown. The official church descriptions and existing OSM
  building-part anchors remain the authority for ensemble layout, heights and
  diameters; unmeasured arch, clock, buttress, crown and grid subdivisions are
  procedural display estimates. No supplied photograph, crop, tracing or
  photographic texture is bundled or loaded by the viewer.

- **Europa-Center owner references (visual evidence only):** two
  owner-supplied street photographs bound the current dark curtain-wall
  reading, aluminium grid, turquoise Breitscheidplatz office band, red rooftop
  signs, mast and three-spoke star pose. The
  [Berlin monument record](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09096462)
  supplies the protected ensemble, steel-frame/curtain-wall construction,
  equal horizontal facade rows, aluminium profiles, two-storey base,
  elevated three-storey office band, 103 m overall height and ten-metre star.
  The Europa-Center owner's
  [opening record](https://europa-center-berlin.de/timeline/eroeffnung/),
  [history](https://europa-center-berlin.de/information/historie/) and
  [star account](https://europa-center-berlin.de/timeline/der-punkt-auf-dem-i/)
  document the 86 m office tower, 21 office floors and two rotations per
  minute. OSM ways
  [`1054276972`](https://www.openstreetmap.org/way/1054276972),
  [`26408382`](https://www.openstreetmap.org/way/26408382) and
  [`26408381`](https://www.openstreetmap.org/way/26408381) remain the plan
  anchors. Local facade bays, supports and code-built sign strokes are
  procedural recognition geometry. No supplied photograph, crop, logo art,
  font, tracing or derived texture is bundled or loaded by the viewer.

- **FUNBOX at the Wunderland-Festplatz (factual event evidence):** the official
  [visitBerlin event listing](https://www.visitberlin.de/de/event/funbox)
  supplies the Heidestraße / Minna-Cauer-Straße location, 23 July–20 September
  2026 dates, 4,000-plus-square-metre scale, ten-zone programme and five-metre
  slide. It does not supply a surveyed footprint. The model's fitted envelope,
  individual attraction layout and 2.553 m delivered-road-surface clearance
  are procedural viewer contracts rather than copied event-plan geometry. Page
  photographs, supplied street views and event artwork are not bundled,
  traced, projected or used as textures; no rights to those images are claimed.

- **Geschichtspark Ehemaliges Zellengefängnis Moabit (factual and metric
  evidence):** exact current plan anchors come from OSM park way
  [`498278335`](https://www.openstreetmap.org/way/498278335), wall ways
  [`53178124`](https://www.openstreetmap.org/way/53178124),
  [`105495351`](https://www.openstreetmap.org/way/105495351),
  [`498279237`](https://www.openstreetmap.org/way/498279237) and
  [`498279239`](https://www.openstreetmap.org/way/498279239), Panoptikum way
  [`195086492`](https://www.openstreetmap.org/way/195086492), Klopfzeichen node
  [`2310445137`](https://www.openstreetmap.org/node/2310445137) and information
  node [`5772396362`](https://www.openstreetmap.org/node/5772396362), under the
  ODbL attribution above. Berlin LoD2 object `DEBE01AL2yz00000` remains the
  measured walk-in-cell shell. The
  [Landesdenkmalamt record `09050274`](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09050274)
  documents the protected prison remains, while the official
  [Berlin park account](https://www.berlin.de/tourismus/parks-und-gaerten/4216129-1740419-geschichtspark-zellengefaengnis-moabit.html)
  documents the present-day entrances and interpretive programme. The official
  [explanatory landscape-plan PDF](https://www.berlin.de/kunst-und-kultur-mitte/geschichte/erinnerungskultur/gedenktafel-datenbank/id-2459_zellengefaengnis-erlaeuterung.pdf)
  is all-rights-reserved textual evidence only: no plan line, page image,
  photograph or other protected artwork is copied, traced, bundled or used as
  a texture. Brick coursing, mortar, local trace widths, board dimensions and
  planting intervals are code-authored, non-surveyed recognition details.
  No Wikimedia image was used for this revision, so no new Commons media credit
  is required.

- **Invalidenfriedhof and Gedenkstätte Günter Litfin (factual and visual
  evidence):** Berlin monument records document the
  [Invalidenfriedhof ensemble](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09010206),
  [Invalidenfriedhof Wall remains](https://www.berlin.de/landesdenkmalamt/denkmale/highlight-berliner-mauer/mauer-denkmale/invalidenfriedhof-648151.php)
  and the
  [Führungsstelle Kieler Eck](https://www.berlin.de/landesdenkmalamt/denkmale/highlight-berliner-mauer/mauer-denkmale/fuehrungsstelle-kieler-eck-649714.php).
  The [Stiftung Berliner Mauer](https://www.stiftung-berliner-mauer.de/de/gedenkstaette-guenter-litfin)
  supplies the memorial context; the public
  [Auguste-Viktoria bell text](https://www.gedenktafeln-in-berlin.de/gedenktafeln/detail/augusta-viktoria-glocke)
  supplies its documented diameter and mass. Plan anchors remain attributed
  OSM and official LoD2 data. Supplied cemetery and watchtower photographs
  only bound recognition forms; no supplied photograph, crop,
  tracing or derived texture is bundled. Within the ensemble, exact
  [OSM node `273120316`](https://www.openstreetmap.org/node/273120316) anchors
  the Scharnhorst grave. The
  [Berlin-Lexikon record](https://berlingeschichte.de/lexikon/mitte/i/invalidenfriedhof.htm)
  supplies the published 5.60 m overall height. The
  [Staatliche Museen Schinkel portal](https://schinkel.smb.museum/image_orte.php?id=28)
  and monument record document form, native-granite supports,
  Carrara-marble sarcophagus, bronze lion, iron enclosure, authorship and
  conservation context. Karl Friedrich Schinkel designed the
  architecture, Friedrich Tieck the relief frieze, Christian Daniel Rauch
  modelled the lion and Theodor Kalide executed it; the Royal Prussian Iron
  Foundry in Berlin cast the bronze. The portal identifies the
  current sarcophagus and relief frieze as conservation copies. Unpublished
  part subdivisions remain procedural. The supplied close field view only
  bounds the lion's raised-head silhouette, green patina and bronze top plate;
  no new photograph or page medium is redistributed for this refinement.

  **v1.0.9 refinement:** Witzleben now follows the inventory's Renaissance
  round-arch cast-iron canopy, tall plinth, female genius and four crowned
  eagles. Winterfeld uses granite and bronze with a Schinkel enclosure;
  Rauch gains neighbouring marble crosses. The bell's three-tier folded
  silver-sheet casing and four continuous legs replace the previous
  misoriented concrete-like form. The two wall traces remain distinct.
  Litfin retains the measured LoD2 envelope while the conflicting 3 × 3 m
  monument-database and 4.2 × 4.2 m current LDA descriptions are recorded;
  the 3.65 m shaft articulation is an explicitly non-surveyed estimate.
  Ten inspected Commons photographs by Assenmacher, Beek100, Neuköllner,
  Singlespeedfahrer, Rodngrt and Sarah Stierch have individual credits and
  licence links in both Wikimedia manifests and the
  [reference catalogue](references/wikimedia/README.md). No photographs are
  bundled. See [cemetery evidence](docs/invalidenfriedhof-v109.md) and
  [Litfin evidence](docs/litfin-watchtower-refinement.md).

- **Goethe- and Lessing-Denkmal in the Großer Tiergarten (factual and visual
  evidence):** the Berlin monument database records both works as parts
  [`09046318,T,028` and `09046318,T,027`](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09046318).
  The Bildhauerei in Berlin inventories for the
  [Goethe-Denkmal](https://bildhauerei-in-berlin.de/bildwerk/goethedenkmal-5168/)
  and
  [Lessing-Denkmal](https://bildhauerei-in-berlin.de/bildwerk/lessingdenkmal-4997/)
  supply the documented dimensions, materials, sculptural programmes,
  inscriptions, restoration histories and enclosure status. Exact plan anchors
  remain OSM nodes `278738513` and `884700390`. The three already recorded
  Goethe Commons files remain visual QA references. Lessing additionally uses
  Dosseman's
  [*Lessing monument in Berlin Tiergarten 9593.jpg*](https://commons.wikimedia.org/wiki/File%3ALessing_monument_in_Berlin_Tiergarten_9593.jpg)
  (CC BY-SA 4.0), and Manfred Brueckels'
  [*Lessing Tiergarten 3K.jpg*](https://commons.wikimedia.org/wiki/File%3ALessing_Tiergarten_3K.jpg)
  and
  [*Lessing Tiergarten 4K.jpg*](https://commons.wikimedia.org/wiki/File%3ALessing_Tiergarten_4K.jpg)
  (both CC BY-SA 3.0), only to check the current front, Kleist side/basin and
  rear criticism-group readings, including the current protective fence's
  eight-segment chamfered outline. All three Lessing records are attribution
  only; no source photograph, thumbnail, crop, tracing or derived texture is
  bundled or loaded by the viewer.

- **Richard-Wagner-Denkmal in the Großer Tiergarten (factual and visual
  evidence):** exact plan placement comes from
  [OSM node `243487615`](https://www.openstreetmap.org/node/243487615) under
  the ODbL attribution above. The Berlin monument database records the work as
  part object
  [`09046318,T,041`](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09046318),
  and the
  [Bildhauerei in Berlin inventory](https://bildhauerei-in-berlin.de/bildwerk/wagnerdenkmal-5372/)
  supplies the published dimensions, materials, sculptural programme and
  protective-shelter history. Berlin LoD2 object `DEBE00YYSR00009n` /
  `SR00009n` remains attributed footprint evidence for that shelter but is not
  presented as a closed occupied building. Local figure segmentation, canopy
  section, member spacing, presentation orientation and collision volumes are
  procedural, non-surveyed display reconstructions. The
  [Wikimedia Commons category](https://commons.wikimedia.org/wiki/Category:Richard-Wagner-Denkmal_(Berlin))
  remains reference-only visual QA. v1.0.25 additionally credits Flocci Nivis's
  [2022 view](https://commons.wikimedia.org/wiki/File%3A20220812_Richard-Wagner-Denkmal_Berlin.jpg)
  ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)) and Gunnar Klack's
  [2019 view](https://commons.wikimedia.org/wiki/File%3A2019-05-05-Richard-Wagner-Denkmal-1.jpg)
  ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)) for the deep
  protective vault and marble ensemble. No source photograph, thumbnail, crop or
  photographic texture is bundled or loaded. See [source contract](docs/wagner-refinement-v125.md).

- **Passenger-rail route validation:** official BVG and S-Bahn Berlin route
  pages are used only to validate the displayed U5 and shared North-South
  S-Bahn station sequence. Track, platform and entrance plan geometry remains
  the attributed OSM extract; inferred depths and sections are marked as
  schematic in `docs/underground-network.md`.

- **Berlin passenger-vessel dimensions:** the static Spree display models use
  length, beam, draught, build year and vessel type published in
  [Reederei Riedel's fleet catalogue](https://reederei-riedel.de/flotte?lang=en).
  Their positions come from the attributed OSM waterways and are explicitly
  display compositions rather than live AIS observations. No fleet photograph,
  texture or livery artwork is bundled.

- **Google Maps Platform / Photorealistic 3D Tiles (opt-in, additive):**
  Only used when the three opt-in env vars are set
  (`GOOGLE_MAPS_API_KEY`, `GOOGLE_MAPS_3D_TILES_ENABLED=true`,
  `GOOGLE_MAPS_TERMS_ACCEPTED=true`). Subject to the
  [Google Maps Platform Terms of Service](https://cloud.google.com/maps-platform/terms)
  and the
  [Photorealistic 3D Tiles policies](https://developers.google.com/maps/documentation/tile/policies).

- **Wikimedia Commons / Wikipedia media (additive visual references):**
  Small free-license thumbnails may be used for landmark facade,
  roof, glass, stone, vegetation, and colour reference. Per-image
  title, URL, author/artist, credit, license, and license URL are
  recorded in
  `geo_data/regierungsviertel/wikimedia_references.json` and
  `references/wikimedia/README.md`. Derivative public artefacts must
  preserve the relevant per-file attribution and license obligations.

- **Bildhauerei in Berlin (Kindertransport memorial visual references):**
  five 2021 inventory photographs by Pauline Ahrens, licensed CC BY 4.0,
  bound the display-only proportions and material reading of the memorial at
  Bahnhof Friedrichstraße. The photographs and textures are not bundled. The
  source page and per-file credits are recorded in
  `src/app/public/dzi/regierungsviertel/visual_reference_attribution.json`.

- **Reichstag dome dimensions:** the procedural glass/steel signature uses
  the dimensions, structural counts, mirror arrangement and public ramp/platform
  measurements published on the
  [Deutscher Bundestag architecture page](https://www.bundestag.de/besuche/architektur/reichstag/kuppel).
  No Bundestag photograph or other media asset is copied into the viewer.

- **Brandenburg Gate relief dimensions:** the procedural frieze and eastern
  attic use factual counts, dimensions and placement from Bildhauerei in
  Berlin's [metope inventory](https://bildhauerei-in-berlin.de/bildwerk/metopen-triglyphenfries-10441/)
  and [attic relief inventory](https://bildhauerei-in-berlin.de/bildwerk/zug-der-friedensgoettin-10442/).
  Relief poses are simplified display geometry; no inventory photograph or
  texture is bundled. See `docs/reichstag-gate-refinement.md`.

- **Hauptbahnhof public access:** the
  [Deutsche Bahn station plan](https://www.bahnhof.de/downloads/station-plans/1071.pdf)
  validates the north/south entrance and public concourse connection. Individual
  door widths and display floor subdivisions are schematic; the plan itself is
  not bundled.

- **Musikinstrumenten-Museum and Lennéstraße fronts (factual and visual evidence):**
  the [museum's history](https://www.simpk.de/museum/sammlung/geschichte.html),
  [CMS Berlin office](https://cms.law/de/deu/office/berlin) and Collignon's
  [Lennéstraße 3](https://www.collignonarchitektur.com/de/projekte/lennestrasse-3)
  and [Lennéstraße 5](https://www.collignonarchitektur.com/de/projekte/lennestrasse-5)
  records support building identities and architectural context. The delivered
  Berlin LoD2 parts remain the footprint and height authority. External visual
  QA uses Andreas Praefcke's
  [*Berlin Musikinstrumentenmuseum 01.jpg*](https://commons.wikimedia.org/wiki/File:Berlin_Musikinstrumentenmuseum_01.jpg)
  (CC BY 3.0), Magnus Manske's
  [*State Institute for Music Research.jpg*](https://commons.wikimedia.org/wiki/File:State_Institute_for_Music_Research.jpg)
  (CC BY-SA 3.0), Manfred Brückels'
  [*Berlin Tiergartenrand Lennéstr.jpg*](https://commons.wikimedia.org/wiki/File:Berlin_Tiergartenrand_Lenn%C3%A9str.jpg)
  and Fridolin freudenfett / Peter Kuley's
  [*TiergartenLennestraße.jpg*](https://commons.wikimedia.org/wiki/File:TiergartenLennestra%C3%9Fe.jpg)
  (both CC BY-SA 3.0). Facade and rooflight subdivisions remain procedural;
  these photographs are not bundled or loaded by the viewer.

- **Composer monument and Lessing close refinement (visual evidence):** the
  [composer sculpture inventory](https://bildhauerei-in-berlin.de/bildwerk/haydn-mozart-beethoven-denkmal-5236/)
  and [Lessing inventory](https://bildhauerei-in-berlin.de/bildwerk/lessingdenkmal-4997/)
  establish their documented dimensions and programmes. The previously credited
  composer full view and Beethoven portrait remain references. Daderot's
  [*Mozart … DSC09446.JPG*](https://commons.wikimedia.org/wiki/File:Mozart_-_Beethoven-Haydn-Mozart-Denkmal_-_Berlin,_Germany_-_DSC09446.JPG)
  (public domain) additionally bounds the scroll/hand pose and console carving.
  Current pale scaled roof fields are distinguished from the documented gilt
  ornament programme. The three Lessing references credited above additionally
  guide the four-sided pedestal, hollow basins, pose and bronze groups. The
  existing CC BY-SA 3.0 choice for Lessing 3K/4K is retained; their Commons pages
  also offer CC BY 2.5. No new image is bundled or turned into a texture. See
  [evidence and measured geometry budgets](docs/music-lessing-refinement.md).

- **Soviet memorial Tiergarten positions and vehicle detail (factual and visual
  evidence):** Berlin's [memorial account](https://www.berlin.de/sen/uvk/natur-und-gruen/stadtgruen/friedhoefe-und-begraebnisstaetten/sowjetische-ehrenmale/tiergarten/),
  exact OSM anchors and the attributed official DOP 2025 spring orthophoto
  support site placement. BugWarp's
  [*Berlín en agosto de 2024 … (15).jpg*](https://commons.wikimedia.org/wiki/File:Berl%C3%ADn_en_agosto_de_2024_-_BugWarp_(15).jpg)
  and [*(9).jpg*](https://commons.wikimedia.org/wiki/File:Berl%C3%ADn_en_agosto_de_2024_-_BugWarp_(9).jpg)
  (both CC BY-SA 4.0) support external checks of the tank, gun, plinth and
  running-gear readings. These photographs remain unbundled references;
  local vehicle parts and support dimensions are procedural display estimates.

- **Chancellery entrance and Hauptbahnhof bearing supports (visual evidence):**
  Martin S. Lindner's
  [*Eingangsbereich Bundeskanzleramt.JPG*](https://commons.wikimedia.org/wiki/File:Eingangsbereich_Bundeskanzleramt.JPG)
  (CC BY-SA 3.0 DE) and Rolf Heinrich, Köln's
  [*Bundeskanzleramt Berlin 2013-05-16.JPG*](https://commons.wikimedia.org/wiki/File:Bundeskanzleramt_Berlin_2013-05-16.JPG)
  (CC BY 3.0) guide the entrance grille and lawn fields. Sven Okas's
  [*Hauptbahnhof-berlin-abstuetzung-humboldthafenbruecke-2023.jpg*](https://commons.wikimedia.org/wiki/File:Hauptbahnhof-berlin-abstuetzung-humboldthafenbruecke-2023.jpg)
  ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), from his
  27 March 2023 S-21 Berlin video, guides the rust-brown bearing braces at
  the eastern rail exit. It is dated structural evidence, not a new condition
  survey. Local member sections and spacing remain display estimates; the
  photographs and video are not bundled, projected or used as textures.

- **Luisenstraße, Schumannstraße and Reinhardtstraße facade evidence:** the
  [Friedrich-Wilhelm-Stadt ensemble](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09095859%2CT)
  and [Luisenstraße 19 pharmacy record](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09095894)
  establish the historic building context. The
  [German Foreign Office](https://manila.diplo.de/ph-de/willkommen/laenderinfos/vertretungen-in-deutschland)
  and [Humboldt-Universität](https://www.ogai.hu-berlin.de/contact-en) verify the
  Philippine Embassy and Mori-Ôgai-Gedenkstätte addresses. All 120 selected
  Berlin LoD2 parts and 65 existing OSM road axes remain unchanged; storey,
  window, shallow moulding and colour subdivisions are procedural estimates.
  External visual references are NutzerAusBerlin's July 2026 Luisenstraße and
  former Patentamt photographs, plus Leonhard Lenz's May 2024 Reinhardtstraße
  view (CC0); Fridolin freudenfett's *Mitte Luisenstraße.JPG*, Андрей Романенко's
  Luisenstraße 48–49 / Schumannstraße 19 view and Kvikk's Landesvertretung
  Sachsen-Anhalt photograph (CC BY-SA 4.0); and Jörg Zägel's Luisenstraße 42 and
  39 photographs plus 44penguins / Angela M. Arnold's Philippine Embassy view
  (CC BY-SA 3.0). The Landesvertretung photograph principally depicts number
  18, whose existing dedicated model is refined separately; number 19 is only
  partially visible. The [Luisenstraße 18 monument record](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09095966)
  identifies the 1874 closed oriel; the corrected east street facade uses
  three storeys and nine upper bays while retaining all four source parts.
  See [its evidence contract](docs/sachsen-anhalt-facade-refinement.md).
  All nine per-file links and credits are recorded in
  [the reference inventory](references/wikimedia/README.md#v106-external-reference-additions)
  and mirrored in the viewer. No source photograph or texture is bundled.
  See [corridor evidence](docs/luisen-corridor-refinement.md).

- **Deutsches Theater and Kammerspiele facade identity correction:** the
  [Berlin monument record](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09011193)
  and [theatre profile](https://www.deutschestheater.de/das-deutsche-theater/profil)
  supplement exact LoD2 parents `DEBE01YYK00002VR` and `DEBE01YYK000037b`.
  All 27 measured parts remain unchanged. The previous model misidentified
  four main-theatre parts as Kammerspiele and placed the main portico on a
  side wing. The corrected source-bound assignments preserve the ivory main
  theatre, actual Kammerspiele facade, eight upper arched bays and open DT
  rooftop monogram. Leonhard Lenz's
  [*Deutsches Theater Berlin 2024-05-09 01.jpg*](https://commons.wikimedia.org/wiki/File:Deutsches_Theater_Berlin_2024-05-09_01.jpg)
  and [*03.jpg*](https://commons.wikimedia.org/wiki/File:Deutsches_Theater_Berlin_2024-05-09_03.jpg)
  (CC0), plus official DOP 2025, guide exterior recognition and orientation.
  Local subdivisions and code-built sign strokes are display estimates;
  no photograph, logo file, proprietary font or texture is bundled. See
  [theatre evidence](docs/deutsches-theater-refinement.md).

- **Heinrich-Böll-Stiftung at Schumannstraße 8:** the
  [foundation's building account](https://www.boell.de/de/das-stiftungshaus-der-schumannstrasse),
  [building brochure](https://www.boell.de/sites/default/files/hbs_neubau_broschure.pdf)
  and [architect's opening speech](https://www.boell.de/de/presse/neubau-4970.html)
  establish the e2a office block, projecting green beletage, recessed glazed
  foyer and seasonally closing atrium roof. Both LoD2 parts under
  `DEBE01YYK00003sO` retain their outlines and maximum heights. The low source
  part incorrectly closes the space below the cantilever; its 8.8 m viewer
  underside is a documented photo-proportioned display estimate. Leonhard
  Lenz's [*Heinrich-Böll-Stiftung building Berlin 2024-05-09 01.jpg*](https://commons.wikimedia.org/wiki/File:Heinrich-Böll-Stiftung_building_Berlin_2024-05-09_01.jpg)
  and [*04.jpg*](https://commons.wikimedia.org/wiki/File:Heinrich-Böll-Stiftung_building_Berlin_2024-05-09_04.jpg)
  (CC0) guide silver profiles and green glazing. Ankermast's
  [*Eingang zum Gebäude der Heinrich-Böll-Stiftung, Berlin.jpg*](https://commons.wikimedia.org/wiki/File:Eingang_zum_Gebäude_der_Heinrich-Böll-Stiftung,_Berlin.jpg)
  (CC BY 4.0) guides the four doors, vertical name, small green mark and number
  8. Photographs, brochure artwork and the DOP raster are reference-only,
  never runtime textures. See [Böll evidence](docs/boell-stiftung-refinement.md).

- **Friedrichstadt-Palast envelope and close facade evidence:** exact OSM way
  `24314976` remains the plan anchor. The
  [Landesdenkmalamt explanatory sheet](https://www.berlin.de/landesdenkmalamt/_assets/pdf-und-zip/aktuelles/kurzmeldungen/efriedrichstrasse-107.pdf)
  supplies the 110 × 80 × 20 m main volume and 32 m stage tower, in contrast
  to the source context record's generic 12 m fallback. That source record is
  retained. The [theatre's anniversary account](https://www.palast.berlin/news/der-neue-palast-feiert-40-jahre/)
  supplies the documented glass-block count. John Samuel's
  [*Exterior view of Friedrichstadtpalast, Berlin 02.jpg*](https://commons.wikimedia.org/wiki/File:Exterior_view_of_Friedrichstadtpalast,_Berlin_02.jpg)
  and [*04.jpg*](https://commons.wikimedia.org/wiki/File:Exterior_view_of_Friedrichstadtpalast,_Berlin_04.jpg)
  (CC BY-SA 4.0, 7 May 2024) guide faceted two-storey glazing, narrow coloured
  strips, nested arch mouldings, foyer returns and rooftop sign. Local window
  subdivisions, relief cues and code-built lettering/fan shapes are procedural
  estimates; promotional poster artwork and photographs are not reproduced.
  See [Palast evidence](docs/friedrichstadt-palast-refinement.md).

- **Detlev-Rohwedder-Haus / Federal Ministry of Finance:** the
  [Berlin monument record](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09095987)
  and [ministry's architectural history](https://www.bundesfinanzministerium.de/Content/DE/Standardartikel/Video-Textfassungen/Geschichte/textfassung-detlev-rohwedder-haus.html)
  supplement the exact Berlin LoD2 parts and OSM relation `280070`.
  Limestone evidence takes precedence over the conflicting OSM marble tag;
  both sources remain recorded. Window subdivisions, roof equipment, arcade
  depth and fence height are procedural display estimates. Seven credited
  photographs by Jörg Zägel, Gerd Eichmann, Gavailer, BrokenSphere, Monika
  Angela Arnold, Magnus Manske and Maddriver371 guide exterior recognition.
  No historical removed emblems, photograph textures or mural reproductions
  are included. See [source contract](docs/rohwedder-haus-refinement.md).

- **Bundesrat / former Prussian House of Lords:** the
  [Berlin monument record](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09096003),
  [Bundesrat building account](https://www.bundesrat.de/DE/bundesrat/gebaeude/gebaeude-node.html)
  and [BBR art inventory](https://www.museum-der-1000-orte.de/kunstwerke/kunstwerk/o-t-plastik)
  supplement all four LoD2 parts under `DEBE01YYK00005AI`. The current front
  retains Otto Lessing's pediment relief and Per Kirkeby's eight bronze works
  in simplified procedural silhouette. Source-absent roof and pediment details
  are labelled display supplements. Photographs by Jörg Zägel, A.Savin,
  Leonhard Lenz and Luis Alvaz plus official DOP 2025 guide the geometry;
  no sculpture scans or photograph textures are distributed. See
  [source contract](docs/bundesrat-refinement.md).

- **Topography of Terror:** the [institution's site history](https://www.topographie.de/ueber-den-ort/geschichte-nach-1945)
  and [site tour](https://www.topographie.de/ausstellungen/gelaenderundgang)
  supplement the exact LoD2 museum and OSM archaeological-site outlines.
  Architecture is credited to Ursula Wilms / Heinle, Wischer und Partner;
  landscape design to Heinz W. Hallmann. The surviving Wall follows official
  Vorderlandmauer line 85 clipped to the OSM remnant's endpoints. Its roughly
  196 m measured route and published approximate 200 m length are kept
  distinct. Current rooftop arrays follow DOP 2025. Photographs by Vedha242424,
  Josef Streichholz, Moleskine, Marco van Oel, Dosseman and Hans G. Oberlack
  guide material and facade recognition. Mauer chips, canopy subdivisions
  and local excavation relief are display estimates. No exhibition texts,
  historical reconstruction plans or photographs are reproduced. See
  [source contract](docs/topography-terror-refinement.md).

- **Kulturforum entrances and neighbouring memorials:** official visitor and
  site plans from the Berliner Philharmoniker and Staatliche Museen establish
  the principal Philharmonie, Kammermusiksaal and Piazzetta entrances. The
  Stiftung Denkmal documents the separate 24 m blue-glass T4 memorial, while
  the Berlin sculpture inventory documents Richard Serra's two 14 × 3.4 m
  Corten-steel plates (the older precise dimension attribution was incorrect).
  Four owner-supplied photos guide the v1.0.23 correction and remain reference-only.
  Plate thickness, curvature, local door widths, mullions, canopies
  and steps remain procedural display fits. No photograph, exhibition text or
  sculpture scan is distributed. See [source contract](docs/kulturforum-memorial-entrances-v115.md).

- **Charlottenburger Tor and Großer Stern tunnel houses:** the
  Charlottenburg-Wilmersdorf district history establishes Bernhard Schaede's
  colonnaded 1907–08 gate, its two principal bronze figures and the published
  34 m road opening. OSM ways `106952577`, `106952579`, `106953928` and
  `106953934` supply the four separate tunnel-house footprints, two-level
  identities and hipped roofs. Portico, pediment, stair and sculptural
  subdivisions remain procedural display fits. No photograph or sculpture
  scan is distributed. See [source contract](docs/charlottenburger-tor-tunnelhouses-v116.md).

All v1.0.7 free-photo links, authors and licences are listed in the
[reference inventory](references/wikimedia/README.md#v107-external-reference-additions)
and mirrored in the packaged viewer attribution manifest.

- **TIPI site (v1.0.22):** exact retained OSM context footprints and official
  [DOP 2025 spring](https://gdi.berlin.de/services/wms/dop_2025_fruehjahr)
  (Geoportal Berlin, dl-de/zero-2-0) distinguish the real canvas pavilions,
  northern entrance and low service wings from generic fallback-height prisms.
  The aerial remains an unbundled reference. Roof curvature and heights are
  labelled procedural estimates; [source contract](docs/tipi-site-v122.md).

- **Viktoria / Goldelse (v1.0.24):** Friedrich Drake's gilded bronze keeps the
  [Bildhauerei in Berlin inventory](https://bildhauerei-in-berlin.de/bildwerk/siegessaeule-4706/)
  height, shoe length, west orientation and attributes. AlterVista's
  [*Berlin Siegessaeule Victoria.jpg*](https://commons.wikimedia.org/wiki/File:Berlin_Siegessaeule_Victoria.jpg)
  (29 May 2003, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/))
  guides the frontal feather fan and draped body; the existing BugWarp CC0
  photograph remains the full-height context reference. Anatomy, drapery and
  feather subdivisions are procedural display fits. No image, crop or texture
  is bundled or fetched. See [evidence and budgets](docs/goldelse-v124.md).

- **Humboldt/Bebelplatz (v1.0.31):** bounded original wall/roof surfaces from
  Geoportal Berlin LoD2 tiles `390_5819` and `391_5819` (dl-de/zero-2-0), retained
  OSM identities and the exact Bebelplatz stone-paving polygon (ODbL 1.0).
  [Building evidence](docs/bebelplatz-building-source.md),
  [facade references and individual photo credits](docs/bebelplatz-facades.md),
  [Hedwig dome evidence](docs/hedwig-cathedral.md) and
  [empty-library dimensions and photo credits](docs/bebelplatz-memorial.md)
  distinguish measured envelopes from procedural display subdivisions.
  Reference photographers: Christian Wolf (CC BY-SA 3.0 DE), Ansgar Koreng
  (CC BY 3.0 DE), GFreihalter, Bahnfrend and Yair Haklai (CC BY-SA 4.0),
  Daniel Neugebauer (CC BY-SA 2.5), Stefan Kemmerling / crop Beyond My Ken
  (CC BY-SA 3.0). Full per-file metadata is mirrored in both manifests.
  All photographs remain external references; no image or crop is bundled.

- **Rosengarten and Soviet Memorial (v1.0.34):** retained OpenStreetMap geometry
  (ODbL 1.0), Geoportal Berlin DOP 2025 (dl-de/zero-2-0) and the
  Landesdenkmalamt Tiergarten description guide the mapped planting beds,
  open pergola and street-facing tank bearings. Existing BugWarp tank photo
  references remain external. No photograph or texture is bundled. See
  [Rosengarten evidence](docs/rosengarten-refinement-v134.md) and
  [memorial evidence](docs/soviet-memorial-refinement.md).

- **Bounded urban facade presentation (v1.0.35):** reuses the retained OSM
  building colour/material supplement (ODbL 1.0) and the existing Step-8
  illustration palette. Source tags and illustrative tones remain distinct;
  no new photograph, texture or opening survey is introduced. See
  [scope and evidence](docs/urban-facade-presentation-v135.md).

- **Spree public space (v1.0.37):** retained OpenStreetMap water/road/path
  geometry and a 2026-09-11 Overpass barrier snapshot (ODbL 1.0). Exact mapped
  rail courses are distinguished from unmeasured member dimensions and colours.
  No imagery is bundled. See [source selection and budgets](docs/spree-streets-v137.md).

- **Schloss, Dussmann and Naturkunde (v1.0.37):** complete retained Geoportal
  Berlin LoD2 source sheets and existing OSM identities anchor the buildings.
  The Humboldt Forum architectural backgrounder supplies the 70 m overall
  silhouette; Landesdenkmalamt `09011177,T,002` supplies Naturkunde's facade
  programme. Dome curvature, lantern, window bays and local member dimensions
  are procedural display fits; original source planes remain preserved.
  New external visual references: Falk2 / Falk Arnhold's *L01 490
  Humboldt-Forum.jpg* and AusleseBeeren's *The Dome Of Berlin Palace.jpg*
  (CC BY-SA 4.0), plus Jörg Zägel's *Berlin, Mitte, Invalidenstrasse 43,
  Museum für Naturkunde.jpg* (CC BY-SA 3.0). The existing JoachimKohler-HB
  Dussmann 2026 reference is reused. Individual links, licences, source conflicts
  and measured budgets are in the [source contract](docs/schloss-dussmann-naturkunde-v137.md).
  All three new per-file credits are mirrored in both manifests. No photograph
  or image texture is bundled or loaded.

## Required attribution

The web viewer retains the complete credits below in its built-in
**Quellen & Lizenzen / Sources & licenses** panel, available from the start
screen, desktop toolbar and mobile menu. As explicitly requested by the owner,
the initial screen and viewer do not open this panel automatically. All per-file
notices and licence records remain packaged unchanged.

Exported PNGs in a published gallery, video clips and other standalone
public-facing deliverables must display, at minimum:

> © OpenStreetMap contributors · 3D building models: Geoportal Berlin (dl-de/zero-2-0)

If Google Maps Platform content was used in producing the artefact,
**also** display the Google attribution required by the Google Maps
Platform Terms (typically a visible "Google" / "Google Maps" credit
and any product-specific notices per the Photorealistic 3D Tiles
policies).

If Wikimedia Commons media was directly used as a texture source,
visual derivative, or published reference plate, also include the
relevant per-file Wikimedia attribution and license notices from
`geo_data/regierungsviertel/wikimedia_references.json`.

When the Kindertransport memorial reconstruction is displayed, retain this
credit in the viewer's source panel or visibly on standalone exports:

> Kindertransport visual references: © Pauline Ahrens, 2021 / Bildhauerei in Berlin (CC BY 4.0)

When the Berlin 3D Mesh viewer is used, also display:

> 3D mesh: Berlin Partner für Wirtschaft und Technologie GmbH

- GRIPS-Theater / Hansaplatz v1.0.39 uses 31 retained Berlin LoD2 parts (dl-de/zero-2-0) and original OSM paths (ODbL-1.0). Five external photographs by De-okin (CC BY-SA 3.0) and Fridolin freudenfett (CC BY-SA 4.0) are credited individually in both Wikimedia manifests and references/wikimedia/README.md. No photograph or texture is bundled. See docs/grips-hansaplatz-v139.md for source/display distinctions.

- **Gymnasium Tiergarten / Hand mit Uhr (v1.0.40):** original Berlin LoD2
  parent `DEBE01YYK0002KxL` preserves all thirteen measured parts and roof
  sheets; the school identifies the blue Aula and 1971–1975 extension.
  OSM node `5140418371` anchors Joachim Schmettau's 1975 hand sculpture.
  The conflicting published 4.5 / 5.5 m heights and bronze / Neusilber
  descriptions remain explicit; local hand and facade subdivisions are
  procedural display fits. Four external photographs by Fridolin freudenfett,
  Michael T Alemu and Rlbberlin (CC BY-SA 4.0) are individually credited in
  both manifests and [the source contract](docs/gymnasium-tiergarten-v140.md).
  No photograph, music-video image, lyric or texture is bundled.
  The separate [Hansaplatz street extension](docs/hansaplatz-streets-v140.md)
  reuses OSM geometry in a bounded 310 × 300 m area, including covered
  at-grade Altonaer Straße ways `455280943` and `455280945`, while preserving
  the GRIPS courts, U9 stairs and covered approaches. Kerb/member dimensions
  are display estimates; no new street photograph is used.


## Gendarmenmarkt perimeter and historic Charité (v1.0.46)

Complete Berlin LoD2 envelopes (dl-de/zero-2-0) and OSM addresses (ODbL-1.0)
anchor the geometry. Individually credited external photographs guide only
procedural facade/material readings. No photograph or texture is bundled.
See [Gendarmenmarkt](docs/gendarmenmarkt-perimeter-sources-v146.md) and
[Charité](docs/charite-historic-facades-v146.md).

## Unter den Linden, Schloss and Museum Island (v1.0.47)

Retained Geoportal Berlin LoD2 sheets (dl-de/zero-2-0) and OpenStreetMap
identities and public-space geometry (ODbL-1.0) anchor this bounded revision.
Source roof geometry, courtyards and original records remain distinct from
procedural windows, columns, sculpture anatomy, stairs and railings.

- **Palais and Friedrich II:** Landesdenkmalamt records
  [09095949](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09095949),
  [09095951](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09095951)
  and [09060118](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09060118)
  establish the building identities and monument history.
  [Bildhauerei in Berlin](https://bildhauerei-in-berlin.de/bildwerk/reiterstandbild-friedrich-der-grosse-5108/)
  documents Christian Daniel Rauch's monument, its 13.5 m overall height and
  Johann Heinrich Strack's enclosure and lamp standards. OSM node `262455591`
  fixes the current location. External photographs by Bahnfrend and
  Bärwinkel,Klaus (CC BY-SA 4.0), Jörg Zägel and Beek100 (CC BY-SA 3.0) guide
  material and silhouette details.
- **Schloss roof structures:** the Humboldt Forum's
  [2024 annual report](https://www.humboldtforum.org/wp-content/uploads/2025/09/HF_Jahresbericht_2024.pdf),
  [lantern account](https://www.humboldtforum.org/de/magazin/artikel/die-sache-mit-dem-kreuz/)
  and [2025 sculpture dossier](https://www.humboldtforum.org/wp-content/uploads/2025/04/20250430_Presseinformation_Balustradenfiguren-2.pdf)
  distinguish the eight prophets, lantern angels and nineteen contemporary
  balustrade sculptures. Their code-built silhouettes do not reproduce scans
  or protected sculpture geometry. The existing AusleseBeeren dome photograph
  (CC BY-SA 4.0) remains credited. See the full
  [source and authorship record](docs/palaces-udl-v147.md).
- **Museum Island:** David Chipperfield Architects'
  [James-Simon-Galerie account](https://davidchipperfield.com/projects/james-simon-galerie)
  supplies architectural context for the complete eight-part LoD2 supplement.
  Leonhard Lenz's *James-Simon-Galerie Berlin 2021-03-13 02.jpg* (CC0) is the
  new visual reference. Existing references are reused for the other museum
  details: Till Niermann (Bode-Museum, CC BY-SA 3.0), HerrAdams (Pergamonmuseum,
  CC BY-SA 4.0), Bahnfrend (Alte Nationalgalerie, CC BY-SA 4.0), Ansgar Koreng
  (Altes Museum, CC BY 4.0) and Times (Granitschale, CC BY-SA 3.0). See the
  [museum evidence record](docs/museums-v147.md).
- **Western Unter den Linden and Komische Oper:** Landesdenkmalamt records
  [09075006](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09075006)
  and [09065009](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09065009)
  identify the Russian Embassy and opera building. The opera's
  [renovation account](https://www.komische-oper-berlin.de/entdecken/sanierung/)
  distinguishes the existing building from planned work. The existing
  Embassy/Aeroflot photographs are reused; Jörg Zägel's Haus Pietzsch view and
  Wolfsraum's 1966 opera-facade view (both CC BY-SA 3.0) are newly credited.
  The latter's 2012 foreground demolition is not presented as current work.
  See [Unter den Linden sources](docs/unter-den-linden-v147.md).

All nine new photo credits are mirrored in
[`geo_data/regierungsviertel/wikimedia_references.json`](geo_data/regierungsviertel/wikimedia_references.json)
and the shipped
[`wikimedia_attribution.json`](src/app/public/dzi/regierungsviertel/wikimedia_attribution.json),
with each file's page, author and license. They are external visual references
only; no new photograph, crop or photographic texture is bundled or loaded.

### Alexanderplatz landmarks (v1.0.49)

The detailed Fernsehturm, Rotes Rathaus and St. Marienkirche retain the
Geoportal Berlin LoD2 envelopes and OpenStreetMap identities. The
Marx–Engels ensemble, Neptunbrunnen and 59 additional mapped Forum trees use
OpenStreetMap geometry (ODbL-1.0), preserving the 161 existing Forum trees.
Procedural facade members, sculpture anatomy and the sunlight-dependent
steel-sphere reflection are display interpretations, not surveyed detail.

Eight additional freely licensed Wikimedia Commons references are recorded
with their authors and licenses in both attribution manifests above.
They remain external references; no photographic material is bundled.
Official dimensions, documented source conflicts, visual evidence and
individual reference credits are listed in the
[Fernsehturm record](docs/fernsehturm-detail-v149.md),
[Rathaus and Marienkirche record](docs/alexander-civic-v149.md) and
[Forum and fountain record](docs/alexander-public-realm-v149.md).

### ULAP and Moabit refinement (v1.0.57)

OpenStreetMap park, bench, stair and building anchors: ODbL 1.0. Existing
Berlin LoD2 envelopes and source roof planes: dl-de/zero-2-0. Historical and
material facts checked against Berlin LDA entries 09050274 and 09050426,
Berlin park descriptions and Rehwaldt Landschaftsarchitekten’s ULAP page.
External image references only; no photograph or landscape plan is bundled:
S. Wetzel, ULAP Freitreppe (CC BY-SA 4.0); Ulf Heinsohn, ULAP Treppe zu
Alt-Moabit (public domain); Bodo Kubrak, Invalidenstraße 58 (CC0); Berlin Brewer,
Lehrter Gefängnis Häuser (CC BY-SA 4.0); Assenmacher, Geschichtspark Blick von
der Zelle auf Beamtenhaus (CC BY-SA 3.0); Singlespeedfahrer, Moabit park views
Berlin 14/17/18 (CC0). Exact URLs/licenses are retained in the mirrored
Wikimedia manifests and docs/ulap-v157-sources.md, docs/moabit-park-v157.md and
docs/moabit-guard-houses-v157.md. Facade rhythm, bench dimensions and stair
width/subdivisions remain display estimates; the coarse ULAP terrain-height
conflict is documented, with no speculative shared terrain deformation.

### Oranien corridors (v1.0.67)

OSM dated street courses, pool outlines and named anchors remain ODbL 1.0.
Complete official Berlin LoD2 source parts and the inspected DOP2025
orthophoto are dl-de/zero-2-0. The bath raster is local QA evidence only,
not a distributed texture. Per-file free-photo attribution for Neue Synagoge
and Tacheles is recorded in both Wikimedia manifests. Fine ornament,
non-surveyed current roof corrections and paving subdivisions are documented
display estimates. See [release source review](docs/release-v1.0.67-review.md).

## v1.0.68 — Scheunenviertel, HU/TU and Teehaus ruin

The step-10 source/detail refinements are documented in
[the v1.0.68 review](docs/release-v1.0.68-review.md),
[Scheunenviertel](docs/scheunenviertel-v168.md),
[HU main building](docs/humboldt-main-v168.md),
[TU and Umlauftank 2](docs/tu-water-v168.md), and
[Teehaus post-fire ruin](docs/teehaus-ruin-v168.md).
Berlin LoD2 and OSM retain their existing licences. Twelve additional free
Commons photographs are credited individually in both attribution manifests;
all previous credits remain. Photographs are external references only and no
image pixels are distributed in the model. Facade and damage details are
reference estimates, distinct from measured envelopes. The Teehaus condition
is dated to the documented post-fire photographs, not an asserted completion
of the 2026 clearing works. Original industrial and pre-fire source geometry
remains in evidence with explicit, limited replacement decisions.

## v1.0.69 — Altbezirk Mitte

The complete pre-merger Mitte building pass uses Berlin LoD2 and ALKIS boundary
data (dl-de/zero-2-0), together with OpenStreetMap footprints and material tags
(ODbL 1.0). The documented 2008 transfer of a small unbuilt embankment is retained
as a historical boundary qualification. Existing building colours, transparent
models and individual landmark detail keep their prior source credits.
New window rhythms and untagged materials are procedural display estimates,
not surveyed facade detail. No new photograph or texture is distributed.
See the [boundary audit](docs/alt-mitte-v169-scope.md) and
[source inventory](docs/alt-mitte-v169-sources.md).

## v1.0.76 — Weinbergspark terrain

Local elevation uses Geoportal Berlin's ATKIS DGM1 (dl-de/zero-2-0), in
DHHN2016 / NHN. The original 1 m source and its 10 m derived subset are
documented in the [terrain evidence](geo_data/regierungsviertel/weinberg-v176/README.md).
The bounded transition apron is presentation geometry, not a surveyed slope
outside the corrected area. Existing LoD2, OSM and reference credits remain.

Additional v1.0.90 external geometry references (no photographic pixels bundled):

- [File:S-Bahn Berlin Westkreuz Stadtbahn.JPG](https://commons.wikimedia.org/wiki/File:S-Bahn_Berlin_Westkreuz_Stadtbahn.JPG) — Jcornelius (Cornelius Kibelka) / CC BY-SA 3.0.
- [File:Bahnhof Sudkreuz Bahnsteig oben von W.jpg](https://commons.wikimedia.org/wiki/File:Bahnhof_Sudkreuz_Bahnsteig_oben_von_W.jpg) — Bukk / CC BY-SA 3.0.
- [File:Berlin S-Bahn Bhf Ostkreuz (S41 1246).jpg](https://commons.wikimedia.org/wiki/File:Berlin_S-Bahn_Bhf_Ostkreuz_(S41_1246).jpg) — Michael.F.H.Barth / CC BY-SA 4.0.
- [File:Berlin - S-Bahnhof Ostkreuz - Neue Ringbahnhalle - Stand 04 2012 (6942355756).jpg](https://commons.wikimedia.org/wiki/File:Berlin_-_S-Bahnhof_Ostkreuz_-_Neue_Ringbahnhalle_-_Stand_04_2012_(6942355756).jpg) — IngolfBLN / CC BY-SA 2.0.
- [Grunewaldturm-01-Frontansicht.jpg](https://commons.wikimedia.org/wiki/File:Grunewaldturm-01-Frontansicht.jpg) — Muck / CC BY-SA 4.0.
- [2021-05-26-Bruecke-Museum-Berlin-Dahlem-Bussardsteig-Werner-Duettmann-A.jpg](https://commons.wikimedia.org/wiki/File:2021-05-26-Bruecke-Museum-Berlin-Dahlem-Bussardsteig-Werner-Duettmann-A.jpg) — Gunnar Klack / CC BY-SA 4.0.

### v1.0.99 Funkturm, ICC and Grunewald-Forst

The three named refinements use retained OSM anchors (ODbL) and Berlin official
LoD2/DGM data (dl-de/zero-2-0). Exact source sheets and scoped correction receipts
remain in the repository. Small facade, member and grave-detail dimensions are
explicit visual estimates. New freely reusable Commons appearance references
are listed individually in both Wikimedia manifests; no photo texture is
bundled. See `docs/icc-v199.md`, `docs/cemetery-grunewald-v199.md` and the
v1.0.99 release review for source roles and limitations.

### v1.0.100 district and regional outlines

The five new Ortsteile use Berlin LoD2 (Geoportal Berlin, dl-de/zero-2-0) and
retained OpenStreetMap geometry (OSM contributors, ODbL-1.0). BER, Grünheide
(Mark) and A10 use bounded OSM source extracts. Heights without source evidence
and narrow route-strip widths are explicitly documented display estimates.
The current state boundary uses the official ALKIS Landesgrenze; the red Wall
trace uses the official Vorderlandmauer mapping from the 25 April 1989 aerial
survey, both Geoportal Berlin, dl-de/zero-2-0. The historic layer is preliminary,
not cadastral survey precision. Source vertices and recorded gaps are retained.
See the v1.0.100 release review and linked source documentation.

Step 10 v202 / v1.0.102 museum, library and Bendlerblock refinements:
Berlin LoD2 (dl-de/zero-2-0) and retained OpenStreetMap geometry (ODbL-1.0)
anchor all source families. Free Commons reference photographs are individually
credited in geo_data/regierungsviertel/wikimedia_references.json and the viewer
attribution manifest; no photo pixels are embedded in these models.
The museum/library documentation and docs/release-v1.0.102-review.md distinguish
measured envelopes from proportional architectural presentation.

## Schools, religious sites, transport and flood extent (v1.0.105)

The complete flood domain uses the retained official Berlin ALKIS state boundary
and the previously documented scope polygons (Geoportal Berlin, dl-de/zero-2-0).
Additional Kurfürstendamm trees use the official Berlin street-tree catalogue,
retrieved 10 October 2026, under the same licence. LoD2 sheets and exact OSM
footprints continue to anchor named architectural and transport refinements.
Per-file freely licensed visual-reference credits remain in the packaged
Wikimedia attribution menu; no photograph or photographic texture is shipped.
See `docs/refinements-v205.md` and its linked site-specific provenance records.

## Pergamon Altar reveal (v1.0.104)

Procedural west-front interpretation. Visual reference: Lestat (Jan Mehlich),
[Berlin – Pergamonmuseum – Altar 02](https://commons.wikimedia.org/wiki/File:Berlin_-_Pergamonmuseum_-_Altar_02.jpg),
2007, [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/). Photograph
not bundled or used as a texture. Reference attribution is included in the viewer
source panel. Architecture and scope references and display estimates are recorded
in [pergamon-altar-v204.md](docs/pergamon-altar-v204.md). No museum scan is redistributed.


## Old Mitte roads and Urania (v1.0.106)

OpenStreetMap contributors (ODbL-1.0), via the retained 29 September 2026
Geofabrik Berlin extract, supply explicit crossing styles, road-marking courses,
lanes and signal anchors. The frozen historical Mitte polygon excludes Wedding
and Tiergarten. Cartographic marking widths, missing traffic direction and the
animated signal phase schedule are display estimates, not live traffic data.
Berlin LoD2 (dl-de/zero-2-0) supplies Urania's complete measured envelope and
retained original roof. The owner's two October 2026 photographs guide the
procedural facade/sign and Arc de 124.5° refinement; no photograph or texture
is included. The public-art inventory supplies the arc's anchor and published
span/height; section dimensions and facade apertures remain documented estimates.
See [scope, source records and preservation](docs/refinements-v206.md).


## Charité Bettenhochhaus and Kapelle-Ufer ministry (v1.0.107)

Retained Berlin LoD2 (Geoportal Berlin, dl-de/zero-2-0) and OpenStreetMap
contributors (ODbL-1.0) anchor the two refinements. Facade rhythm, colors and
small architectural subdivisions are reference-guided display estimates. The
per-image Commons credits are included in the viewer attribution menu; no
reference photograph is bundled or used as a texture. Existing source geometry
and all unrelated details are preserved. See [scope and independent preservation
receipts](docs/refinements-v207.md).


## Western Linden, BMAS and Quartier 206 (v1.0.108)

Retained Berlin LoD2 (Geoportal Berlin, dl-de/zero-2-0) supplies complete measured
building sheets and frontage edges; existing OpenStreetMap contributors' data
remains ODbL-1.0. Window subdivisions, material colours, entrance and decorative
proportions are reference-guided interpretations, not surveyed openings.
The Hungarian Embassy reference is by Jörg Zägel, with perspective/colour edit
by Szilas, CC BY-SA 3.0. Its per-file credit is in both attribution manifests.
BMAS references by Jörg Zägel and Beek100 (CC BY-SA 3.0) are also individually
credited. Existing Dussmann, ARD, Russian Embassy and Aeroflot references are reused with
their retained credits. No reference photographs or textures are bundled.
See [scope, sources and independent preservation](docs/refinements-v208.md).


## Kiez, prison memorials, Volksbühne and Orankesee (v1.0.109)

Retained OpenStreetMap geometry (OSM contributors, ODbL-1.0) anchors the exact
sites, shoreline and mapped public fittings. Berlin LoD2 supplies complete
building sheets; official Berlin bDOM 2025 samples and DOP 2025 guide the
Volksbühne upper volumes (Geoportal Berlin, dl-de/zero-2-0). Original source
sheets and exact replacement receipts remain available. Generic facade aperture
spacing, small perimeter members, colours and the low Platzhaus height are
explicit presentation estimates rather than surveyed detail. New free Commons
reference photographs are individually credited in both Wikimedia manifests;
no photograph or texture is bundled. See [source roles and preservation](docs/refinements-v209.md).

## Civic sites, Wedding and Neukölln — v1.0.110

The four named boulevard corridors retain full OSM source courses (Geofabrik
Berlin, 2026-09-29, ODbL 1.0); only positively tagged road paint is interpreted.
The same snapshot supplies the bounded Theodor-Heuss-Platz park, paths, trees
and immediate carriageways, filling an older context gap. All previous street
surfaces/details remain. Building sheets, DOP alignment and bDOM heights use
Geoportal Berlin, dl-de/zero-2-0. Widths, facade subdivisions
and artwork recognition outside measured data remain documented estimates.

Hella Santarossa's **Blauer Obelisk / Glasnost (1995)** is interpreted with seven
blue glass tiers; it is distinct from the square's Ewige Flamme. Hermannplatz's
**Das tanzende Paar** is a simplified interpretation of Joachim Schmettau's
1985 work; factual description: Jörg Kuhn/Susanne Kähler, Bildhauerei in Berlin.
Reference photographs remain external; no pixels, image crops or textures
are bundled. The following additional free visual references are credited in
the viewer's packaged Wikimedia notice:

- [2005 Heß-Eisstadion.jpg](https://commons.wikimedia.org/wiki/File:2005_He%C3%9F-Eisstadion.jpg) — Angela Monika Arnold / CC BY-SA 2.0 DE.
- [Bayer-Hochhaus-ehem-Schering-Muellerstr-Berlin-Wedding-08-2017.jpg](https://commons.wikimedia.org/wiki/File:Bayer-Hochhaus-ehem-Schering-Muellerstr-Berlin-Wedding-08-2017.jpg) — Gunnar Klack / CC BY-SA 4.0.
- [Berlin, Kreuzberg, Hasenheide 1-6, Karstadt.jpg](https://commons.wikimedia.org/wiki/File:Berlin,_Kreuzberg,_Hasenheide_1-6,_Karstadt.jpg) — Jörg Zägel / CC BY-SA 3.0.
- [Richardplatz 28 1.jpg](https://commons.wikimedia.org/wiki/File:Richardplatz_28_1.jpg) — Frank schubert / CC BY-SA 3.0.
- [Richardplatz 22 1.JPG](https://commons.wikimedia.org/wiki/File:Richardplatz_22_1.JPG) — Frank schubert / CC BY-SA 3.0.
- [Evangelische Bethlehemskirche (Rixdorfer Dorfkirche) am Richardplatz in Berlin-Neukölln.jpg](https://commons.wikimedia.org/wiki/File:Evangelische_Bethlehemskirche_(Rixdorfer_Dorfkirche)_am_Richardplatz_in_Berlin-Neuk%C3%B6lln.jpg) — Neuköllner / CC BY-SA 4.0.
- [Hermannplatz3 Berlin Neukoelln.JPG](https://commons.wikimedia.org/wiki/File:Hermannplatz3_Berlin_Neukoelln.JPG) — Lienhard Schulz / CC BY-SA 3.0.
- [File:Berlin_Theodor-Heuss-Platz_blauer_Obelisk.jpg](https://commons.wikimedia.org/wiki/File:Berlin_Theodor-Heuss-Platz_blauer_Obelisk.jpg) — Clemensfranz / CC BY 2.5.
- [File:Berlin_rbb_Gebaeudekomplex.jpg](https://commons.wikimedia.org/wiki/File:Berlin_rbb_Gebaeudekomplex.jpg) — Eva K. / Eva K. / CC BY-SA 2.5.
- [File:Berlin_Rbb_tv_center.jpg](https://commons.wikimedia.org/wiki/File:Berlin_Rbb_tv_center.jpg) — Dabbelju / CC BY-SA 3.0.
- [File:WestendMasurenalleeHausdesRundfunks1.JPG](https://commons.wikimedia.org/wiki/File:WestendMasurenalleeHausdesRundfunks1.JPG) — Fridolin freudenfett (Peter Kuley) / CC BY-SA 3.0.
- [File:Berlin-Wilmersdorf,_Haus_Ruhrstra%C3%9Fe_2_(Versicherungsgeb%C3%A4ude).JPG](https://commons.wikimedia.org/wiki/File:Berlin-Wilmersdorf,_Haus_Ruhrstra%C3%9Fe_2_(Versicherungsgeb%C3%A4ude).JPG) — Dguendel / CC BY 4.0.
- [File:Westf%C3%A4lische_Stra%C3%9Fe_89A-90_Berlin-Wilmersdorf.jpg](https://commons.wikimedia.org/wiki/File:Westf%C3%A4lische_Stra%C3%9Fe_89A-90_Berlin-Wilmersdorf.jpg) — Bodo Kubrak / CC0.

Detailed source/estimate/ownership records: `docs/boulevard-transport-v210.md`,
`docs/west-civic-v210.md`, `docs/wedding-sites-v210.md` and
`docs/neukoelln-places-v210.md`.

Theatre-neighbourhood v218 visual references (photographs not bundled):
Jörg Zägel: Kalkscheunenstraße 4–5 (2010-04-12) and Reinhardtstraße 19
(2010-04-25), CC BY-SA 3.0; Ansgar Koreng: Berlin Kalkscheune (2014-10-03),
CC BY-SA 3.0 DE; Molgreen: Albrechtstraße 13–14 / Schiffbauerdamm 8
(2023-06-30), CC BY-SA 4.0. Exact file pages/licenses are in the Wikimedia
attribution manifests. Source geometry remains Geoportal Berlin LoD2.

## Hospitals, schools and Rosenthaler Platz — v1.0.128

Bounded recognition uses retained Geoportal Berlin LoD2 (dl-de/zero-2-0),
OpenStreetMap footprints, building parts and entrance axes/counts (ODbL 1.0),
and public operator/heritage records. Unsurveyed facade spacing, inferred
storey heights, the Sophienkirche tower profile, and stair widths/depths are
explicit display estimates. Source bodies, courtyards and unrelated details
remain retained. See `docs/refinements-v228.md` and its linked evidence.

Additional reference only: [Sankt Oberholz Berlin.jpg](https://commons.wikimedia.org/wiki/File:Sankt_Oberholz_Berlin.jpg),
Thomas Angermann, 3 February 2006, CC BY-SA 2.0. Full credits remain in both
Wikimedia manifests; no photo pixels or photographic texture are bundled.


## v229 park, Panke, Wedding and district-court details

This pass uses the retained OpenStreetMap/Geofabrik geometry and official Berlin
DGM/LoD2 sources under their existing attributions. Bank material, original
abstract graffiti and small architectural fittings are explicitly illustrative.
No external photographs or copied graffiti artwork are shipped. The detailed
source and preservation records are linked from docs/refinements-v229.md.

## v1.0.130 — named northern/western sites and residential hints

Additional bounded source geometry uses Geoportal Berlin LoD2 (`a_lod2`,
dl-de/zero-2-0) and retained OpenStreetMap data © OpenStreetMap contributors
(ODbL-1.0). Source archive hashes, original owners and finite scope receipts
are retained in the v230 manifests under `geo_data/regierungsviertel/`.
Reference-only architectural evidence includes Berlin's monument register,
BEW/LAGeTSi's Reuter-West environmental report (2025), InselCampus history,
Berlin's botanical-park and Marzahn documentation, and architect Frank Schiffer's
Choriner Straße project documentation. No remote photo, scan or texture is bundled.
Axel Mauruszat's Wikimedia Commons photograph “HKW Reuter West Kuehlturm.jpg”
(2007, attribution-only) informs the cooling-tower silhouette and panel rhythm;
it is not redistributed. Window spacing, unmeasured material hues, tower-shell
thickness and monument simplification remain original illustrative geometry.
See `docs/refinements-v230.md` and its linked site documents for exact sources.

## v1.0.133 — ordinary house roofs, entrances and curb edges

The retained complete ALKIS Ortsteil boundaries and measured LoD2 house sheets
come from Geoportal Berlin under dl-de/zero-2-0. Mapped entrances, building
footprints and raised curb courses use retained OpenStreetMap/Geofabrik Berlin
data © OpenStreetMap contributors (ODbL-1.0). All source hashes and complete
selection/ownership receipts remain in the v233 evidence files. Door dimensions,
leaf arrangement and colours, gutter cross-sections and untagged curb widths
and heights are display estimates. No photographs or textures are bundled.
See `docs/house-details-v233.md` and its linked source records.


## v1.0.134 — clarified Steglitz-Zehlendorf house treatment

The v233 LoD2, ALKIS and OpenStreetMap source treatment extends to existing
Steglitz-Zehlendorf coverage under the same licences. The eight additional
complete Ortsteil rings come from Geoportal Berlin's ALKIS WFS. Existing
source-bound replacements and fittings are retained. Unsurveyed door/gutter
sizes remain display estimates; curb lines without height evidence do not
imply invented raised steps. See docs/house-details-v234.md.


## v1.0.135 — Kurfürstendamm and Tauentzien street fronts

The retained Geoportal Berlin LoD2 and ALKIS sources (dl-de/zero-2-0), and
OpenStreetMap/Geofabrik Berlin sources © OpenStreetMap contributors
(ODbL-1.0), support the existing building and street geometry. Source hashes
and complete preservation receipts accompany the v235 evidence. Primary
architecture references are linked there; no photographs are redistributed.
Window divisions, glazing colours, shallow reveal dimensions and unspecified
paint widths/phases remain cartographic estimates. Existing measured roofs,
source axes, entrances and authored landmarks are retained. See
`docs/refinements-v235.md` and its linked evidence.


## v1.0.136 — complete mapped BER airport

The complete source geometries are retained from OpenStreetMap API extracts
© OpenStreetMap contributors (ODbL-1.0), with immutable input hashes. FBB
terminal/airport information and DFS architecture references support the
interpretation; no airport plans, photographs or textures are redistributed.
Tagged heights, widths, min-heights and footprint holes are preserved. Untagged
building heights, facade divisions/colours, taxiway widths and access-deck
heights are explicitly documented display estimates. BER is in Brandenburg;
this finite requested airport scope does not imply wider district expansion.
See `docs/refinements-v236.md` and its linked source evidence.


## v1.0.137 — Hansaviertel, Moabit and Tiergarten

Retained complete Geoportal Berlin LoD2 source sheets (dl-de/zero-2-0) and
OpenStreetMap data © OpenStreetMap contributors (ODbL-1.0) anchor the requested
buildings and park details. Primary heritage, architect, school, district and
operator references support interpretation; no remote photographs or textures
are bundled. Exact library corrections retain their original source evidence.
Unsurveyed facade subdivisions, material colours and furnishing dimensions are
explicit display estimates. See `docs/refinements-v237.md` and linked evidence.


## v1.0.138 — elevated U-Bahn and music venues

The additions retain OpenStreetMap rail, roof, platform and entrance courses
(© OpenStreetMap contributors, ODbL) and official Berlin LoD2 source surfaces
under the licenses already recorded above. Operator/BVG, structural-engineering
and Berlin monument references establish public identity and recognizable form;
no reference photograph, copyrighted plan or texture is bundled. Unmeasured
heights, supporting-frame dimensions and facade subdivisions remain display
estimates. See `docs/refinements-v238.md` and its linked source receipts.


## v1.0.139 — Schlossplatz and northern Mitte street fronts

Retained Berlin LoD2/bDOM (Geoportal Berlin, dl-de/zero-2-0) and OpenStreetMap
contributors (ODbL-1.0) anchor the complete named owners, roof profiles, public
street alignment and mapped entrances. Exact previous pane/source receipts
preserve the existing city. New facade fittings, reflections, ornament and
material hues are documented procedural estimates, not surveyed facade data.
Primary operator, architect and monument-authority pages identify each site;
no photographic texture, downloaded logo or font is bundled. Fred Romero's
17 August 2016 photographs “Berlin - Altes Stadthaus.jpg” and “Berlin - Altes
Stadthaus (2).jpg” (CC BY 2.0) are individually credited in both packaged
attribution manifests. See `docs/refinements-v239.md` and its linked source notes.


Quartier 207 reference only: Jörg Zägel, 17 June 2010,
[Berlin, Mitte, Friedrichstrasse 76–78, Galeries Lafayette](https://commons.wikimedia.org/wiki/File:Berlin,_Mitte,_Friedrichstrasse_76-78,_Galeries_Lafayette.jpg),
CC BY-SA 3.0. Full credits are included in both Wikimedia manifests; no image
pixels or photographic texture are bundled.

IHZ base visual reference (no bundled media):
[Denis Apel / flyingpixel.de / Wikipedia, 2011-03-04](https://commons.wikimedia.org/wiki/File:Internationales_Handelszentrum_Berlin_Sockel_Denis_Apel_CC.jpg),
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).


## v1.0.144 — Torstraße and Danziger Straße

The additions retain complete Geoportal Berlin LoD2 surfaces (dl-de/zero-2-0),
existing source-bound pane receipts and OpenStreetMap street alignment
(© OpenStreetMap contributors, ODbL-1.0). Primary Berlin monument records and
GRAFT's Paragon project page identify special buildings protected from the
ordinary facade pass. No photograph, plan, external texture or font is bundled.
Glass hues, shallow profiles and previously unrecorded ordinary window
subdivisions are explicit display estimates, not surveyed elevations.
See `docs/street-fronts-v244.md` and its linked evidence.


## v1.0.145 — Torstraße 138 and Danziger Straße 57

Retained Berlin building geometry (dl-de/zero-2-0) and OpenStreetMap identities
(ODbL-1.0) remain authoritative for the complete buildings. Primary heritage
records: [Torstraße 138, 09080095](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09080095)
and [Danziger Straße 57, 09075102](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09075102).

Reference-only photographs: Landesdenkmalamt Berlin, Torstraße 138 facade,
1999 ([official image](https://denkmaldatenbank.berlin.de/media/uploads/Mit/03/09080095a.jpg));
Bodo Kubrak, *Danziger Straße 57 (Berlin-Prenzlauer Berg).jpg*, 20 June 2016,
[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Danziger_Stra%C3%9Fe_57_(Berlin-Prenzlauer_Berg).jpg),
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
No photograph, texture or image pixels are redistributed. Small fitting
positions, dimensions and material tones are procedural display estimates,
not surveyed facade data or a claim of the current renovation state.
Full references also ship in the viewer's source menu and attribution record.
See `docs/street-landmarks-v245.md` and linked source/evidence records.


## v1.0.147 — Hermann-Ehlers-Platz and Rathaus Steglitz street connections

The complete paving ring and holes of OpenStreetMap relation 10741017, five
Schloßstraße ways and six mapped island kerbs derive from the retained Berlin
extract (© OpenStreetMap contributors, ODbL-1.0). Full identities and unchanged
prior-source receipts are recorded in `docs/hermann-ehlers-v247.md` and
`docs/schlossstrasse-v247.md`. Unmapped fitting heights and colours are display
estimates. Official [Senate project text](https://www.berlin.de/sen/uvk/mobilitaet-und-verkehr/verkehrsplanung/fussverkehr/fussverkehrsprojekte/modellprojekte/hermann-ehlers-platz/)
and the [district project record](https://mein.berlin.de/vorhaben/2024-00949/)
are used only to distinguish proposed future works from the existing square.
No image, plan, photograph, texture or font is redistributed.

## v1.0.148 — Hermann-Ehlers-Platz fountain and Albrechtstraße 131

Retained OpenStreetMap way 775414456 (© OpenStreetMap contributors, ODbL-1.0)
anchors the fountain footprint. [Bildhauerei in Berlin](https://bildhauerei-in-berlin.de/bildwerk/brunnenanlage-5560/)
describes its clinker rim, concrete basin and three fountain groups. The mapped
footprint is retained where catalogue overall dimensions differ; unsurveyed
small heights and material tones remain documented display estimates.

Albrechtstraße 131 retains its complete Berlin LoD2 source owner
DEBE06YYB0000PVc (Geoportal Berlin, dl-de/zero-2-0), identified by
[Landesdenkmalamt Berlin, 09065472](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09065472).
Reference-only facade photograph: Muns, 20 April 2013,
[130420-Steglitz-Albrechtstraße-131-Ehlers-Platz.JPG](https://commons.wikimedia.org/wiki/File:130420-Steglitz-Albrechtstra%C3%9Fe-131-Ehlers-Platz.JPG),
[CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
No photograph, photographic texture or font is bundled. Small facade
subdivisions remain explicit approximations. See `docs/steglitz-followup-v248.md`.

## v1.0.149 — mapped street complements and Danziger tram

Existing OpenStreetMap ground, elevated-kerb and explicitly marked zebra-crossing
ways anchor the additional street complements within retained city coverage.
No untagged crossing is represented as a zebra crossing. Danziger tram railheads
follow retained 1435 mm-gauge tracks; both Husemannstraße platforms retain their
mapped centerlines. Platform widths and small fittings are display estimates.
The stationary yellow seven-section, 40 m Flexity is an illustrative recognition
model, not a surveyed vehicle or timetable simulation. BVG route and vehicle facts:
https://www.bvg.de/de/verbindungen/linienuebersicht/m10 and
https://unternehmen.bvg.de/wp-content/uploads/2023/04/BVG_PLUSNAVI_0123_barrierefrei.pdf .
Vehicle dimensions also follow Bombardier’s 2008 Flexity Berlin data sheet
(reference only): https://trampicturebook.de/tram/download/bombadier/Flexity-Berlin.pdf .
No source photographs or photographic textures are bundled. Existing ODbL and
Geoportal Berlin source notices continue to apply. See the v249 street/tram notes.


## v1.0.152 — Gipsdreieck, Koppenplatz, Kulturbrauerei and Hauptbahnhof

Retained Geoportal Berlin LoD2 (dl-de/zero-2-0) and OpenStreetMap contributors
(ODbL-1.0) anchor the existing named buildings, plant beds and street courses.
Reference-only photographs: Kastanienbaum director's house, **LDA-Archiv,
Bittner 2008**, https://denkmaldatenbank.berlin.de/media/uploads/Mit/04/09035166b.jpg ;
Koppenplatz school, **Landesdenkmalamt Berlin, 1999**,
https://denkmaldatenbank.berlin.de/media/uploads/Mit/02/09035078a.jpg .
The authority's records 09035166 and 09035078 guide storey count, portal and
turret recognition. Milchhalle is a historical-name reference at Auguststraße 50;
retained current OSM tenant metadata is unchanged. Kulturbrauerei operator
history/site guide: https://www.kulturbrauerei.de/gelaende/geschichte/ and
https://www.kulturbrauerei.de/gelaende/guide/ . Hauptbahnhof level arrangement:
https://www.bahnhof.de/downloads/station-plans/1071.pdf . No photograph, plan,
external font or texture is redistributed. Small unsurveyed dimensions remain
explicit display estimates. See the three v252 source/geometry notes.

## v1.0.153 — illustrative BVG bus

One stationary yellow city bus is placed beside retained OpenStreetMap stop
817754406 and platform 382412794, Hauptbahnhof (Invalidenstraße). Vehicle shape
and lettering are original procedural display geometry; dimensions are estimates,
not a surveyed vehicle or live service. Existing OSM ODbL-1.0 and Geoportal Berlin
terrain notices apply. No external photograph, logo file, font or texture is used.

## v259 — missing church and high-rise upper structures

The three additive height reconstructions retain original Geoportal Berlin LoD2
(dl-de/zero-2-0) and OpenStreetMap (ODbL-1.0) identities and footprints.
Emmauskirche and Apostel-Paulus parish publications support their current forms
and 74 m / 86 m heights. The LUX/Narva tower's 63 m height is an OSM value;
&MICA's project description and Hans Glave's exterior photograph support the
five-storey glass addition. External photographs/PDFs are reference-only, not
distributed textures. Unmeasured shaft sections and fittings are explicit
display estimates. Exact links and retained source receipts:
[height-reconstruction-v259.md](docs/height-reconstruction-v259.md).

## v260 — City West theatres and Karl-Marx-Allee cinemas

Complete existing Geoportal Berlin LoD2 (dl-de/zero-2-0) and OSM (ODbL-1.0)
source records are retained for the six named venues. Three precise western
OSM proxies yield to 88 complete measured parts. Kino International's exact
coarse lower-front closure is corrected using the official nine-metre cantilever
description; its original roof and full original source remain retained.
Architecture/photo references are credited in the linked site records; images
remain reference-only and are not redistributed. New geometry, abstract relief
cues and lettering are original procedural interpretations. Small fittings and
colours are explicit display estimates. See [v260 sources](docs/venues-v260.md).

The owner withdrew the three Columbiahalle recordings in v1.0.160. Current
viewer/package assets contain no recordings, recording player or audio. Supplied
photos/videos are reference-only evidence for original procedural lighting,
performer/audience silhouettes and entrance lettering; no frames are bundled.
See [Columbia graphic loop](docs/columbia-graphic-v260.md).

## v261 — Adlershof, Kühn, Tempelhof, U-Bahn and Charité

Existing Geoportal Berlin LoD2 (dl-de/zero-2-0) and OpenStreetMap (ODbL-1.0)
owners remain retained. Exact Adlershof owner transfers and the bounded Kühn
workshop supplement are documented with full source receipts. Tempelhof's
complete earlier airport sheets are preserved. BVG station information and
retained OSM stair axes support the seven new entrances.

External references are not bundled imagery: Schibo's two 2024 Charité views
(CC BY-SA 4.0); Layla Fetzer's 2020 Luftbrückendenkmal photographs
(CC BY 4.0, Bildhauerei in Berlin, text Kähler/Kuhn); Andreas FranzXaver Süß's
Tempelhof view (Berliner Zentrum Industriekultur); David Ulrich / S-Bahn Berlin
GmbH's Brandenburger Tor entrance view. The public visual-reference attribution
file carries the individual links and credits. New lettering, facade fittings
and monument geometry are procedural interpretations; unmeasured dimensions
are display estimates. See [v261 sources and checks](docs/sites-v261.md).

The v261 bounded Windkanal contour and Kühn workshop palette use WISTA / Adlershof and Fritz-Kühn-Gesellschaft photographs as external references only. No photograph is bundled or loaded; the original owners retain copyright. URLs and usage limits are included in the packaged visual-reference attribution.

## v262 — outer-house appearance and EUREF campus

Existing Geoportal Berlin LoD2 (dl-de/zero-2-0) and OpenStreetMap
(ODbL-1.0) owners remain retained. The outer palette and unsurveyed window
fittings are illustrative; roof transfers preserve complete measured sheets.
EUREF operator, architects and heritage references support site identity and
recognition. The current Gasometer reference photograph is © EUREF AG. External imagery is reference-only, never a bundled texture.
Conflicting Gasometer envelopes and estimated facade fitting are documented
with the exact transfers in [v262 evidence](docs/outer-euref-v262.md).

## v263 — remaining generic house clusters

The retained Geoportal Berlin LoD2 source geometry (dl-de/zero-2-0) and
OpenStreetMap observations (© OpenStreetMap contributors, ODbL-1.0) support the
selected ordinary-house locations and source colours/materials. No new image
or source download is bundled. Window rhythm and unknown-material palette are
illustrative; retained explicit source colours keep priority. Exact source
receipts, protection of earlier details and limits are documented in
[v263 evidence](docs/grey-clusters-v263.md).

## v266 — central landmarks and requested neighbourhoods

Complete retained Geoportal Berlin LoD2 (dl-de/zero-2-0) and OpenStreetMap
(ODbL-1.0) records support the mapped owners, plans and public-space fittings.
The Anhalter portico's exact coarse closure yields to an open model retaining
its complete measured roof and all source sheets as evidence. New facade details,
roof interpretation, lettering and anonymous grave markers are procedural
interpretations; unmeasured dimensions remain explicit display estimates.
External architectural photographs remain reference-only, with no pixels or
textures distributed. Credits include Nico Kupfer / Berliner Zentrum
Industriekultur; Christian Gahl and Marcus Bredt / gmp; Enrico Cano / RPBW;
and Potsdamer Platz's operator exterior (individual photographer unspecified).
Site-specific references and limitations: [v266 sources](docs/sites-east-west-v266.md).

The v266 northern continuation uses external architectural references from Archiv BBR (2001), Literaturforum im Brecht-Haus, Egbert Schmidt / EVFBS, peb+, Werner Huthmacher / Bodamer Faber, Stefan Müller / Müller Reimann, Schnepp Renou / Horst Stasny / euroluftbild.de and Stefan Mueller for O&O Baukunst, and Bartlomiej Banaszak for DB. Individual photographers are identified where credited. Copyright remains with each source; no photographic pixels are bundled. Full source URLs and credits are in the public visual-reference attribution and the v266 reference documents.

## v267 — Schlesisches Tor and Kreuzberg streets

Complete retained Geoportal Berlin LoD2 and OpenStreetMap records support the
named source buildings and mapped public equipment; the original source licences
and attribution remain unchanged. New facade openings, small material cues and
furniture dimensions are documented display estimates. The Feuerwache Kreuzberg
references are credited to Berliner Feuerwehr and Sara Lühmann / Bezirksamt
Friedrichshain-Kreuzberg. Reinhard Friedrich / Akademie der Künste supports the
historical architect attribution. No photographic pixels, mural artwork or
protected plans are bundled. See [v267 evidence](docs/kreuzberg-v267.md) and the
public visual-reference attribution.

Schlesisches Tor architectural evidence: Landesdenkmalamt Berlin, object
09031242, and BVG (2018 planning report; proposed lifts are not modelled).
Visual reference: [Jörg Zägel, 4 May 2012](https://commons.wikimedia.org/wiki/File:Berlin,_Kreuzberg,_Skalitzer_Strasse,_Bahnhof_Schlesisches_Tor.jpg),
[CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). No photograph
or plan is distributed; roof and fitting dimensions remain display estimates.

## v268 — Köpenicker Straße and power-station context

Complete Geoportal Berlin LoD2 (dl-de/zero-2-0) and retained OpenStreetMap
(© OpenStreetMap contributors, ODbL-1.0) support the exact source owners,
chimney rings and mapped-use points. Original sheets remain retained.
Facade subdivisions, frame dimensions and small recognition fittings are
procedural display estimates. No external photograph or plan is distributed.
External visual references: Kraftwerk Berlin / Schaltraum Berlin GmbH
(individual photographer unspecified), Florian Rizek / Berliner Zentrum
Industriekultur, Helmchen Event + Location / visitBerlin, and Jörg Zägel's
1 May 2012 Heeresbäckerei photograph (CC BY-SA 3.0). The public visual-reference
ledger records original URLs, credits and usage limits. Heritage, BEW and
Berlin planning references distinguish the former venue from active HKW Mitte.
See [v268 sources and checks](docs/koepenicker-v268.md).


## v269 — Moabit and Mierendorffplatz

Complete retained Geoportal Berlin LoD2 and ALKIS data (dl-de/zero-2-0),
and © OpenStreetMap contributors (ODbL-1.0), support existing owner geometry,
street-front matches, the fountain and four U7 access axes. The separate LOR
2021 quarter polygons used for the distribution audit are © Amt für Statistik
Berlin-Brandenburg, [CC BY 3.0 DE](https://creativecommons.org/licenses/by/3.0/de/),
via [Geoportal WFS](https://gdi.berlin.de/services/wfs/lor_2021). They are not
an architectural survey and do not expand model coverage.

Architectural evidence: Dominikanerkloster Sankt Paulus, Evangelische
Kirchengemeinde Tiergarten, Landesdenkmalamt Berlin, Bezirksämter Mitte and
Charlottenburg-Wilmersdorf, Turmstraße area management and BVG. External visual
references include Erzbistum Berlin / Dominikaner (individual photographer
unspecified), Sascha Gebauer, KHMM / Bezirksamt Charlottenburg-Wilmersdorf
(2012 garden view), and A.Savin's 2021 Heilandskirche photograph under the
[Free Art License 1.3](https://artlibre.org/licence/lal/en/). No photographic
pixels or protected plans are redistributed. Small fittings and photograph-
derived roof dimensions remain display estimates. Exact credits and source
URLs are in the public visual-reference ledger and [v269 notes](docs/moabit-mierendorff-v269.md).


## v270 — Tacheles photographic sightlines

Complete retained Geoportal Berlin LoD2 (dl-de/zero-2-0) and © OpenStreetMap
contributors (ODbL-1.0) support building owners, measured roof sheets, street
courses and the 1435mm tram gauge. The owner's ten supplied photographs are
reference-only; no photograph, cropped image, recording or raster texture is
redistributed. Facade subdivisions, colours and small architectural fittings
are explicit procedural estimates fitted to those sources.

The wall artwork **Bring Them Home NOW**, at Auguststraße 92, is credited to
**Benzi Brofman**. Its stylized geometric interpretation follows the supplied
photographs, with artist/location cross-checks from Zentralrat der Juden,
Jüdische Kulturtage Berlin and Jüdische Gemeinde Münster (Sharon Fehr).
Golgathakirche references: Landesdenkmalamt Berlin, object09080455 and its
1998 exterior photograph (individual photographer unspecified); Maschalsky /
Kultur Büro Elisabeth; Berliner Architekturwelt1901 / Zentral- und
Landesbibliothek Berlin. No source photograph or protected plan is bundled.
Source URLs, original credits and limits are recorded in the public
visual-reference ledger and [v270 notes](docs/tacheles-view-v270.md).

## Northern ordinary-house appearance, v271

The finite Weinbergspark, Zionskirchplatz/Arkonaplatz, Kastanienallee and
Kollwitzplatz corrections reuse the existing credited Berlin LoD2 and
OpenStreetMap source owners, unchanged geometry and retained colour/material
evidence. The user screenshots are diagnosis references only and are not
bundled. Unknown plaster and roof hues are contextual display estimates, not
current individual facade surveys. Source proofs and protection rules are in
`docs/northern-houses-v271.md` and its three component evidence notes.


## Step 10 v272 — HAU, GRIPS, Technikmuseum and Berlin newspaper buildings

Complete selected Berlin LoD2 source surfaces: Geoportal Berlin,
dl-de/zero-2-0; retained OpenStreetMap plans, road/rail courses and POIs:
OpenStreetMap contributors, ODbL 1.0. Original source hashes and unchanged
ownership records are retained with the v272 evidence.
Architectural/public references: HAU Hebbel am Ufer, GRIPS Theater, Landesdenkmalamt
Berlin, Stiftung Deutsches Technikmuseum Berlin, Axel Springer, taz,
E2A architects and Schnetzer Puskas, Pressehaus Berlin and gmp.
Public-art reference credit: Peter Lenk, Friede sei mit Dir, former taz house.
Only a small independently authored geometric interpretation is shown.
The Pressecafé frieze reference is credited to Willi Neubert; its figures
and composition are not traced. Reference-only photographs are credited to
Jürgen Fehrmann, Ériver Hijano, C. Kirchner and Marcus Bredt.
BERLINER VERLAG motion follows the operator's description; speed is illustrative.
BERLINER ZEITUNG lettering is an owner-requested historical reinstatement.
No source photograph, video, recording or photographic texture is distributed.
Fine geometry and colors not surveyed are explicitly documented display estimates.
Source URLs, model boundaries and licensing: docs/press-quarter-v272.md,
docs/theatres-v272.md, docs/technikmuseum-v272.md, docs/alexander-north-v272.md.

v1.0.173 existing city colour audit: retained Berlin LoD2/ALKIS and OpenStreetMap
source ownership govern fallback-only paint changes in core, primary streamed,
legacy street-front and Alt-Mitte layers. Unknown facade/roof paint is a restrained
contextual display estimate, not surveyed per-address colour. All public source
packets and geometry remain unchanged by these colour passes. Complete source,
material-protection and incident-face receipts are documented in
primary-colours-v273.md, core-house-colours-v273.md,
legacy-house-materials-v273.md and remaining-alt-mitte-colours-v273.md under docs/.

v1.0.173 Gymnasium Steglitz historic-window correction: the owner-supplied
Heesestraße and courtyard photographs guide the remaining old-building frames,
arches and brick bands. Unseen opening positions remain explicit estimates.
Original measured envelopes, the modern extension and earlier Aula/courtyard
models remain intact. Photographs are reference-only and are not distributed.
See docs/steglitz-windows-v273.md.


v1.0.174 school, theatre and northern culture refinement: complete retained
Geoportal Berlin LoD2 and official DOP/bDOM evidence (dl-de/zero-2-0), with
existing OSM attribution, supports the measured building envelopes and exact
old-owner transfer. Operator, architect and LDA references establish identities
and visual details; small facade/roof fittings are estimated. Reference photos
are not distributed as runtime textures or assets. Schönhauser Tor reference:
Jörg Zägel, 2010, “Berlin, Mitte, Torstrasse 49, Wohn- und Geschaeftshaus
Schoenhauser Tor.jpg”, Wikimedia Commons, CC BY-SA 3.0 (same reference as v166).
The owner clarified Volksbühne's stage tower and stage roofs; no bookshop or
recorded concert video is introduced. See docs/culture-schools-v274.md and its
linked site-specific evidence and source records.

The v274 build uses `@gfx/zopfli` 1.0.15 (Apache-2.0, Fuji Goro and Google)
for a finite set of lossless Gzip source literals. The compressor and its
WebAssembly module are build dependencies only; the browser keeps the existing
Gzip decoder. Source: https://github.com/gfx/universal-zopfli-js.

v1.0.175 Großer Tiergarten Werkhof: complete retained Geoportal Berlin LoD2,
official DOP 2025 and bDOM evidence (dl-de/zero-2-0), with OpenStreetMap site,
use and storey data (© OpenStreetMap contributors, ODbL), identify the exact
compound at Straße des 17. Juni 31. The district's public Werkhof listing and
the Senate's 10 December 2024 property inventory establish its operational
uses. Two erroneous LoD2 heights are corrected against independent bDOM roof
samples; a tree-obscured canopy height and unmeasured fittings/planting remain
explicit display estimates. All original source sheets are retained. The user's
viewer screenshot and official orthophoto are references only; no image pixels
or new textures are bundled. See docs/tiergarten-werkhof-v275.md.


v1.0.176 roads, Verkehrskanzel and both zoos: complete retained Geoportal Berlin
LoD2/DOP/bDOM evidence (dl-de/zero-2-0) and OpenStreetMap geometries and species
records (© OpenStreetMap contributors, ODbL 1.0) support the finite corrections.
Landesdenkmalamt Berlin and Bezirksamt Charlottenburg-Wilmersdorf identify the
traffic pavilion; the district photograph by Farchmin (2022) is reference only.
Zoo Berlin and Tierpark Berlin operator pages establish current species and
site identities. Independent authored animal silhouettes, facade fittings and
unmeasured cabin dimensions are explicitly display estimates. No operator map,
photograph, recording or other new image pixels are distributed. Original
source sheets and old-owner receipts are retained. Sources and limits are in
docs/street-curves-v276.md, docs/verkehrskanzel-v276.md, docs/zooWestV276.md and
docs/tierpark-v276.md.


v1.0.177 Nordufer, Moabit, Lehrter Straße and Bayer: complete retained
Geoportal Berlin LoD2 sheets and official summer-2025 one-metre bDOM data
(dl-de/zero-2-0), with OpenStreetMap footprints and parts
(© OpenStreetMap contributors, ODbL 1.0), support the bounded replacements.
RKI, BEW, Landesdenkmalamt Berlin, BIM, Kulturfabrik/Filmrauschpalast/
Slaughterhouse, BEOS/Berlin Decks, Implenia and GSE public architectural
references establish identity, completion and recognition. Unknown facade
openings, internal Berlin Decks roof boundaries and minor fittings remain
explicit display estimates. Current height evidence corrects low generic
Bayer and Decks prisms; no proposed future RKI tower is depicted. Reference
photographs are not distributed as pixels or textures. Complete original
source and exact ownership receipts remain. See docs/rki-moabit-v277.md,
docs/lehrter-v277.md and docs/bayer-campus-v277.md.

v1.0.181 Mitte, City West and transit: retained Geoportal Berlin complete source
sheets (dl-de/zero-2-0) and OpenStreetMap features (© OpenStreetMap contributors,
ODbL 1.0) support the bounded facade, road, station and fountain refinements.
Operator, architect, LDA and DEGES references distinguish current buildings and
ongoing motorway works. Unmeasured fittings and sculpture dimensions remain
explicit display estimates. Weltkugelbrunnen photographs: © BACW/Farchmin and
© BACW/KHMM (22 August 2006). Brandenburg Gate station photograph: © David
Ulrich / S-Bahn Berlin GmbH. Oranienburger Tor portal photograph: © ukamp,
13 December 2012 (published 15 December 2012). These are visual references only;
no image pixels, textures, concert recordings or other new media are distributed.
See docs/weltkugel-v281.md, docs/citywest-transport-v281.md,
docs/transit-v281.md and docs/transit-v281-references.json.

Mitte v281 visual references: © Dronebrothers / Berliner Ensemble (courtyard);
Jörg Zägel, “Berlin, Mitte, Schiffbauerdamm 5, Mietshaus.jpg”, 28 April 2010,
CC BY-SA 3.0; Landesdenkmalamt Berlin photographs of Dorotheenstraße 35 and 37
(2001). These photos establish recognition only; no photograph or texture is
redistributed. See docs/mitte-ensemble-v281.md and the public visual credits.

Additional v1.0.181 exterior references: Moabit coal handling uses complete
OpenStreetMap ways (© OpenStreetMap contributors, ODbL 1.0), Geoportal Berlin
DOP 2025 (dl-de/zero-2-0), Landesdenkmalamt Berlin, Berliner Zentrum
Industriekultur and BEW. The historical photograph
[*HWK Moabit Berlin 2.JPG*](https://commons.wikimedia.org/wiki/File:HWK_Moabit_Berlin_2.JPG)
is by Denis Apel, 22 March 2005, [CC BY-SA 3.0 Germany](https://creativecommons.org/licenses/by-sa/3.0/de/).
Machine dimensions, static crane pose and stockpile volumes remain estimates.
See [source and estimate record](docs/moabit-coal-v281.md) and its reference ledger.

JVA Moabit and the Hohenschönhausen memorial use official justice, memorial
and heritage accounts, distinguished from the former Lehrter Straße prison.
Exterior references: [*JVA Moabit.JPG*](https://commons.wikimedia.org/wiki/File:JVA_Moabit.JPG),
Elkawe, crop/correction by Sir James, 26 August 2009; and
[*Clp 20100309 Gedenkstätte Berlin-Hohenschönhausen Wachturm.jpg*](https://commons.wikimedia.org/wiki/File:Clp_20100309_Gedenkst%C3%A4tte_Berlin-Hohensch%C3%B6nhausen_Wachturm.jpg),
Christian Liebscher (Platte), 9 March 2010; both
[CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
These historical photographs guide public exterior recognition, not current
colour or dimensional surveys. See docs/prison-enclosures-v281-references.json.

Charlottenburg parterre: retained OpenStreetMap hedges and fountain, SPSG garden
and accessible-route accounts, and Berlin's public garden description. The
Chancellery forecourt uses [BBR / Museum der 1000 Orte](https://www.museum-der-1000-orte.de/kunstwerke/kunstwerk/berlin)
for Eduardo Chillida's *Berlin* (artwork © Eduardo Chillida / rights holders),
the [Bundesregierung Ehrenhof account](https://www.bundesregierung.de/breg-de/bundesregierung/bundeskanzleramt/bundeskanzleramt-mit-ehrenhof-975026)
(photograph RegierungOnline/Krünkelfeld), and the previously credited Sebastian
Bergmann and Norbert Nagel photographs. The sculpture is an independently
authored simplified recognition model; small dimensions, grass-island shape
and fountain jets are estimates. See docs/park-chancellery-v281.md.

The open Topography of Terror exhibition panels follow the
[institution's Berlin 1933–1945 account](https://www.topographie.de/ausstellungen/berlin-1933-1945).
Inspected gallery references: *Graben_Ausstellung_01* and *Graben_Ausstellung_05*,
© Stefan Müller / Stiftung Topographie des Terrors; *Berlin-33-bis-45_DSC8013*
(2021), © Sebastian Eggler / Stiftung Topographie des Terrors. No historical
texts, photographs or documents are reproduced. Local panel counts, chapter
positions, small fittings and colours remain estimates. See
docs/topography-exhibition-v281.md and the public per-image ledger.

Additional BMF forecourt references from BBR / Museum der 1000 Orte:
[Wolfgang Rüppel's memorial to the uprising of 17 June 1953](https://www.museum-der-1000-orte.de/kunstwerke/kunstwerk/denkmal-zur-erinnerung-an-den-aufstand-des-17-juni-1953),
artwork © Wolfgang Rüppel, photographs BBR / Cordia Schlegelmilch (2015);
and [Detlev-Rohwedder-Haus](https://www.museum-der-1000-orte.de/bauwerke/bauwerk/detlev-rohwedder-haus),
photograph BBR / Cordia Schlegelmilch (2016). The earlier Magnus Manske window
and grille references and all other BMF photograph credits remain in force.
All references above are for identification and visual inspection only: no
reference image files, pixels, photographic textures or copies of historical
image content are distributed with these additions.

Pekinger Platz v281: complete OpenStreetMap park/playground outlines and table
locations (© OpenStreetMap contributors, ODbL 1.0), Geoportal Berlin DOP 2025
spring (dl-de/zero-2-0), Bezirksamt Mitte's local history and Wedding study,
and the 2022 Sprengelkiez residents' field statement inform the bounded details.
Shrub envelopes are orthophoto interpretations; small dimensions, material and
planting density remain estimates. The Deichgraf operator identifies nearby
Nordufer 10 as context only. No reference images are bundled. See
docs/pekinger-platz-v281.md and the public per-source ledger.

Zoo animals and houses v282: retained OpenStreetMap enclosure rings, holes and
entrances (© OpenStreetMap contributors, ODbL 1.0) and complete Geoportal Berlin
LoD2 building sheets (dl-de/zero-2-0) anchor the additions. Zoo Berlin and Tierpark
Berlin operator publications establish species and house identities. SKP Berlin
supports the Penguin World's architectural scale. Haas Architekten, the
Klimaschutzpartner project account and dan pearlman document the Regenwaldhaus
tropical hall and its conversion. Its complete retained OSM roof ring and
bounded official Berlin bDOM/DGM point elevations (dl-de/zero-2-0) support the
upper roof; interpolated surfaces, eave height and frame spacing remain estimates.
The Berlin monument inventory identifies the Hühner-/Taubenhaus rear aviaries;
one complete LoD2 cage is represented with estimated open wire spacing. Indexed
text of Zoo Berlin's 2025 report, page 35, confirms domestic chickens there;
direct PDF retrieval returned 404. The one modeled chicken is not a surveyed
breed assignment or count for that individual compartment.
Animal bodies, counts, poses and routes are illustrative independent models,
not a current census. The Penguin height alignment and small house fittings
remain documented display interpretations. No photographs, illustrated plans,
recordings or photographic textures are redistributed. See
docs/zoo-animals-v282.md and docs/zoo-houses-v282.md.

Steppengarten shelter v283: the retained complete Geoportal Berlin LoD2 roof
plan and original sheets (dl-de/zero-2-0), together with the exact OpenStreetMap
shelter node (© OpenStreetMap contributors, ODbL 1.0), anchor the correction.
[Arbeitskreis Steppengarten's history](https://www.steppengarten.de/home/geschichte)
identifies the limestone shelter and terrace built between January and May 1953.
The captioned [Schutzhütte am Steppengarten photograph](https://www.xn--brger-fr-denkmale-22bg.de/images/IMG_2518.jpg),
credited **Kieback/Holst**, is published by
[Stiftung Denkmalschutz Berlin / Arbeitskreis Steppengarten](https://www.xn--brger-fr-denkmale-22bg.de/arbeitskreis-steppengarten.html).
It informs the low limestone walls, open gable and shallow dark pitched roof.
Heights, masonry thicknesses and small fittings are photographic recognition
estimates, not surveyed dimensions. No free redistribution licence is asserted
for the photograph; no photographs, image pixels or photographic textures are
bundled. See docs/steppengarten-shelter-v283.md and the public per-source ledger.


Potsdamer Platz v284: three photographs supplied by the project owner on
29 October 2026 are visual references only. Their SHA256 identities and the
complete original station LoD2 sheets are retained in
`geo_data/regierungsviertel/potsdamer-photos-v284-evidence.json`. No photographic
pixels, image textures or runtime media requests are bundled. Müller Reimann
Architekten's Leipziger Platz 1–3 project, SCHOLLGLAS's TRION reference and the
Beisheim Center operator's background page support building identity and exterior
rhythm; their credits and reference URLs are recorded in the public
`visual_reference_attribution.json`. Small facade divisions, steel profiles and
material tones are estimates. Exact source footprints and absolute station roof
elevation derive from Geoportal Berlin LoD2, dl-de/zero-2-0. See
`docs/potsdamer-photos-v284.md` for source ownership and remaining limits.

The adjoining station-edge source OSM way 464904393 is retained in full, including
its original building=yes tag and unmeasured display-height fallback. A bounded
Geoportal Berlin DOP 2025 Frühjahr comparison supports an independent open edge
frame rather than the old solid mass. Roof alignment to the measured station
roof is a documented visual/context estimate. No aerial imagery is redistributed.


Reichstag v285: the project owner's west-elevation photograph supplied on
29 October 2026 informs additional window glazing divisions, arch-joint marks
and small dome steel profiles. The image remains a reference only: no pixels,
photographic textures or media requests are included. Its SHA256 and the
estimate/measurement boundary are recorded in
`geo_data/regierungsviertel/reichstag-photo-v285-evidence.json`. The existing
official dome dimensions, source sheets, building envelope and prior details
remain. See `docs/reichstag-photo-v285.md` and the public reference ledger.


Government-quarter street furniture v286: seven photographs supplied by the
project owner on 29 October 2026 guide tilted disc lights along Heinrich-von-
Gagern-Straße and the immediate Paul-Löbe-Allee corner, plus the seven-label
cycleway fingerpost. All images remain references only. Ten exact municipal
lighting records (Geoportal Berlin, dl-de/zero-2-0) are kept in full, including
their 6.8 m display-height fallback; ten further lamp intervals and all small
fittings are unmeasured estimates. OpenStreetMap contributors (ODbL-1.0) supply
the western guidepost node 10298343088. A bounded official DOP 2025 comparison
confirms the road verges without establishing surveyed private pole locations.
See `geo_data/regierungsviertel/government-street-furniture-v286-evidence.json`
and `docs/government-street-furniture-v286.md`. No photo, aerial pixels or
new runtime media download is included.


Chancellery owner photographs v287: nine photographs supplied by the project
owner on 31 October 2026 guide bounded Ehrenhof climbing cover, facade fittings
and additive branch recognition on five retained municipal trees. The owner's
requested green interpretation replaces the photographed autumn-red leaf
colour; it is not a claim of evergreen botany. All nine photo hashes and exact
source identities are retained in
`geo_data/regierungsviertel/chancellery-photo-v287-evidence.json`.
The [Bundestag Paul-Löbe-Haus account](https://www.bundestag.de/besuche/architektur/loebehaus/architektur)
identifies the photographed west entrance; the separate
[Marie-Elisabeth-Lüders-Haus account](https://www.bundestag.de/besuche/architektur/luedershaus/architektur)
places that building across the Spree. The existing
[Bundesregierung architecture account](https://www.bundesregierung.de/breg-de/bundesregierung/bundeskanzleramt/geschichte-bundeskanzleramt-975040)
and Ehrenhof photograph (Bundesregierung/Krünkelfeld) support the retained
composition. Lorenz von Ehren's 2024 Baumjournal, printed pages 36–37, supplies
historical multi-stem planting context; Tobias Chilla's 2004 Cologne geography
publication supplies historical climbing-plant context. Neither establishes a
current botanical survey or measured individual plant dimensions.
The five exact tree catalogue points, heights and circumferences derive from
Geoportal Berlin Baumbestand (dl-de/zero-2-0); complete source records and all
previous crowns/trunks remain. Small facade subdivisions, green patches and
added branches are explicit display estimates. Photographs and institutional
images remain references only: no image pixels, photographic textures or media
downloads are distributed. See `docs/chancellery-photo-v287.md` and the public
per-source visual-reference ledger.


City fidelity v288: retained complete Geoportal Berlin LoD2 sheets
(dl-de/zero-2-0) and OpenStreetMap owners (© OpenStreetMap contributors,
ODbL-1.0) anchor bounded facade and Stadtbahn recognition. Landesdenkmalamt
Berlin and the IRS Erkner collections identify the Wilhelmstraße housing,
Nikolaiviertel and former Schwalbennest; the latter's historical photograph is
credited Bundesarchiv / Peter Heinz Junge (CC BY-SA 3.0 DE), with exterior
references by Chainwit. (CC BY 4.0) and Minderbinder (CC BY-SA 4.0). Ngon Berlin
and Wilde Matilde establish distinct current operator context. China embassy
photography is credited Roy Zuo, 4 June 2026 (CC BY-SA 4.0); DPRK references
Ankermast, 9 April 2024 (CC BY 4.0), and Daniel Michael Perry, 16 April 2019
(CC0-1.0). Embassy and Auswärtiges Amt publications establish site addresses.

Historic-core references include Radisson Hotel Group, DomAquarée / Union
Investment, Priedemann Fassadenberatung / nps tchoban voss, Berlin Dungeon,
Berlin.de, Bezirksamt Mitte / Klosterruine, Patzschke Architekten, B&B HOTELS,
Landesdenkmalamt Berlin (Litten exterior photograph Bittner, 2008) and
Landgericht Berlin. Potsdamer Straße references include POLIS Immobilien AG
and the Bezirksämter Mitte / Tempelhof-Schöneberg 2026 ISEK, with photography
credited forward / Studio AAD. J. MAYER H. und Partner's VOLTAIR project
gallery credits Laurian Ghinițoiu and Stirling Elmendorf; inspected image 3537
also supplies public exterior context beside the viaduct. The S-Bahn Berlin
punkt3 issue of 25 January 2007 supplies historical Stadtbahn context only.
Copyright remains with the respective publishers and credited photographers
unless the explicit licence above applies; unnamed gallery photographers are
not attributed speculatively.

Small facade subdivisions, curved-oriel interpretations, material tones and
native exterior fits are documented display estimates. Existing source datums,
roof hierarchies, courts, routes and earlier details remain; only explicitly
receipted coarse owners may yield to complete guarded replacements. The
interstation rail fit is not a common surveyed rail elevation, and occupied
commercial arches are not invented pedestrian tunnels. Historical photographs
and publications do not establish current tenants or construction. All images
and documents remain reference-only: no photographs, document pages, pixels,
photographic textures or runtime media requests are distributed. See
`docs/city-fidelity-v288.md` and its component notes; the per-source ledger
records precise pages, credits, licences and estimate boundaries.

The v288 Klosterkirche ruin recognition also uses reference-only photographs
from the Landesdenkmalamt Berlin archive (Bittner, 2006/2008) and the LDA
photograph credited to Gunnar Nath. Copyright remains with the named archive
and photographers; no photograph pixels or textures are redistributed.


Hauptbahnhof interior v291: the official Deutsche Bahn station plan, station
shopping directory and S-Bahn Berlin equipment register establish the five
levels, six full-height panoramic lifts, platform topology and current tenant
identities. Photographic recognition references: Deutsche Bahn AG / Max
Lautenschläger (upper hall) and Deutsche Bahn AG / Christian Bedeschinski
(deep platforms). Copyright remains with the named publishers/photographers.
All plans and photographs are reference-only; no pages, image pixels, textures
or runtime media downloads are distributed. Small fittings, shop bays,
connected stair dimensions and mechanical timing are display estimates.
See `docs/hauptbahnhof-evidence-v291.md` and
`geo_data/regierungsviertel/hbf-interior-v291-evidence.json`.

Hauptbahnhof flower-shop follow-up v292 additionally uses the current DB entries
for Blumen Röwer, Bundespolizei and Brezelbäckerei Ditsch, together with the
same official reference-only station plan. Storefront positions and geometric
flower arrangements are display estimates; no source pixels or logos are copied.
See `geo_data/regierungsviertel/hbf-flowers-v292-evidence.json`.


Court/park refinements v293 use the Berlin court administrations,
Landesdenkmalamt Berlin and Bezirksamt Mitte / Ecke Turmstraße 4/2016
(page 3, Rolleracht). The Peuser court photograph is historical context only.
Original official LoD2 sheets and OSM courses remain retained; window, masonry
and small bridge sections are display estimates. See the component evidence
and docs/courts-park-v293.md.

Parliamentary dining v296 uses the Bundestag's Jorge Pardo account and artist
flyer: reference photograph Jens Ziehe / © Jorge Pardo, courtesy
neugerriemschneider. The independent geometric lamp interpretation copies no
source pixels. Marie Bistro identity and its two-level adaptation use the
current operator, Kusus+Kusus Architekten and Das Parlament (September 2025).
Fine furniture, fitting and room dimensions are display estimates. References
remain reference-only, without photographs, plan pages, textures or runtime
media downloads. See docs/parliamentary-dining-v296.md.

Southern named-site refinements v294 additionally use the Stiftung Deutsches
Technikmuseum, Landesdenkmalamt Berlin, BVG, GNEISE, Gewobag, the Möbel Olfe
and Huxleys / Neue Welt operators, Bezirksamt Neukölln, Berlin's market and
park accounts, the Metropol and Spielbank operators, RPBW and Berliner
Philharmoniker. RPBW reference photographs: Enrico Cano; Gianni Berengo Gardin;
RPBW / Vincent Mosch. Huxleys operator photograph: Monique Wüstenhagen.
Existing museum image credits Ériver Hijano and C. Kirchner remain. Historical
architecture images and proposed NKZ rehabilitation renders do not establish
current tenants or completed construction. All images are reference-only;
no pixels, pages or photographic textures ship. See docs/south-fidelity-v294.md.

Parliament interiors v295 additionally use the publicly documented architecture
and visitor information of the Deutscher Bundestag, its Kuppelkucker seating
account, bpb / APuZ and the Berliner Abgeordnetenhaus's official architecture
texts and public book (printed pages 104–105). The chamber layouts and small
interior dimensions remain independent procedural display estimates. All
photographs and document pages remain reference-only. Original source plans,
courtyards and the existing complete Reichstag dome are retained. See
docs/parliament-interiors-v295.md.

Waterfront connections v296 use Max Dudler's Gustav-Heinemann-Brücke account,
Futurium accessibility information, JUCA's forecourt project, and the public
HumboldtHafenEins project accounts of KSP Engel, KVL and Implenia. References
establish architectural and public-route identities; unsurveyed absolute
elevations, widths without mapped measurements and small fittings are labelled
display estimates. No new photo, plan or media pixels are distributed. See
docs/waterfront-v296.md.

The E-Werk/Mauerstraße companion v294 also uses reference-only exterior
photographs credited to Andreas Nenninger (Deutsche Kinemathek) and Andreas
Muhs (Berliner Zentrum Industriekultur). Copyright remains with the named
photographers and publishers; no source pixels or textures are copied.

Step 10 / v297–v299: the Instanz, Stadthaus, Podewil and Alte Münze companion
uses the Landesdenkmalamt Berlin monument records, Zur letzten Instanz and Alte
Münze operator references, Berlin's Molkenmarkt documentation and dhl Architekten.
Reference photographs include Wolfgang Bittner (2006–2013), bsf swissphoto
(2011), LDA archival images and the named operators' photographs. Full image
URLs, individual credits and the distinction between old photographs and
currently published references are in
[the v297 ledger](docs/litten-stadthaus-v297-references.json).

The East Side Gallery drawings independently interpret works by **Dmitry
Vrubel**, **Birgit Kinder**, **Thierry Noir**, **Kani Alavi**, **Günther Schaefer**,
**Gabriel Heimler**, **Thomas Klingenstein** and **Christine Kühn**. Reference
photographs: © Stiftung Berliner Mauer, photographer Günther Schaefer. These
eight flat-colour geometric drawings are not a photographic facsimile or the
complete inventory of the gallery. Stiftung Berliner Mauer, Landesdenkmalamt
Berlin, the Mauerpark operator and the buildings' architects supply the factual
references. The Topography reference photograph by Vedha242424 is CC0. Exact
titles, URLs and credits are in [the v298 ledger](docs/wall-gallery-v298-references.json).
Land Berlin / Geoportal Berlin DGM1 (dl-de/zero-2-0) supplies the retained metric
Mauerpark height samples; interpolation and the bounded edge seam are display fits.

The Stralau/Sisyphos companion retains Land Berlin / Geoportal Berlin LoD2
building sheets and © OpenStreetMap contributors' source geometry (ODbL).
Reference-only photographs include RN/BerlinOnline, Michael Lindner, Udo Meinel,
Holger Talinski and Manfred Freye, alongside the named architects', monument
archive and Citymarina operator materials. Exact uses, URLs and unresolved
photographer credits are in [the v299 ledger](docs/stralau-sisyphos-v299-references.json).
No referenced image pixels, plans, logos or photographic textures are distributed.


## Friedrichshain and Böhmisch-Rixdorf architecture

Land Berlin / Geoportal Berlin LoD2 supplies the retained complete building
parts and roof sheets (dl-de/zero-2-0). © OpenStreetMap contributors supplies
retained building, address, street and public-space context (ODbL-1.0).
Friedrichshain reference-only photographs and project records include Bertsch
Architekten, Kersten Handschke Immobilien, the Friedrichshain-Kreuzberg district
authority/asum, Fuchshuber Planning / **Andreas Schwarz**, Plus Bauplanung /
PlusBK Architektur, Lüttgens, SAMONIG, **Jörg Dietrich / Panoramastreetline**
and Landesdenkmalamt Berlin / **Wolfgang Bittner**.
Individual URLs, dates, creators and inspection records are in the
[v303 reference ledger](geo_data/regierungsviertel/friedrichshain-v303-references.json).
Historical/project photographs are not claimed as current paint surveys.

The Böhmisch-Rixdorf references include Landesdenkmalamt Berlin, Bezirksamt
Neukölln and visitBerlin photographs by **Dagmar Schwelle**. The full source
ledger and distinctions between the village church, smithy and modern meeting
hall are in [the Rixdorf notes](docs/rixdorf-v304.md). Small facade subdivisions,
colour choices and window dimensions remain display estimates.

Neukölln Arcaden and Rathaus Neukölln use the complete retained official
building families, OSM context, Berlin heritage/district records and the
operator/architectural references in [the v305 notes](docs/neukoelln-landmarks-v305.md).
The Rathaus tower supplements a missing official-model element; conflicting
published heights and the estimated interpretation are documented there.
No photographic pixels, logos, private-image files or photo textures are bundled.


## Northern parks, railway sites and hospitals

Land Berlin / Geoportal Berlin supplies complete LoD2 building sheets, bounded
DGM1 terrain and bDOM height observations, and reference-only DOP 2025 imagery
(dl-de/zero-2-0). © OpenStreetMap contributors supply the retained mapped
streets, bridges, railway alignment, addresses and public-space context (ODbL).
The current Lessing school identity follows the Berlin school directory and
Landesdenkmalamt Berlin; the LDA 2004 photograph is an architectural reference.
WBM, Museum Pankow and Berliner Bäder-Betriebe establish the Thälmannpark
identities; Berlin.de/dpa photographs inform the monument interpretation.

The hospital references include the respective operators, architects and
engineers, the retained official models and the LDA's 2026 CBF facade record.
Individual URLs, creators, observation dates and the distinction between
measured geometry and small display estimates are in the
[northern site notes](docs/north-sites-v306.md),
[rail/SSE notes](docs/rail-sse-v307.md) and
[hospital reference ledger](geo_data/regierungsviertel/hospitals-v308-reference-evidence.json).
No photographic pixels, downloaded reference images, plans or textures are
distributed. Earlier source records and original models remain retained.

## Reichstag section and named central/eastern sites (v1.0.198)

The public Reichstag interpretation uses the Deutscher Bundestag's architectural,
visitor and seating documentation. Reference photographs are credited by the
Bundestag to DBT/Erfurt, DBT/Huthmacher, DBT/Simone M. Neumann and DBT/Jörg F.
Müller. Original Geoportal Berlin LoD2 source plans retain all six courtyards;
© OpenStreetMap contributors supplies the exact existing lawn/path context.
No photograph, plan page or image texture is distributed. Level heights, room
subdivisions and small furniture are display estimates. See
[section, materials and lawn](docs/reichstag-section-v318.md).

The separate [Linden/Hackescher/Mohren references](docs/linden-east-context-v315.md),
[Computerspielemuseum, garden and fountain references](docs/karl-marx-places-v316.md)
and [Treptowers/Arena/Badeschiff references](docs/treptow-waterfront-v317.md)
record the individual publishers, architectural identities, retained measured
sources and display estimates. Photographs remain external references, with
copyright held by their credited owners. No image pixels are redistributed.

DDR housing east of the Dom uses the Henselmann-Stiftung architectural account
and nGbK exterior photograph by Thomas Bruns, December2023; see
[complete measured owner and references](docs/dom-east-housing-v318.md).
Treptowers references include Priedemann and IGP. Arena Berlin supplies Arena
Halle and Badeschiff images, including Markus Nass; designers AMP Arquitectos,
Gilbert Wilk and Susanne Lorenz are credited for Badeschiff. All remain external
visual references; no image pixels or unverified current Allianz sign are bundled.


## Furnished Reichstag section and basement (v1.0.199)

The Deutscher Bundestag's public architectural and use accounts establish
room functions and level colours. Its UES description and public architecture
booklets distinguish goods/vehicle tunnels from pedestrian links. Retained
OpenStreetMap route nodes anchor the mapped UES (© OpenStreetMap contributors,
ODbL1.0); Geoportal Berlin LoD2 (dl-de/zero-2-0) retains the complete building
footprint and six courts. Unmapped pedestrian alignments, elevations, room
positions and furnishings are explicitly illustrative estimates.

Christian Boltanski's *Archiv der Deutschen Abgeordneten* (1999) is interpreted
procedurally as serial metal-box stacks, a narrow aisle and lamps. The original
work and credited Bundestag reference photographs retain their rights; no
photographic pixels, plan pages or image textures are distributed. See the
[section implementation](docs/reichstag-section-v319.md),
[furnished-wing references](docs/reichstag-rooms-v319.md) and
[underground references](docs/reichstag-underground-v319.md) for exact sources,
credits and limits.


## Ordinary-building street fronts (v1.0.200)

This finite pass refines 200 measured street fronts in 50 distinct building groups
within existing coverage, both inside and outside the S-Bahn Ring. Land Berlin /
Geoportal Berlin LoD2 (dl-de/zero-2-0) and © OpenStreetMap contributors (ODbL-1.0)
retain the existing building, roof, courtyard, street and entrance evidence.

Public architectural and neighbourhood records from the Landesdenkmalamt Berlin,
Berlin's Senate and district authorities, asum and the credited neighbourhood
management organisations supply local context. The individually credited Commons
street photographs are by Angela M. Arnold (44penguins), Boonekamp, Günter Haase
and Z thomas. The selected files are expressly licensed CC BY-SA 3.0, CC BY-SA 4.0
or CC0 1.0; their exact titles, authors and licence links are recorded individually
in the packaged [visual-reference ledger](src/app/public/dzi/regierungsviertel/visual_reference_attribution.json).
The three regional source profiles also retain the precise reference roles.

These references guide local proportions and restrained material families.
Unsurveyed window subdivisions, small joinery dimensions and unmapped paint
remain explicit display estimates, not a current photographic full-building
survey. Existing individually authored facades and mapped doors remain retained.
No reference photograph, plan page, image pixel or photographic texture is bundled.

## Federal ministries, Berlin Senate and Länder representations (v321)

The completeness review covers all sixteen current federal ministries' Berlin
service seats, Berlin's ten Senate departments and all sixteen Länder
representations. Current official contact directories identify the institutions;
public operator, architect and heritage references guide the finite exterior
refinements. Bonn's primary service seats are distinguished from Berlin offices.
Shared houses are not duplicated. Details and individual reference links are in
[government offices](docs/government-offices-v321.md),
[Berlin Senate](docs/berlin-senate-v321.md) and
[Länder representations](docs/state-representations-v321.md).

Complete source building sheets, roof/court outlines and source metadata derive
from Land Berlin / Geoportal Berlin LoD2, under dl-de/zero-2-0; retained mapped
footprints and source attributes remain © OpenStreetMap contributors (ODbL-1.0).
The finite roof corrections also use Geoportal Berlin's one-metre image-based
surface model and DOP2025 orthophotos (dl-de/zero-2-0). Original measured data
and every unaffected previously authored building remain retained. Interpreted
upper-floor setbacks, small facade dimensions and colour nuances are display
estimates, not an as-built survey or a photographic assessment of every facade.

Public exterior reference images are used for architectural interpretation only.
Photographers and individual operator/architect references are credited in the
linked detail notes. No reference photograph, plan page, photo pixel or new
photographic texture is included in the viewer or download. No private office
layout or security installation is inferred.

## Universities, youth theatres and public memorials (v322)

The university campus review uses current official institution directories,
public university and architect building references, retained OpenStreetMap
records and complete Land Berlin / Geoportal Berlin LoD2 building families
(dl-de/zero-2-0). It preserves existing individually authored HU, FU, TU, music,
medical and theatre architecture. Finite missing or coarse campus families are
refined only at their verified sites; facade subdivisions and unsurveyed details
remain architectural display estimates. Individual source roles and references
are documented in [universities](docs/universities-v322.md).

[Youth theatres and Archenhold Observatory](docs/youth-theatres-v322.md) use
operator, heritage and observatory references alongside the complete measured
building families. The giant refractor, its open protective structure and
small fittings are interpreted geometry, with dimensions and estimates
distinguished in the detail notes. Source roofs, open courts and unaffected
neighboring buildings are retained.

[Public memorials and City West](docs/memorial-accuracy-v322.md) identify the
actual Soviet ensembles, Allied remembrance sites, Maison de France and
Tauentzien sculpture locations from official public records. The intertwined
steel sculpture **Berlin** is by Brigitte and Martin Matschinsky-Denninghoff.
Sculptural forms and reliefs are geometric interpretations of publicly visible
works; the individual artists and reference roles are credited in the linked
notes. No reference photograph, image pixel, plan page or new photographic
texture is included in the viewer or download.


## Berlin public sites, landscape and station access (v326)

[Schools, museums and court buildings](docs/public-institutions-v326.md) use
current public institution directories, Berlin's official school locations,
complete Geoportal Berlin LoD2 building families and retained OpenStreetMap
identities. Geoportal data remain under dl-de/zero-2-0; OpenStreetMap data remain
© OpenStreetMap contributors, ODbL-1.0. Individually unresolved associations are
kept separate from verified buildings.

[Rehberge, Plötzensee and the former Stasi/prison sites](docs/north-east-public-sites-v326.md)
retain complete measured buildings, original mapped landscape courses and
Geoportal Berlin DGM1 relief. [Pfaueninsel, Brücke-Museum and Kunsthaus Dahlem](docs/southwest-sites-v326.md)
use the credited official heritage/operator references and external photographs
listed individually in that ledger. The six moving blue/white peacocks are an
illustrative population; their routes stay within the mapped island.

[U-Bahn station access](docs/ubahn-access-v326.md) combines current official BVG
names with the retained Geofabrik/OpenStreetMap geometry of29September2026.
Mapped step counts and widths remain distinct from documented display estimates.
Existing precise access models and their sources remain retained.

[Public monuments and artworks](docs/public-monuments-v326.md) preserve the
individually authored works, separately account for historic memorials and
public artworks, and add individually mapped brass pavement stones only where
actual ground supports their complete footprint. The Oberschöneweide clinker
memorial uses the district museum and Bildhauerei in Berlin references: text
by Jörg Kuhn; photographs © Susanne Kähler2020 (CC BY4.0) and © OTFW, Berlin2010
(CC BY-SA3.0, selected from the author's multi-license). The named stele's
orientation and interpreted relief remain documented display estimates.

Photographs remain external references. No photograph, source image pixel or
new photographic texture is bundled or rendered. All earlier credits remain.

The finite [mapped transport fittings](docs/network-fidelity-v326.md) and
[U-Bahn ground approaches](docs/ubahn-ground-approaches-v326.md) retain original
OSM source identities (© OpenStreetMap contributors, ODbL 1.0). Approach heights
use the retained Geoportal Berlin DGM1 source and its existing attribution.
No external photographs, fonts or map tiles become runtime pixels.

## Public green spaces, park paths and zebra crossings (v329)

Land Berlin / Geoportal Berlin supplies the dedicated GRIS green spaces and
playgrounds, ALKIS vegetation polygons, Straßenbefahrung road marking areas and
the crossing register under the [Datenlizenz Deutschland Zero 2.0](https://www.govdata.de/dl-de/zero-2-0).
Mapped vegetation, paths, path materials and zebra-crossing tags are ©
[OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL 1.0.
See the [green-space source notes](docs/public-green-v329.md) and
[zebra-crossing source notes](docs/zebra-crossings-v329.md).

## Gärten der Welt and Kienbergpark (v330)

Terrain, park boundaries and measured building surfaces use Berlin DGM1,
GRIS and LoD2 under [Datenlizenz Deutschland Zero 2.0](https://www.govdata.de/dl-de/zero-2-0).
Paths, vegetation positions and other mapped features are ©
[OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL 1.0.
The official park plans, Grün Berlin, KRP Architektur and LEITNER provide
external visual and technical references.
[Marzahn site and source notes](docs/marzahn-gardens-v330.md).

## Named-site fine details (v341)

External primary photographs and architectural accounts inform finite details
at Zoo Berlin, Tierpark, Gärten der Welt, the two named schools, Alexanderplatz,
Karl-Marx-Allee, Neukölln and Europacity. Rights remain with each publisher
and credited photographer; no photograph, crop or texture is distributed.
See [named-site notes](docs/named-places-v341.md),
[Zoo and gardens](docs/zoo-garden-details-v341.md),
[schools and City West](docs/west-schools-v341.md) and
[eastern sites and Europacity](docs/eastern-sites-v341.md) for specific credits
and links, including Klemens Renner, Adrian Schulz, Linus Lintner and Drone Brothers.
Retained metric and planting sources remain Berlin LoD2/DGM1/DOP (dl-de/zero-2-0)
and © OpenStreetMap contributors (ODbL 1.0). Fine fitting dimensions, grass
height and material impressions are estimates, not new survey measurements.

## Britzer Garten, Britz and Neukölln (v342)

Berlin GRIS, DGM1 and complete LoD2 building surfaces are used under
[Datenlizenz Deutschland Zero 2.0](https://www.govdata.de/dl-de/zero-2-0).
Mapped routes, water, plantings and site identities are ©
[OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL 1.0.
Primary operator, heritage and district photographs are external references;
no photograph pixels or textures are redistributed. See the
[site notes](docs/britz-neukoelln-v342.md), linked regional reports and the
viewer’s complete visual-reference credits for individual sources and rights.
Small architectural fittings, colours and plant forms are estimates. Mapped
individual trees are distinguished from illustrative woodland canopy groups.


## Street contours and Philharmonie-West paving (v343)

Selected Chancellery road and pedestrian polygons: Geoportal Berlin,
[Straßenbefahrung 2014](https://gdi.berlin.de/services/wfs/strassenbefahrung),
checked against official [DOP 2025](https://gdi.berlin.de/services/wms/dop_2025_fruehjahr)
and the owner's supplied photographs. Historical removed road geometry is not
represented as present. OpenStreetMap contributor road/path geometry is retained
under ODbL 1.0; municipal geodata under Datenlizenz Deutschland – Zero 2.0.

Philharmonie-West paving format and visual finish: [GODELMANN project reference](https://www.godelmann.de/de/referenzen/kulturforum-am-scharounplatz).
Its continuous pedestrian footprint retains OpenStreetMap relation 9976187,
with the existing mapped islands, paths and object exclusions and Berlin's
retained digital terrain model. The underlying source geometry remains credited
to OpenStreetMap contributors (ODbL 1.0) and Geoportal Berlin (dl-de/zero-2-0).
Completed works and chronology: [Grün Berlin](https://gruen-berlin.de/pressemitteilung/freianlagen-des-kulturforums-eroeffnet).
Photographs are reference-only, with no image pixels or texture files included.
Joint width, laying pattern and small material-colour differences are model
approximations. See [street notes](docs/streets-v343.md) and
[Philharmonie paving evidence](docs/kulturforum-paving-v343.md).


## Historic Mitte exteriors (v344)

The source-bound Auswärtiges Amt/Reichsbank facades use the unchanged Berlin
LoD2 source. Visual references: Derbrauni, *Auswärtiges Amt 01.jpg*, CC BY 4.0;
Andreas Praefcke, *Auswärtiges Amt Neubau Berlin.jpg*, CC BY 3.0; Jörg Zägel,
*Berlin, Mitte, Kurstrasse, Erweiterungsbau der Reichsbank.jpg*, CC BY-SA 3.0;
Doris Antony, *Auswaertiges Amt Spree.jpg*, CC BY-SA 3.0; Bettenburg,
*ZK-SED-Berlin.jpg*, CC BY-SA 2.0 DE; Sansculotte, *Berlin auswaertigesamt kl.jpg*,
CC BY-SA 2.5. [Image links, licence links and observations](docs/foreign-office-v344.md).

PETRI uses the retained OpenStreetMap footprint (ODbL), official Berlin project
documentation, BIM's 2025 opening notice and exterior reference photographs
by Christof Hannemann (Landesdenkmalamt Berlin handover) and Florian Nagler
Architekten. [Sources and limitations](docs/petri-exterior-v344.md).
These photographs are reference-only. No imagery, textures or architectural
plan reproductions are included. Unmeasured facade details and PETRI's roughly
24 m height remain stated model approximations.

Gendarmenmarkt second-row elevations: Landesdenkmalamt Berlin architectural
records and photographic references (1999/2001; Mendelssohn Bank: LDA/Bittner,
2013), GrothGruppe with Pysall/Stahrenberg+Partner (Hausvogteiplatz 2), and Robert
Bosch Stiftung (Französische Straße 32). The dated photographs inform permanent
facade features; their pixels are not reproduced. Full property/source mapping
and actual retained host evidence: [Gendarmenmarkt v344](docs/gendarmen-second-row-v344.md).

Schlossplatz and Breite Straße: official Berlin LoD2, ESMT campus documentation,
Berlin Senate's 2021/2024 Breite Straße competition photographs of the existing
buildings, and the Schinkelplatz project reference. No proposed development is
presented as completed. [Sources, host mapping and limitations](docs/schlossplatz-context-v344.md).

Bauakademie remnant recognition uses the Bundesstiftung Bauakademie site/history
photographs (Anke Illing), Errichtungsstiftung photographs (Horst Draheim and
Renate Schoele), and the Bundesstiftung's 2024 Eiche opening photograph. The
current Musterecke and Roter Saal are distinguished from future reconstruction.
Photographs remain external references, not redistributed textures.
[Sources and exact preserved owners](docs/bauakademie-exterior-v344.md).


## Station quarters, named venues, airports and paths (v345)

Actual source forms and storeys: © OpenStreetMap contributors (ODbL 1.0) and
Geoportal Berlin LoD2/DGM1 (dl-de/zero-2-0). Existing source and photo credits
remain in force. New visual references are external only: Tegel, Landesdenkmalamt
Berlin / Anne Herdin; Tempelhof Projekt GmbH; Neukölln Arcaden, TGA-Effizienz;
Hermannplatz, GALERIA; original Estrel Hotel, imago images / Schöning via
Deutschlandfunk Kultur. No reference image pixels are bundled or rendered.
Facade member dimensions and colours remain display estimates. Full extent,
individual links, missing source coverage and numerical terrain assumptions:
[city detail v345](docs/city-detail-v345.md), [station/western fronts](docs/wedding-ring-west-v345.md),
[Neukölln facades](docs/neukoelln-facade-v345.md), [airports and field](docs/airports-field-v345.md),
[Tiergarten paths](docs/tiergarten-paths-v345.md).


Estrel Tower exterior: © Nils Könning / Barkow Leibinger, 4 August 2026,
[architect's project](https://barkowleibinger.com/en/architecture/estrel-tower).
Actual current tower/podium footprints and tagged heights: OpenStreetMap
building:part ways 1017413850, 1017413851, 1535787743, 1535834587, 1535834588,
1390408048, 1535834586 and 1390408051
(ODbL 1.0). SO36 entrance reference: visitBerlin / Prokura Nepp,
[venue page](https://www.visitberlin.de/de/so36). Both are external geometric
references only; no image pixels are included. See the v345 city detail notes.


## V346: Kladow, airfields, islands and ordinary street fronts

Berlin Geoportal LoD2 (dl-de/zero-2-0) provides the complete Kladow/Gatow,
Schwanenwerder, Hellweg and Humboldthain building sheets. The official principal
road network, `strnetz:uebergeordnetes_strnetz`, uses dl-de-zero-2.0. Current mapped
footprints, storeys, airfield surfaces and street lines are OpenStreetMap
contributors / Geofabrik, ODbL-1.0, extract through 13 November 2026.
See the versioned sources and hashes in `geo_data/regierungsviertel/*v346*`.
Huxleys and Pfaueninsel exterior photographs/operator plans are external
geometric references only; no photo pixels, posters or third-party logo artwork
are distributed. Details, source links and estimate boundaries are documented in
[street fronts](docs/main-road-fronts-v346.md), [Huxleys](docs/huxleys-entrance-v346.md)
and [islands](docs/islands-v346.md).

## V347: Clayallee, Dahlem, campuses, cemeteries and regional transport

Mapped building identities, paths, graves, aircraft and aviation fittings are
© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright),
[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The retained Berlin
extract is dated 13 November 2026; the bounded A10 and BER API records were
checked on 15 November 2026. Geoportal Berlin supplies LoD2 building surfaces,
DGM1 terrain, the state boundary and heritage-garden polygons under
[Datenlizenz Deutschland – Zero 2.0](https://www.govdata.de/dl-de/zero-2-0).
Versioned source archives and evidence retain the individual identities and
hashes. Earlier source credits continue to apply.

### Clayallee, AlliiertenMuseum and Domäne Dahlem

Clayallee building form: [Berlin LoD2 tile 382/5812](https://gdi.berlin.de/data/a_lod2/atom/LoD2_382_5812.zip).
Architectural and external photographic references: [Landesdenkmalamt Berlin](https://www.berlin.de/landesdenkmalamt/denkmale/highlight-denkmale-der-alliierten/usa/steglitz-zehlendorf/hauptquartier-general-lucius-d-clay-647598.php),
[heritage record 09075385](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09075385),
[Bollinger + Fehlig Architekten, Fünf Morgen](https://www.bollinger-fehlig.de/projekte/5-morgen/)
and their [project sheet](https://www.bollinger-fehlig.de/wp-content/uploads/2021/01/210104_5MMI_BFA_PB_EN.pdf).
Site identities: [EducationUSA / US Mission Berlin](https://educationusa.state.gov/node/646)
and [EDEKA Clayallee](https://www.edeka.de/maerkte/801006/).

Hastings TG 503: [AlliiertenMuseum collection](https://www.alliiertenmuseum.de/sammlung/)
and [aircraft visitor reference](https://www.alliiertenmuseum.de/veranstaltung/flugzeug/),
with dimensions from [Paradata](https://paradata.org.uk/content/4663321).
The museum's exterior photograph is reference-only. Aircraft held elsewhere
in the collection are not asserted to be exhibited on this site.

Domäne Dahlem: operator [2025 site plan](https://www.domaene-dahlem.de/wp-content/uploads/2025/06/Lageplan-Domaene-Dahlem.pdf),
[agricultural account](https://www.domaene-dahlem.de/landgut/landwirtschaft/)
and [Bienenburg account](https://www.domaene-dahlem.de/wildbienen-auf-der-domaene-dahlem/).
Field-row phase, the small honey-bee-hive arrangement, material colours and
unsurveyed facade/aircraft dimensions are declared display estimates. The
distinct mapped wild-bee insect hotel is not treated as the apiary.
[Source mapping and limitations](docs/clay-dahlem-v347.md).

### University exteriors

The retained campus LoD2/OSM sources remain unchanged. External references:
[BHT Haus Grashof](https://www.bht-berlin.de/121/page/1),
[HU Physics Lise-Meitner-Haus](https://www.physik.hu-berlin.de/de/institut/ueber/lise-meitner-haus/das-institutsgebaeude),
photographs by Birgit Gilsenbach;
[HWR campus gallery](https://www.hwr-berlin.de/studium/studieren-an-der-hwr-berlin/ins-studium-starten),
photographs by Oana Popa-Costea; and the
[FU Henry-Ford-Bau architectural account](https://www.fu-berlin.de/presse/publikationen/tsp/archiv/2007/ts_20070416/ts_20070416_11.html),
whose photo credit names Reinhard Görner / Florian Bolk / Bernd Wannenmacher.
TU retains its earlier reference by
[Gunnar Klack, June 2017](https://commons.wikimedia.org/wiki/File:Technische-Universitaet-Hauptgebaeude-Berlin-Charlottenburg-06-2017.jpg),
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
Fine fittings are estimated on actual source walls; the low official HU
Physics height is not presented as corrected by this pass.
[Campus evidence and preservation](docs/university-refinement-v347.md).

### Cemetery routes, named graves and Frohnau

Cemetery boundaries and paths retain their OpenStreetMap identities. Mapped
worship points are not treated as photographic building surveys or evidence of
an unspecified denomination. [Inventory and route evidence](docs/sacred-places-v347.md).

Fontane grave reference: [visitBerlin / Nele Niederstadt](https://www.visitberlin.de/de/event/dauerausstellung-am-theodor-fontane-grab),
two contemporary black steles and their perimeter. Hoffmann grave reference:
[Harvey Kneeslapper, 5 May 2023](https://commons.wikimedia.org/wiki/File:Grab_E._T._A._Hoffmann.jpg),
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
These photographs guide bounded geometric interpretations. Dimensions,
orientation, plants and simplified ornament are estimates; no photograph,
inscription image or copied lettering is distributed.
[Named-grave evidence](docs/named-graves-v347.md).

Buddhist House grounds: Geoportal Berlin
[heritage garden 09046233](https://gdi.berlin.de/services/wfs/denkmale),
[LoD2 tile 385/5833](https://gdi.berlin.de/data/a_lod2/atom/LoD2_385_5833.zip)
and [DGM1 tile 384/5832](https://gdi.berlin.de/data/dgm1/atom/DGM1_384_5832.zip).
Architectural and stair references: [Bezirksamt Reinickendorf](https://www.berlin.de/ba-reinickendorf/ueber-den-bezirk/tourismus/artikel.82764.php)
and the [Buddhist House operator gallery](https://das-buddhistische-haus.de/de/gallery/4-das-buddhistische-haus).
The individual tread/riser layout is an interpretation between mapped
endpoints; terrain uses the documented sampling of the official height data.
[Bounded Frohnau sources and scope](docs/buddhist-frohnau-v347.md).

### A10 and BER

A10 topology: [OpenStreetMap route relation 21105](https://www.openstreetmap.org/relation/21105)
and bounded official API way/node records. The
[federal A10/A24 completion report](https://dserver.bundestag.de/btd/20/087/2008720.pdf)
provides construction-status context. The model retains cartographic source
courses; it does not derive surveyed bridge heights from map layers.

BER site status: [Flughafen Berlin Brandenburg GmbH](https://corporate.berlin-airport.de/de/unternehmen-presse/ber/flughafenanlagen.html)
and its [June 2025 factsheet](https://corporate.berlin-airport.de/content/dam/corporate/de/unternehmen-presse/ber/flughafenanlagen-ber.pdf).
The [FAA lighting reference](https://www.faa.gov/Air_traffic/publications/atpubs/aim_html/chap2_section_1.html)
informs a generic colour convention where mapped light records omit colour;
explicit mapped colours take precedence. Fixture dimensions and untagged colours
are display estimates, not a manufacturer's specification or an operational
aviation indication. Stand, gate and holding-position points are archived without
invented sign or marking extents. [Transport source notes](docs/regional-transport-v347.md).

All new institutional photographs and plans are external visual references.
Rights remain with their publishers and credited authors; no free image-reuse
licence is implied where none is stated. No source imagery or photographic
texture is included in these additions.

## Primary schools, childcare and pharmacies (V350)

Geoportal Berlin school main sites (2026/27), publicly funded childcare sites
(31 December 2025), and pharmacy location points use **Datenlizenz Deutschland –
Zero – Version 2.0**. The supplementary November 2025 Kita spreadsheet is
attributed to **Senatsverwaltung für Bildung, Jugend und Familie**, under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), from the
[official education data page](https://www.berlin.de/sen/bildung/service/daten/).
Records are normalized and reconciled; older spreadsheet-only entries retain
their unverified current status. Public funding does not imply public ownership.

Current pharmacy identities are checked against the
[Apothekerkammer Berlin finder](https://www.akberlin.de/patientinnen/apothekenfinder)
in November 2026. Public location facts are retained; no website images, logo
artwork or contact directories are reproduced. Individually reviewed address
differences retain their source evidence. OpenStreetMap geometry and paths use
ODbL 1.0, © OpenStreetMap contributors, snapshot 13 November 2026.

Facility points do not establish building footprints, entrances or photographic
facade details. Small wall-mounted category/nameplates are model orientation
aids; their dimensions and lettering are display estimates. Existing measured
buildings and streets remain intact. The inventory retains unresolved building
associations and distinguishes coverage from a complete photographic rebuild.
See [education sources](docs/education-v350.md),
[pharmacy sources](docs/pharmacies-v350.md) and
[facility matching](docs/civic-facilities-v350.md).


## Berlin filling stations and McDonald's branches (V351)

Mapped sites, building/canopy outlines and recorded operating-status tags derive
from OpenStreetMap, © OpenStreetMap contributors, **ODbL 1.0**, snapshot
13 November 2026. Existing Geoportal Berlin building geometry and the finite
ATKIS DGM1 terrain samples use **Datenlizenz Deutschland – Zero – Version 2.0**.
Original DGM tile URLs, archive hashes and retained source-cell coordinates
accompany the derived heights. The flat forecourt/base height is an approximation.

The [official McDonald's finder](https://www.mcdonalds.com/de/de-de/restaurant-suche.html)
and the public operator directories listed in the
[fuel operator audit](docs/fuel-v351-operator-evidence.md) establish location facts.
Directory listing is distinguished from mapped-active status and from an
independently observed operating business. Identity matches do not move geometry
or override conflicting brand evidence. Contacts and personal franchise data
are excluded. Operator photographs serve as external visual references only;
no photograph, website artwork, font file or downloaded logo texture is bundled.
Procedural sign geometry identifies the represented businesses; trademarks
remain with their respective owners and imply no affiliation.

Unmapped canopy clearances, support/dispenser arrangements, sign dimensions,
restaurant heights and small facade/glazing details are display estimates.
Current fuel prices, unverified entrances and invented interior branches are
not represented. [Fuel coverage](docs/fuel-v351.md) and
[restaurant coverage](docs/mcdonalds-v351.md) retain every unresolved association
and separate the complete matched inventory from the smaller set of visible
geometry changes.


## Nikolaikirche, Nikolaikirchplatz and Wappenbrunnen (V353)

The Nikolaikirche and neighbouring facades use Berlin LoD2 and mapped source
identities together with exterior references from Landesdenkmalamt Berlin,
RAO's 2016–2021 tower-restoration documentation (rectified survey images credited
to Trigonart), Stiftung Stadtmuseum Berlin and the Senate's July 2021 ISEK.
The local quarter association's berlin-nikolaiviertel.com photographs document
the Bürgerhäuser am Nikolaikirchplatz (IMG_8611, IMG_8612, IMG_8613, IMG_4201)
and Zum Nußbaum (IMG_5941, IMG_5945). The Stadtmuseum's Ephraim-Palais exterior
photograph DSC186350_1920px (© Stadtmuseum Berlin | Foto: Alexander Rentsch)
supports its four-storey rounded corner. Association photographs: Nikolaiviertel
e.V.; website VICAMEDIA UG, no separately identified photographer.
Wappenbrunnen reference: Jörg Kuhn, “Wappenbrunnen”,
https://bildhauerei-in-berlin.de/bildwerk/wappenbrunnen-7845/, accessed 2026-11-15.
Photograph: Detlev J. Pietzsch, 2009, CC BY 4.0; sculpture Gerhard Thieme,
ironwork Hans-Joachim Kunsch. Photographs and protected plans remain external
evidence, with no image pixels, inscriptions or textures redistributed.
Photograph-derived fitting dimensions and ornamental interpretations are
explicit display approximations. Complete per-reference credits are retained
in the packaged visual-reference manifest and viewer source panel.


### Berliner Bahnbrücken

DB InfraGO AG / Deutsche Bahn AG, Infrastrukturdaten, Mai 2026. Die Streckenachsen der Eisenbahnbrücken wurden auf das Berliner Landesgebiet zugeschnitten und in lokale Modellkoordinaten umgerechnet. [Datensatz](https://data.gov.de/suche/daten/infrastrukturdaten-der-db-infrago) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

Gleise und Bauwerksumrisse © OpenStreetMap-Mitwirkende, extrahiert und den Tragwerken räumlich zugeordnet. Grundrisse von Pfeilern und Widerlagern nach Geoportal Berlin, ALKIS. GeoBasis-DE/LGB, bildbasiertes digitales Oberflächenmodell und digitales Geländemodell im Meterraster, als Höhenprofile ausgewertet. [OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright) · [WCS bDOM](https://isk.geobasis-bb.de/ows/bdom_wcs) · [WCS DGM](https://isk.geobasis-bb.de/ows/dgm_wcs) · [Datenlizenz Deutschland – Namensnennung 2.0](https://www.govdata.de/dl-de/by-2-0) · [Bauwerks- und Bildnachweise](docs/stahlbahnbruecken-v369.md)

### Ufer von Spree, Kanälen, Panke und Tegeler See

Für die Lage und das Material der Ufer wurden das Berliner Liegenschaftskataster, Aufnahmen der Berliner Senatsverwaltung, Bestandsunterlagen des Bezirksamts Mitte und die bestehenden Uferlinien des Modells verwendet. Die Auswahl von Bade- und Röhrichtflächen am Tegeler See beruht auf © OpenStreetMap-Mitwirkende, ODbL 1.0. Fridolin freudenfetts Fotografie der Greenwichpromenade diente als Anschauung. Die Materialien sind im Viewer erzeugt. [Zuordnung der Unterlagen und Fotografien](docs/berliner-ufer-v370.md) · [OpenStreetMap](https://www.openstreetmap.org/copyright)

## Invalidenpark, Invalidenstraße and Hannoversche Straße

The street and garden ground in the drawn viewer uses Geoportal Berlin, Straßenbefahrung Berlin, ALKIS Berlin, Grünanlagenbestand Berlin, Digitale farbige Orthophotos 2025 (Frühjahrsbefliegung) and TrueDOP 2026. The local mesh is derived from the survey and comparison of the orthophotos. Grünanlagenbestand feature 00008100:0014bd37 supplies the garden boundary. The existing OpenStreetMap pool and wall retain their original mapped footprints. Atelier Girot’s project portfolio supplies the design reference for the transition from granite to lawn. [Berlin open data licence](https://www.govdata.de/dl-de/zero-2-0) · [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) · [Project portfolio](https://www.girot.ch/wp-content/uploads/2013/04/Invaliden-Park-portfolioE.pdf) · [Extent and inputs](docs/invalidenpark-wege-v371.md)

## Fußgängerflächen und Straßenränder außerhalb von Mitte

Die Weg- und Platzumrisse dieser Korrektur verwenden Daten © OpenStreetMap-Mitwirkende, ODbL 1.0. Die erfassten Gehweg-, Fahrbahn- und Grünflächen sowie die Baumscheiben stammen vom Geoportal Berlin, Straßenbefahrung Berlin 2014/15, Datenlizenz Deutschland – Zero – Version 2.0. Die Ausschnitte werden mit den bestehenden Bauwerks- und Verkehrsflächen in lokalen Modellkoordinaten verschnitten. [OpenStreetMap](https://www.openstreetmap.org/copyright) · [Geoportal Berlin](https://gdi.berlin.de/services/wfs/strassenbefahrung?SERVICE=WFS&REQUEST=GetCapabilities) · [DL-DE Zero 2.0](https://www.govdata.de/dl-de/zero-2-0) · [Umfang und Quellen](docs/wege-ausserhalb-mitte-v373.md)

## Brandenburger Tor und Pariser Platz (v1.0.254)

Die Platzflächen, Bordsteine und Gebäudekörper verwenden die Berliner Straßenbefahrung und die amtlichen 3D-Gebäudemodelle. Die True-Orthofotos des Geoportals Berlin dienen dem visuellen Vergleich der Platz- und Dachformen. Die Verweise auf Architekten und Baudenkmal dokumentieren die Ausgestaltung. [Geoportal Berlin, Straßenbefahrung](https://gdi.berlin.de/services/wfs/strassenbefahrung?SERVICE=WFS&REQUEST=GetCapabilities) · [Geoportal Berlin, TrueDOP 2026](https://gdi.berlin.de/services/wms/truedop_2026?SERVICE=WMS&REQUEST=GetCapabilities) · [Datenlizenz Deutschland – Zero – Version 2.0](https://www.govdata.de/dl-de/zero-2-0) · [Quellen und geänderte Ansichten](docs/brandenburger-tor-und-pariser-platz-v374.md)

## Simsonweg, Parkwege und Baumbestand in Mitte (v1.0.255)

Die Wegeflächen beruhen auf Daten des Geoportals Berlin aus ALKIS und der Straßenbefahrung sowie auf Daten © OpenStreetMap-Mitwirkende, ODbL 1.0. Für die belegten Steinflächen am Denkmal wurden die True-Orthofotos 2024 und 2026 des Geoportals Berlin ausgewertet. Die Standorte und Maße der amtlich erfassten Bäume stammen aus den Berliner Anlagenbaum- und Straßenbaumkatastern. Für die amtlichen Daten gilt die Datenlizenz Deutschland – Zero – Version 2.0. [Geoportal Berlin](https://gdi.berlin.de/) · [Datenlizenz](https://www.govdata.de/dl-de/zero-2-0) · [OpenStreetMap](https://www.openstreetmap.org/copyright) · [Gebiet und Quellen](docs/mitte-simsonweg-und-baeume-v375.md)

## Gehwegkanten, Fahrbahnränder und Stadtbäume (v1.0.256)

Die Umrisse und Belagsarten der Gehwege, Fahrbahnen, Grünflächen und Baumscheiben stammen aus der Berliner Straßenbefahrung 2014/15. Die Berliner Anlagen- und Straßenbaumkataster liefern die Standorte der untersuchten Bäume und die Maße der Rosskastanien am Robert-Koch-Platz. Die Auswahl der Straßenabschnitte verwendet das Wegenetz von OpenStreetMap. [Straßenbefahrung Berlin](https://gdi.berlin.de/services/wfs/strassenbefahrung?SERVICE=WFS&REQUEST=GetCapabilities) · [Baumkataster Berlin](https://gdi.berlin.de/services/wfs/baumbestand?SERVICE=WFS&REQUEST=GetCapabilities) · [Datenlizenz Deutschland – Zero – Version 2.0](https://www.govdata.de/dl-de/zero-2-0) · [OpenStreetMap-Mitwirkende, ODbL](https://www.openstreetmap.org/copyright)


## City West, beide Tiergärten und Berliner Straßenfronten

Gebäudeumrisse aus dem Berliner 3D-Stadtmodell und Kartendaten © OpenStreetMap-Mitwirkende. Kartenauszug über Geofabrik, Berliner Fassadenaufnahmen aus dem texturierten Berliner 3D-Stadtmodell im 3DCityDB-Archiv. Die Fassadenpakete enthalten ausgerichtete Geometrie und Farbstichproben. Historische Aufnahmen und die heutige Fassung eines Hauses können voneinander abweichen. [LoD2 Berlin](https://fbinter.stadt-berlin.de/fb_daten/beschreibung/lod2.html) · [Texturiertes Berliner Stadtmodell](https://www.3dcitydb.net/3dcitydb/fileadmin/mydata/Berlin_Demo/Berlin_Buildings_rgbTexture_ScaleFactor_0.3/Berlin_Buildings_rgbTexture_collada_MasterJSON.json) · [Geofabrik Berlin](https://download.geofabrik.de/europe/germany/berlin.html) · [OpenStreetMap und ODbL](https://www.openstreetmap.org/copyright)

Für Tor, Brücke, Zoos und Vegetation wurden Berliner Geobasisdaten, Straßenbefahrung, Orthofotos, Baumkataster und Höhenmodelle von GeoBasis-DE/LGB sowie die verlinkten Angaben der jeweiligen Einrichtungen ausgewertet. [Standortbezogene Quellen und Nachweise](docs/berlin-zoos-city-west-und-ladezeit-v379.md)

## Wasserturm, Rykestraße und Kollwitzplatz

Für Grundrisse, Wege, Bäume, Gelände und Außenwände wurden Berliner Geobasisdaten, das öffentliche Baumkataster, die Straßenbefahrung, das texturierte Berliner Stadtmodell und Kartendaten © OpenStreetMap-Mitwirkende ausgewertet. Die individuellen Quellen und Aufnahmejahre sind bei jedem Modell angegeben. [Quellenübersicht für den Kollwitzkiez](docs/kollwitzkiez-v381.md) · [OpenStreetMap und ODbL](https://www.openstreetmap.org/copyright)

Für die Sitzfigur von Gustav Seitz wurden Aufnahmen von Susanne Kähler (2013, CC BY 4.0) und P. H. Feist (1987, HU Berlin, IKB, Sammlung Feist, CC BY-SA 4.0) ausgewertet. Die Abbildungen der Synagoge von Mazbln (2007, CC BY-SA 3.0) dokumentieren die restaurierten Staffelgiebel und Rosetten. [Denkmal, Bearbeitung und Bildlizenzen](docs/kollwitzplatz-v381.md) · [Synagoge, Außenaufnahmen und Bildlizenzen](docs/rykestrasse-synagoge-v381.md)

## Plätze und Straßen in Mitte, Kreuzberg und Schöneberg (v1.0.263)

Für die gezeichnete und die blockbasierte Darstellung wurden Daten des Geoportals Berlin verwendet, darunter Straßenbefahrung, Baumkataster, amtliche Höhenmessungen und das texturierte 3D-Stadtmodell. Ergänzende Umrisse stammen von © OpenStreetMap-Mitwirkenden, ODbL 1.0. Die genauen Datensätze, Ortsbezüge sowie Bild- und Architekturquellen sind bei den jeweiligen Modellen angegeben. [Straßenflächen](docs/mitte-strassen-v383.md) · [Gendarmenmarkt](docs/gendarmenquartier-v383.md) · [Unter den Linden](docs/unter-den-linden-v383.md) · [Humboldt Forum und Hausvogteiplatz](docs/schloss-und-hausvogteiplatz-v383.md) · [Wittenbergplatz und Tauentzienstraße](docs/wittenbergplatz-und-tauentzien-v383.md) · [Hallesches Tor und Mehringplatz](docs/arbeitsministerium-und-mehringplatz-v383.md) · [Nollendorfplatz und Winterfeldtplatz](docs/schoeneberger-plaetze-v383.md)

## Viktoria auf der Siegessäule

VollwertBIT, Polibil, Muck, Gerd Eichmann und Gary Todd dokumentieren Haltung, Feldzeichen, Flügel und Gewandsaum aus mehreren Blickwinkeln. Die Einzelangaben stehen im [Fotografienachweis](docs/goldelse-skulpturansichten.md) und im [mitgelieferten Wikimedia-Verzeichnis](src/app/public/dzi/regierungsviertel/wikimedia_attribution.json).
