import { expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import proof from "./fixtures/source-history-v391.json";
import { sourceHistoryV391 } from "./helpers/sourceHistoryV391";
import { sourceHistoryV392 } from "./helpers/sourceHistoryV392";
import { expectedExactSourceRejection } from "./helpers/expectedExactSourceRejection";

const repository = new URL("../../..", import.meta.url);
const baseline = "6145d4a86c9211469bed07b99a558c0a49699258";
const digest = (bytes: Uint8Array) => createHash("sha256").update(bytes).digest("hex");

test("the renderer update restores each changed source to its v1.0.270 Git blob", () => {
  for (const [path, hashes] of Object.entries(proof.changes)) {
    const current = sourceHistoryV392.restore(path, readFileSync(new URL(path, repository)));
    const previous = execFileSync("git", ["show", baseline + ":" + path], { cwd: repository, maxBuffer: 32 * 1024 * 1024 });
    expect(digest(current)).toBe(hashes.after);
    expect(digest(previous)).toBe(hashes.before);
    expect(Buffer.from(sourceHistoryV391.restore(path, current))).toEqual(previous);
    expect(() => sourceHistoryV391.restore(path, Buffer.concat([current, Buffer.from(" ")]))).toThrow(expectedExactSourceRejection(path));
  }
  for (const [path, hash] of Object.entries(proof.additions)) {
    expect(digest(sourceHistoryV392.restore(path, readFileSync(new URL(path, repository))))).toBe(hash);
    expect(sourceHistoryV391.isAddition(path)).toBeTrue();
    expect(execFileSync("git", ["ls-tree", "--name-only", baseline, "--", path], { cwd: repository }).length).toBe(0);
  }
});
