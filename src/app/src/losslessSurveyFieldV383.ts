import { gunzipSync } from "three/examples/jsm/libs/fflate.module.js";
import { decodeBase64Bytes, encodeBase64Bytes } from "./decodeBase64Bytes";
import { releaseScratchBuffer } from "./releaseScratchBuffer";
import { decodeLosslessGzipJson as decodeJson } from "./losslessGzipJson";

export type PackedSurveyField = readonly [string,number,number,boolean];

const meshFields = ["positions", "normals", "colors", "indices"] as const;
export type SurveyRow = Partial<Record<typeof meshFields[number], string | PackedSurveyField>>;
export type SurveyMeshRows = SurveyRow[] | Record<string, SurveyRow>;
export type PackedSurveyMeshes = { meshRows: SurveyMeshRows };

/** The generated literal is private to this read. Restore one attribute at
 * a time, retaining the original key order, strong/weak lifetime and strings. */
export function restoreSurveyMeshes({ meshRows }: PackedSurveyMeshes) {
  for (const row of Object.values(meshRows)) {
    for (const key of meshFields) {
      const field = row[key];
      if (field !== undefined && typeof field !== "string") row[key] = restoreSurveyField(field);
    }
  }
  return meshRows;
}

export function decodeLosslessGzipJson(input:string|PackedSurveyField|PackedSurveyMeshes): unknown {
  // Future ordinary lazy fields in the same module retain their normal JSON representation.
  if(typeof input==="string") return decodeJson(input);
  return "meshRows" in input ? restoreSurveyMeshes(input) : restoreSurveyField(input);
}

export function restoreSurveyField(input: PackedSurveyField): string {
  const [encoded,length,width,delta]=input;
  if (!Number.isSafeInteger(length) || length<=0 || length>4_000_000 ||
      (width!==3 && width!==4 && width!==6 && width!==8 && width!==24 && width!==32) || length%width || typeof delta!=="boolean")
    throw new RangeError("Invalid surveyed street field dimensions");
  const zipped=decodeBase64Bytes(encoded);
  let scratch:Uint8Array<ArrayBuffer>|undefined;
  let raw:Uint8Array<ArrayBuffer>|undefined;
  try {
    if(zipped.length<18 || new DataView(zipped.buffer,zipped.byteOffset,zipped.byteLength).getUint32(zipped.length-4,true)!==length)
      throw new RangeError("Surveyed street gzip size mismatch");
    scratch=new Uint8Array(length+1);
    const planes=gunzipSync(zipped,{out:scratch});
    if(planes.length!==length) throw new RangeError("Incomplete surveyed street field");
    raw=new Uint8Array(length);
    let j=0;
    for(let lane=0;lane<width;lane++){
      let previous=0;
      for(let i=lane;i<length;i+=width){
        const value=delta ? planes[j++]^previous : planes[j++];
        raw[i]=value;
        previous=value;
      }
    }
    return encodeBase64Bytes(raw);
  } finally {
    releaseScratchBuffer(zipped.buffer);
    releaseScratchBuffer(scratch?.buffer);
    releaseScratchBuffer(raw?.buffer);
  }
}
