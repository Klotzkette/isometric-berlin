import { expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { sourceHistoryV419 } from "./helpers/sourceHistoryV419";
import proof from "./fixtures/source-history-v418.json";
import { sourceHistoryV418 } from "./helpers/sourceHistoryV418";
import { expectedExactSourceRejection } from "./helpers/expectedExactSourceRejection";

test("Treptowers and facade changes restore the published Stadtlicht sources exactly", () => {
  const repository = new URL("../../..", import.meta.url);
  const baseline = "223b1c6e52a8c7dd6a9407f4844057a8867bef30";
  for (const [file, hash] of Object.entries(proof.changes)) {
    const current = readFileSync(new URL(file, repository));
    const previous = execFileSync("git", ["show", baseline + ":" + file], { cwd: repository });
    expect(createHash("sha256").update(sourceHistoryV419.restore(file, current)).digest("hex")).toBe(hash.after);
    expect(Buffer.from(sourceHistoryV418.restore(file, current))).toEqual(previous);
    const changed = Buffer.concat([current,Buffer.from(" ")]);
    expect(() => sourceHistoryV418.restore(file,changed)).toThrow(expectedExactSourceRejection(file));
  }
});
