import surveyedVilla from "./data/tegelVillaV406.json";
import { BufferAttribute, BufferGeometry, Color, DoubleSide, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial } from "three";
import { registerTegelShoreV378 } from "./tegelLandscapeShoreLinkV378";
import surveyedCastle from "./data/tegelLandscapeCastleV378.json";
import drawn from "./data/westLakesV194.json";
import native from "./data/westLakesV194Native.json";
import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import { freezeStaticSceneTransforms } from "./staticSceneTransforms";
export { westLakesV194WaterAt, westLakesV194SolidAt } from "./westLakesV194Navigation";

type Site = { key: string; name: string; owners: string[]; positions: number[]; indices: number[]; colors: number[]; boxes: number[][] };

/** Complete mapped horizontal rings, prepared offline; no runtime water voxel grid. */
export function createWestLakesV194(minecraft = false, reserveCastle = false): Group {
  const root = new Group();
  root.name = "Tegeler See, Wannsee and Pfaueninsel v194";
  root.userData = { westLakesV194: true, textureFree: true, sourceGeometryRetained: true, fullStaticDetailOnTouch: true, blockNative: minecraft, keepInMinecraft: minecraft };
  const sites: readonly Site[] = minecraft ? native.sites : drawn.sites;
  for (const site of sites) {
    if (site.key === "schloss-tegel" && reserveCastle) {
      root.userData.reservedCastleV378 = true;
      continue;
    }
    root.add(createWestLakeSiteV194(site, minecraft));
  }
  return freezeStaticSceneTransforms(root);
}

export function createOpeningCastleV378(minecraft: boolean): Group {
  const sites: readonly Site[] = minecraft ? native.sites : drawn.sites;
  return freezeStaticSceneTransforms(createWestLakeSiteV194(sites.find(site => site.key === "schloss-tegel")!, minecraft));
}

function createWestLakeSiteV194(source: Site, minecraft: boolean): Group {
  const survey = source.key==="schloss-tegel" ? surveyedCastle :
    source.key==="villa-borsig" ? surveyedVilla : null;
  const site = !survey ? source : minecraft
    ? {...source,boxes:[...source.boxes,...survey.boxes]}
    : {...source,positions:survey.positions,indices:survey.indices,colors:survey.colors,
       boxes:survey===surveyedVilla ? villaProfilesV406() : source.boxes};
  const group = new Group(); group.name = site.name;
  group.userData = { siteKey: site.key, sourceOwners: site.owners, independentCulling: true };
  if (site.key === "schloss-tegel") group.userData.surveyedCastleV378 = surveyedCastle.id;
  if (site.key === "villa-borsig") group.userData.surveyedVillaV406 = surveyedVilla.id;
  if (site.indices.length) {
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new BufferAttribute(new Float32Array(site.positions), 3));
    const colors = new Float32Array(site.colors.length * 3), color = new Color();
    site.colors.forEach((value, i) => {
      color.setHex(value);
      // Existing v187 packets use rounded 8-bit linear colours for water/land.
      if (!site.boxes.length) color.setRGB(Math.round(color.r * 255) / 255, Math.round(color.g * 255) / 255, Math.round(color.b * 255) / 255);
      color.toArray(colors, i * 3);
    });
    geometry.setAttribute("color", new BufferAttribute(colors, 3));
    geometry.setIndex(new BufferAttribute(site.positions.length / 3 <= 65535 ? new Uint16Array(site.indices) : new Uint32Array(site.indices), 1));
    // Lake shading is either unlit or flat (fragment derivatives). A smooth
    // normal for each of the 38k+ voxel shore vertices is never sampled.
    if (site.key !== "tegel-water") geometry.computeVertexNormals();
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    const night = new MeshStandardMaterial({ vertexColors: true, side: DoubleSide, roughness: 1, flatShading: true });
    const day = minecraft ? night : new MeshBasicMaterial({ vertexColors: true, side: DoubleSide });
    const mesh = new Mesh(geometry, day);
    mesh.name = `${site.name}: complete mapped source silhouette`;
    mesh.userData = { dayMaterial: day, nightMaterial: night, textureFree: true, blockNative: minecraft, keepInMinecraft: minecraft };
    if (site.key === "tegel-water") registerTegelShoreV378(mesh,site,minecraft);
    group.add(mesh);
  }
  if (site.boxes.length) {
    const detail = justicePalaceV183Boxes(tegelWindowProfiles(site, minecraft), minecraft);
    detail.name = minecraft ? `${site.name}: exterior-only native blocks` : `${site.name}: estimated recognition relief`;
    group.add(detail);
  }
  return group;
}

// Mouldings follow the existing window openings. Dimensions, colours and
// metalwork are estimates, independent of the surveyed roof coordinates.
function tegelWindowProfiles(site: Site, native: boolean) {
  if (site.key !== "schloss-tegel" && site.key !== "villa-borsig") return site.boxes;
  const rows = site.boxes.slice();
  for (const pane of site.boxes) {
    const glass = pane[native ? 6 : 7];
    if (glass !== 0x53646a && glass !== 0x4e6061) continue;
    const [x,y,z,w,h,d,yaw] = pane, dormer = glass === 0x4e6061;
    const stone = dormer ? 0xb5a98b : site.key === "schloss-tegel" ? 0xf3eddd : 0xe9dcc0;
    if (native) {
      rows.push([x,y+.19*h,z,w+.041,.055,d+.041,stone]);
      rows.push([x,y-h/2+.03,z,w+.14,.12,d+.14,stone]);
      rows.push([x,y+h/2-.025,z,w+.07,.11,d+.07,0xa29984]);
    } else {
      const span = w+(dormer ? .2 : .38);
      rows.push([x,y-h/2-.08,z,span,.1,d+.21,yaw,stone]);
      rows.push([x,y+h/2+.07,z,span,.09,d+.12,yaw,0xa69b85]);
      rows.push([x,y+h/2+.155,z,span+.07,.09,d+.18,yaw,stone]);
      if (dormer) rows.push([x,y,z,.056,h,d+.06,yaw,stone]);
      if (site.key==="schloss-tegel") {
        // Pale limestone jambs and fine upper lights leave the central cross intact.
        for (const side of [-1,1]) {
          const off=side*(w+.125)/2;
          rows.push([x+Math.cos(yaw)*off,y,z-Math.sin(yaw)*off,.095,h+.09,d+.1,yaw,stone]);
        }
        rows.push([x,y+.237*h,z,w,.032,d+.128,yaw,0xe3dac3]);
        rows.push([x,y+h/2+.218,z,span+.16,.052,d+.245,yaw,0xe3dac3]);
      }
    }
  }
  return rows;
}

/** These are measured spans with estimated window axes and ornament. */
function villaProfilesV406() {
  const rows:number[][]=[];
  const stone=0xefe3c9;
  for (const [x,z,u,v,nx,nz,eave,phase] of surveyedVilla.bays) {
    const length=Math.hypot(u-x,v-z);
    const yaw=Math.atan2(z-v,u-x);
    const count=Math.max(1,Math.round(length/3.38));
    const box=(t:number,y:number,offset:number,w:number,h:number,d:number,tint:number)=>{
      rows.push([x+(u-x)*t+nx*offset,y,z+(v-z)*t+nz*offset,w,h,d,yaw,tint]);
    };
    box(.5,3.54,.06,length,1.08,.22,0xaf966d);
    box(.5,4.14,.095,length,.15,.25,stone);
    box(.5,7.66,.08,length,.24,.29,stone);
    box(.5,14.95,.09,length,.21,.38,stone);
    if (phase>=0) {
      // Continue the horizontal string courses around the faceted lake bay.
      if (phase===0) {
        box(.5,9.6,.126,.31,10.64,.32,stone);
        box(.5,14.7,.16,.54,.31,.44,0xf5ebd6);
        box(.5,4.52,.16,.53,.42,.4,0xdac597);
      } else {
        for (const [y,h] of [[5.92,2.24],[10.12,3.54],[13.62,1.42]]) {
          box(.5,y,.074,.72,h+.2,.136,stone);
          box(.5,y,.151,.616,h,.066,0x53646a);
          box(.5,y+.17*h,.19,.63,.06,.055,stone);
        }
      }
      continue;
    }
    const levels=[[5.86,1.12,1.96],[10.03,1.33,2.38],[13.62,1.02,1.43]];
    if (eave>18.6) {
      levels.push([17.26,1.04,1.5]);
      box(.5,eave-.27,.1,length,.21,.35,stone);
    }
    for (let k=0;k<count;k++) {
      const t=(k+.5)/count;
      for (const [y,w,h] of levels) {
        box(t,y,.075,w+.26,h+.25,.13,stone);
        box(t,y,.158,w,h,.066,0x53646a);
        box(t,y,.204,.062,h,.048,stone);
        box(t,y+.17*h,.209,w,.068,.045,stone);
        if (h>2) {
          box(t,y-.21*h,.209,w,.052,.045,stone);
          box(t,y+h/2+.24,.24,.28,.26,.24,0xf6f0dc);
        }
      }
    }
  }
  for (const [x,z,y,nx,nz] of surveyedVilla.dormers) {
    const yaw=Math.atan2(nx,nz);
    rows.push([x,y,z,1.25,1.36,1.33,yaw,0xe0d6bb]);
    rows.push([x,y+.77,z,1.48,.21,1.57,yaw,0x694137]);
    rows.push([x+nx*.68,y,z+nz*.68,.83,.97,.065,yaw,0x4e6061]);
  }
  return rows;
}
