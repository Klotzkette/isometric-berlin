import { expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import proof from "./fixtures/source-history-v393.json";
import { sourceHistoryV393 } from "./helpers/sourceHistoryV393";
import { sourceHistoryV394 } from "./helpers/sourceHistoryV394";
import { expectedExactSourceRejection } from "./helpers/expectedExactSourceRejection";

const repository = new URL("../../..", import.meta.url);
const baseline = "a832ec44c6fb251195b6083be956f6653b9f6bf6";
const digest = (bytes: Uint8Array) => createHash("sha256").update(bytes).digest("hex");

test("the viewer update restores each changed source to its v1.0.272 Git blob", () => {
  for (const [path, hashes] of Object.entries(proof.changes)) {
    const current = sourceHistoryV394.restore(path, readFileSync(new URL(path, repository)));
    const previous = execFileSync("git", ["show", baseline + ":" + path], { cwd: repository, maxBuffer: 32 * 1024 * 1024 });
    expect(digest(current)).toBe(hashes.after);
    expect(digest(previous)).toBe(hashes.before);
    expect(Buffer.from(sourceHistoryV393.restore(path, current))).toEqual(previous);
    expect(() => sourceHistoryV393.restore(path, Buffer.concat([current, Buffer.from(" ")]))).toThrow(expectedExactSourceRejection(path));
  }
  for (const [path, hash] of Object.entries(proof.additions)) {
    expect(digest(sourceHistoryV394.restore(path, readFileSync(new URL(path, repository))))).toBe(hash);
    expect(sourceHistoryV393.isAddition(path)).toBeTrue();
    expect(execFileSync("git", ["ls-tree", "--name-only", baseline, "--", path], { cwd: repository }).length).toBe(0);
  }
});

test("the receipt includes every production source changed by v1.0.273", () => {
  const git = (...args: string[]) => execFileSync("git", args, { cwd: repository, encoding: "utf8" });
  const scope = ["src/app", ":(exclude)src/app/tests/**", ":(exclude,glob)src/app/**/*.md", ":(exclude)src/app/README.md"];
  const tag = git("tag", "--list", "v1.0.273").trim();
  const changed = git("diff", "--no-renames", "--name-only", "-z", baseline, ...(tag ? [tag] : []), "--", ...scope);
  const untracked = tag ? "" : git("ls-files", "--others", "--exclude-standard", "-z", "--", ...scope);
  const productionPaths = [...new Set((changed + untracked).split("\0").filter(Boolean))].sort();
  expect(productionPaths).toEqual([...Object.keys(proof.changes), ...Object.keys(proof.additions)].sort());
});
