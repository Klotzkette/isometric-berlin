import { expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import proof from "./fixtures/source-history-v416.json";
import { expectedExactSourceRejection } from "./helpers/expectedExactSourceRejection";
import { sourceHistoryV416 } from "./helpers/sourceHistoryV416";

const repository = new URL("../../..", import.meta.url);
const baseline = "ab805ce0be95db91f1a03f34abf10d23592e341b";
const git = (...args: string[]) => execFileSync("git", args, { cwd: repository, maxBuffer: 32 * 1024 * 1024 });
const digest = (bytes: Uint8Array) => createHash("sha256").update(bytes).digest("hex");

test("the housing packets restore the exact released v1.0.295 sources and reject altered bytes", () => {
  for (const [path, hashes] of Object.entries(proof.changes)) {
    const current = readFileSync(new URL(path, repository));
    const previous = git("show", baseline + ":" + path);
    expect(digest(current)).toBe(hashes.after);
    expect(digest(previous)).toBe(hashes.before);
    expect(Buffer.from(sourceHistoryV416.restore(path, current))).toEqual(previous);
    const damaged = Buffer.concat([current, Buffer.from(" ")]);
    expect(() => sourceHistoryV416.restore(path, damaged)).toThrow(expectedExactSourceRejection(path));
  }
  const paths = new Set(git("ls-tree", "-r", "--name-only", "-z", baseline, "--", "src/app").toString().split("\0"));
  for (const [path, hash] of Object.entries(proof.additions)) {
    expect(digest(readFileSync(new URL(path, repository)))).toBe(hash);
    expect(sourceHistoryV416.isAddition(path)).toBeTrue();
    expect(paths.has(path)).toBeFalse();
  }
}, 60_000);

test("the receipt includes every production source changed by v1.0.296", () => {
  const scope = ["src/app", ":(exclude)src/app/tests/**", ":(exclude,glob)src/app/**/*.md", ":(exclude)src/app/README.md"];
  const tag = git("tag", "--list", "v1.0.296").toString().trim();
  const changed = git("diff", "--no-renames", "--name-only", "-z", baseline, ...(tag ? [tag] : []), "--", ...scope);
  const untracked = tag ? "" : git("ls-files", "--others", "--exclude-standard", "-z", "--", ...scope).toString();
  const paths = new Set((changed.toString() + untracked).split("\0").filter(Boolean));
  expect([...paths].sort()).toEqual([...Object.keys(proof.changes), ...Object.keys(proof.additions)].sort());
});
