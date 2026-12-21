import { expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import proof from "./fixtures/source-history-v414.json";
import { expectedExactSourceRejection } from "./helpers/expectedExactSourceRejection";
import { sourceHistoryV414 } from "./helpers/sourceHistoryV414";

import { sourceHistoryV415 } from "./helpers/sourceHistoryV415";

const repository = new URL("../../..", import.meta.url);
const baseline = "688c2e38d41bd65a4d33488d0380ee42a1975c1d";
const git = (...args: string[]) => execFileSync("git", args, { cwd: repository, maxBuffer: 32 * 1024 * 1024 });
const digest = (bytes: Uint8Array) => createHash("sha256").update(bytes).digest("hex");

test("the aerial ordering and city models restore the exact v1.0.293 C sources and reject altered bytes", () => {
  for (const [path, hashes] of Object.entries(proof.changes)) {
    const current = readFileSync(new URL(path, repository));
    const previous = git("show", baseline + ":" + path);
    expect(digest(sourceHistoryV415.restore(path, current))).toBe(hashes.after);
    expect(digest(previous)).toBe(hashes.before);
    expect(Buffer.from(sourceHistoryV414.restore(path, current))).toEqual(previous);
    const damaged = Buffer.concat([current, Buffer.from(" ")]);
    expect(() => sourceHistoryV414.restore(path, damaged)).toThrow(expectedExactSourceRejection(path));
  }
  const paths = new Set(git("ls-tree", "-r", "--name-only", "-z", baseline, "--", "src/app").toString().split("\0"));
  for (const [path, hash] of Object.entries(proof.additions)) {
    expect(digest(sourceHistoryV415.restore(path, readFileSync(new URL(path, repository))))).toBe(hash);
    expect(sourceHistoryV414.isAddition(path)).toBeTrue();
    expect(paths.has(path)).toBeFalse();
  }
}, 60_000);

test("the receipt includes every production source changed by v1.0.294", () => {
  const scope = ["src/app", ":(exclude)src/app/tests/**", ":(exclude,glob)src/app/**/*.md", ":(exclude)src/app/README.md"];
  const tag = "32db2c3d4ae48f6207ad1f629369f8a12d5c56e4"; // final 1.0.294 D snapshot
  const changed = git("diff", "--no-renames", "--name-only", "-z", baseline, ...(tag ? [tag] : []), "--", ...scope);
  const untracked = tag ? "" : git("ls-files", "--others", "--exclude-standard", "-z", "--", ...scope).toString();
  const paths = new Set((changed.toString() + untracked).split("\0").filter(Boolean));
  expect([...paths].sort()).toEqual([...Object.keys(proof.changes), ...Object.keys(proof.additions)].sort());
});
