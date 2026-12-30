import { expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import proof from "./fixtures/source-history-v419.json";
import { sourceHistoryV420 } from "./helpers/sourceHistoryV420";
import { sourceHistoryV419 } from "./helpers/sourceHistoryV419";
import { expectedExactSourceRejection } from "./helpers/expectedExactSourceRejection";

test("the original launcher and city update restore the 1.0.298 sources exactly", () => {
  const repository = new URL("../../..", import.meta.url);
  const baseline = "b21bf1bbfbe0488a6518a50636df6e042cfa46b1";
  for (const [file, hash] of Object.entries(proof.changes)) {
    const current = readFileSync(new URL(file, repository));
    const previous = execFileSync("git", ["show", baseline + ":" + file], { cwd: repository });
    expect(createHash("sha256").update(sourceHistoryV420.restore(file, current)).digest("hex")).toBe(hash.after);
    expect(Buffer.from(sourceHistoryV419.restore(file, current))).toEqual(previous);
    const changed = Buffer.concat([current,Buffer.from(" ")]);
    expect(() => sourceHistoryV419.restore(file,changed)).toThrow(expectedExactSourceRejection(file));
  }
});
