import { expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import proof from "./fixtures/source-history-v420.json";
import { sourceHistoryV420 } from "./helpers/sourceHistoryV420";
import { expectedExactSourceRejection } from "./helpers/expectedExactSourceRejection";

test("the photo-based elevations and facade changes restore the 1.0.299 sources exactly", () => {
  const repository = new URL("../../..", import.meta.url);
  const baseline = "8fe7782646250914fb5dfe8c22370907ca5f8689";
  for (const [file, hash] of Object.entries(proof.changes)) {
    const current = readFileSync(new URL(file, repository));
    const previous = execFileSync("git", ["show", baseline + ":" + file], { cwd: repository });
    expect(createHash("sha256").update(current).digest("hex")).toBe(hash.after);
    expect(Buffer.from(sourceHistoryV420.restore(file, current))).toEqual(previous);
    const changed = Buffer.concat([current,Buffer.from(" ")]);
    expect(() => sourceHistoryV420.restore(file,changed)).toThrow(expectedExactSourceRejection(file));
  }
});
