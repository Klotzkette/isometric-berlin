# Marzahn, Hellersdorf and central Berlin

## Sources and extent

The additional apartment blocks use [Berlin’s official LoD2 building model](https://gdi.berlin.de/data/a_lod2/atom/). Roof colour classes for the centre come from the [Berlin spring 2025 orthophotos](https://gdi.berlin.de/services/wms/dop_2025_fruehjahr?service=WMS&request=GetCapabilities). Both Geoportal Berlin sources use [Data Licence Germany – Zero 2.0](https://www.govdata.de/dl-de/zero-2-0). The project retains the existing city packets and OpenStreetMap labels and navigation.

The projection is ETRS89 / UTM 33N (EPSG 25833). Scene coordinates are X = easting − 389500 and Z = 5820000 − northing. The additions retain existing units and height conventions.

## Housing estates up to the Berlin boundary near Hönow

1. The source selection uses the district identifier 11000010 and functions 31001_1010, 31001_1110 and 31001_1120 in Berlin CityGML. At least one building part has roof type 1000. The tallest measured part reaches at least 14 m and the combined footprint covers at least 88 m². This selection approximates the larger residential blocks. It cannot establish the exact form of construction or building series.
2. The search covers Berlin source tiles 400 through 408 and 5819 through 5826, excluding the southeastern corner where X > 12800 and Z > 0. Existing building identifiers, overlap with retained city polygons and the earlier town hall scope take precedence. Buildings in Brandenburg are outside this model.
3. The selection contains **1,643 unique buildings** between 14.08 and 65.07 m high. Of these, 269 reach at least 28 m. The model preserves interior rings and disconnected footprint components. The highest measured part supplies the common envelope height. There are 1,664 drawn volumes and 1,686 separately derived Minecraft volumes from a 2 m cell grid. Narrow aprons of approximately four metres around the blocks provide local support. They carry no claims about surveyed property boundaries, paths or planting.
4. The drawn interpretation uses a nominal 2.8 m storey and 3.15 m bay. Panel joints, reveals, loggias, railings and refurbishment colours are estimates. One indexed draw per active tile covers the exterior, roof and local apron. Pixel coverage controls aliasing at distance. The 70 tile descriptors load the active geometry family on demand.
5. The older Marzahner Promenade and Helene-Weigel-Platz clusters keep their existing geometry. The additional profiles cover 685 drawn and 474 native wall segments. Each requires a matching pair of original wall triangles. The screen omits short edges, walls close to existing panes and exterior approach strips intersecting another building.

## Gendarmenmarkt, Hausvogteiplatz and Rotes Rathaus

Both WMS JPEG requests use layer `dop_2025`, EPSG 25833 and 2048 × 2048 output pixels. The colour classification uses at least 24 roof interior samples. The sampling mask excludes boundary pixels and courtyard holes. Median channel values give six coarse hue and brightness classes. Actual wall colours cannot be established from this evidence. Companion plaster tones, plinths, string courses and window reflections are illustrative.

The eligible footprint matches cover 268 official building identifiers in drawn mode and 266 in native mode. Both families include 34 near Rotes Rathaus. The remaining sites lie between Gendarmenmarkt and Hausvogteiplatz and in their immediate surroundings. Small parts, uncertain assignments and individually authored fronts may be excluded. The renderer verifies each selection against the packet’s original positions, colours and indices before applying it. Original geometry and navigation remain unchanged. The new courses follow the existing drawn 3.25 m aperture rhythm.

| Orthophoto extent in metres | SHA-256 |
| --- | --- |
| 390500,5818800,391600,5819900 | `d21c11187dd1aa61b2cd8d0a70e68285781548cbf5efc31faf3ccc820d3da76a` |
| 391500,5819400,392500,5820400 | `635351b6b19cfb6ccb38ec6a017c4e28bc1df9137735039940755924504a6393` |

## Verification

Run `bun test tests/berlin-facades-v405.test.ts` in `src/app`. The tests cover exact building identity across modes, spatial extents, bindings to older walls, cancellation before publication and unchanged central Berlin positions. Inspect the new housing near Hönow at X = 16980 and Z = −1999.

### Source archives for the additional housing

| Geoportal Berlin LoD2 file | SHA-256 |
| --- | --- |
| `LoD2_400_5820.zip` | `3cb637e7675c63eec9106aa307c5e08f148ee1b5ffa9eb745913177dd83ad8b7` |
| `LoD2_400_5821.zip` | `4f69dcba5c8bbc394ab41323213848a9c0cf0bb606709c94529cb9232e937015` |
| `LoD2_401_5819.zip` | `ef6131c0303c4c13bc032b0a7b5986de2b733f2f32338b5f8aff9d65e06cee95` |
| `LoD2_401_5820.zip` | `d01d50d747fe6929c582f68fd68c805fe56c96eceeee8166318f296818b5e690` |
| `LoD2_401_5821.zip` | `bb6972695a3fe067461dd038aca1b21f7e438b3c5c28d6a9544dec03701f45b2` |
| `LoD2_401_5822.zip` | `80689d114d20e60710f84b4dc1dcce9cb47751520c3ab9e2525589cc5fa08165` |
| `LoD2_401_5823.zip` | `518b82b1b3d12c19ab1c1a237fac332436c2c0d9c082a95403d662e20925cb0f` |
| `LoD2_401_5825.zip` | `43fb38106d5a79c19d89b141ae2a363ec53a0f95e136c9f6cf5dbd49dcb3f5d7` |
| `LoD2_402_5820.zip` | `18c508feea07e174fcdedb7445c871e1a7fa0c130b68c99a3ba1ea2c551a6b03` |
| `LoD2_402_5821.zip` | `4bee74ecb7214cb343778703e239e1193f2cee8c376c97571d118601ac659d27` |
| `LoD2_402_5822.zip` | `7a0ea589f7ea39309b4fb9166e42a8b434d3dd13e822480477503aae48e0c76b` |
| `LoD2_402_5823.zip` | `b331289c9cb31ca505f005a56e3743e3405a5f0e2ba21b369952386789e3f579` |
| `LoD2_402_5824.zip` | `db0872999652a2c1435dd6e8da1e4ff6d051b627b9df7ac41832292abb5ab80c` |
| `LoD2_402_5825.zip` | `35052472f4cffc66f5daeb3b350920db4ec3e13d01dc90d65626d7d9725221cf` |
| `LoD2_403_5819.zip` | `847d7d47ce24687d58a9f17d27410a1faf4772b24aa06dcb7124aafffcb48f63` |
| `LoD2_403_5820.zip` | `4e14769e80b41438c9285ed75507ade290696fe3b0638cd8b6d733eab06c2353` |
| `LoD2_403_5821.zip` | `d0f3cac66e59526ba249ba9a0fe4c0b11c8ab3788f3deb42e91bf901eee2cbb1` |
| `LoD2_403_5822.zip` | `91e4f217d80d2870a9f9020f9355a18445ddce7ac08b8bc0e905a670a5b17096` |
| `LoD2_403_5823.zip` | `c9bb1f9d38664fc14567146467468281cbf6794f327e17eacc9eb183da4a9031` |
| `LoD2_403_5824.zip` | `1cd5f9bfaf96a7810189739d6b501c3afae29f6da09f762ba3335244a1043c48` |
| `LoD2_403_5825.zip` | `c58dad8aee2971c2da43b9178b4920069b88c2affb900849ee5dd1d967287816` |
| `LoD2_404_5819.zip` | `502c74d4e0ef552fa856d787d25e1012ed1e797cf186f57dcddd9186180bf19e` |
| `LoD2_404_5820.zip` | `00d369906d3dac4e9b0d710b001ea1808a96b54c55c7b5a73c81dc946e914ff1` |
| `LoD2_404_5821.zip` | `851c7e43eaf8f0ed1c301caf01a55c3229dce2a5c351ae6b102bb3c8ac16de36` |
| `LoD2_404_5822.zip` | `767ba4a94f6a8215c9df1d6a9d14c66fb5420206c0c89d1db338ac49cc1c7262` |
| `LoD2_405_5820.zip` | `ddf586d7b9755e268c5c844c49df38b8d86768ea93150cec3811871178914e14` |
| `LoD2_405_5821.zip` | `7e9feec6dd7763c96cfe4baffd1bf278f7cc3c3bca0f1351aad88174a660d260` |
| `LoD2_405_5822.zip` | `09f7ddef0cfbb2ca4cb4c59ea7bdd522c6a84e645049e8fac13a4700e17c2f41` |
| `LoD2_406_5820.zip` | `174ccfbdb5b91b686bf80178748d009d73e5f1ed1ff68552f97fd5ddc2a74840` |
| `LoD2_406_5821.zip` | `dc6043e341d937d3e12f74667343f38b28d3e10fb036e55e7ad04d6d04291ba8` |
| `LoD2_406_5822.zip` | `3497e24dc9ef2945280c5ba0587d13df757583bbcbcc580afabcb4a9f8279b1f` |
