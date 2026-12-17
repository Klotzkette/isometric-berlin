import { refineInstitutionGlassV406 } from "./institutionGlassV406";
import { Color, Group, InstancedBufferAttribute, Matrix4, Quaternion, Vector3 } from "three";
import source from "./data/districtCourtsV229.json";
import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import { letteringStrokePaths } from "./drawnLettering";
import { freezeStaticSceneTransforms } from "./staticSceneTransforms";
import { createWeddingCourtV333 } from "./WeddingCourtV333";
import { createCharlottenburgCourtV333 } from "./CharlottenburgCourtV333";

export type CourtPaneMasksV333 = ReadonlyMap<string, ReadonlySet<number>>;

/** V333 can replace individual fronts when both predecessor layers are present. */
export function createDistrictCourtsV229(native = false, previousPanes?: CourtPaneMasksV333): Group {
  const root = new Group();
  root.name = native ? "District courts v229 independent native recognition" : "District courts v229 source-bound recognition";
  root.userData = {districtCourtsV229:true,requiredBeforeNavigation:true,textureFree:true,additiveOnly:true,sourceGeometryRetained:true,fullStaticDetailOnTouch:true,blockNative:native,nativeMinecraft:native,keepInMinecraft:native,noHiddenSolidInfill:true};
  for (const site of source.sites) {
    const group = new Group();
    group.name = `${site.key}: ${site.name}`;
    group.userData = {...root.userData,siteKey:site.key,sourceOwner:site.owner};
    const replacement = previousPanes?.has(site.key)
      ? (site.key === "wedding" ? createWeddingCourtV333(site, native, true) : createCharlottenburgCourtV333(site, native))
      : null;
    // 411: 27100650 is the Brunnenplatz frontage. The other court at
    // Orthstraße keeps its own windows, without the misplaced twin portal.
    const annex = site.key === "wedding" && !!replacement;
    const front = site.key === "wedding-mahn" && site.owner === "27100650,DEBE01YYK0003t80";
    const sourceRows = native ? site.nativeRows : site.boxes;
    const rows = front ? sourceRows.slice(0, native ? 1106 : 88)
      : replacement?.rows ?? sourceRows.map(r=>[...r]);
    const rods = replacement?.rods ?? (native ? [] : site.rods.map(r=>[...r]));
    // The address node 427152483 lies on the long north-east wall of
    // DEBE01YYK00041Iw. Move the service lettering to its proper owner.
    const labels = annex ? site.labels.map(label=>({...label,text:"MAHNGERICHT",
      center:[289.83,10.01,-3458.29],direction:[-.69563,0,-.7184],normal:[.7184,0,-.69563]}))
      : front ? [] : replacement?.labels ?? site.labels;
    for (const label of labels) {
      const {center:c,direction:d,normal:n}=label;
      for (const path of letteringStrokePaths(label.text,label.height)) for(let i=1;i<path.length;i++) {
        const a=[c[0]+d[0]*path[i-1][0],c[1]+path[i-1][1],c[2]+d[2]*path[i-1][0]];
        const b=[c[0]+d[0]*path[i][0],c[1]+path[i][1],c[2]+d[2]*path[i][0]];
        if (!native) rods.push([...a,...b,.045,label.color]);
        else {
          const steps=Math.max(1,Math.ceil(Math.hypot(...a.map((v,k)=>b[k]-v))/.14));
          for(let j=0;j<steps;j++) {
            const t=(j+.5)/steps;
            rows.push([a[0]+(b[0]-a[0])*t+n[0]*1.2,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t+n[2]*1.2,.12,.12,.12,label.color]);
          }
        }
      }
    }
    const mesh=justicePalaceV183Boxes(rows,native);
    if (rods.length) {
      const matrices=new Float32Array((rows.length+rods.length)*16),colors=new Float32Array((rows.length+rods.length)*3);
      matrices.set(mesh.instanceMatrix.array);colors.set(mesh.instanceColor!.array);
      const a=new Vector3(),b=new Vector3(),direction=new Vector3(),up=new Vector3(0,1,0),size=new Vector3(),rotation=new Quaternion(),matrix=new Matrix4(),color=new Color();
      rods.forEach((r,i)=>{
        a.fromArray(r);b.fromArray(r,3);direction.subVectors(b,a);
        const length=direction.length();rotation.setFromUnitVectors(up,direction.normalize());
        matrix.compose(a.add(b).multiplyScalar(.5),rotation,size.set(r[6],length,r[6]));
        matrix.toArray(matrices,(rows.length+i)*16);color.setHex(r[7]).toArray(colors,(rows.length+i)*3);
      });
      mesh.instanceMatrix=new InstancedBufferAttribute(matrices,16);mesh.instanceColor=new InstancedBufferAttribute(colors,3);mesh.count=rows.length+rods.length;
      mesh.computeBoundingBox();mesh.computeBoundingSphere();
    }
    mesh.name=`${site.key}: exact-count recognition members`;
    mesh.userData={...mesh.userData,...group.userData};
    refineInstitutionGlassV406(mesh,0x697f80,true);
    group.add(mesh);
    if (replacement) {
      group.userData.courtFacadeV333 = true;
      if (!annex) group.add(replacement.root);
    }
    root.add(group);
  }
  return freezeStaticSceneTransforms(root);
}
