import { expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import proof from "./fixtures/source-history-v392.json";
import { sourceHistoryV392 } from "./helpers/sourceHistoryV392";
import { sourceHistoryV393 } from "./helpers/sourceHistoryV393";
import { expectedExactSourceRejection } from "./helpers/expectedExactSourceRejection";

const repository = new URL("../../..", import.meta.url);
const baseline = "7204d526e4518e5e8081706f8a89ff8784ad7732";
const digest = (bytes: Uint8Array) => createHash("sha256").update(bytes).digest("hex");

test("the cold-start update restores each changed source to its v1.0.271 Git blob", () => {
  for (const [path, hashes] of Object.entries(proof.changes)) {
    const current = sourceHistoryV393.restore(path, readFileSync(new URL(path, repository)));
    const previous = execFileSync("git", ["show", baseline + ":" + path], { cwd: repository, maxBuffer: 32 * 1024 * 1024 });
    expect(digest(current)).toBe(hashes.after);
    expect(digest(previous)).toBe(hashes.before);
    expect(Buffer.from(sourceHistoryV392.restore(path, current))).toEqual(previous);
    expect(() => sourceHistoryV392.restore(path, Buffer.concat([current, Buffer.from(" ")]))).toThrow(expectedExactSourceRejection(path));
  }
  for (const [path, hash] of Object.entries(proof.additions)) {
    expect(digest(sourceHistoryV393.restore(path, readFileSync(new URL(path, repository))))).toBe(hash);
    expect(sourceHistoryV392.isAddition(path)).toBeTrue();
    expect(execFileSync("git", ["ls-tree", "--name-only", baseline, "--", path], { cwd: repository }).length).toBe(0);
  }
});

test("the receipt includes every production source changed by v1.0.272", () => {
  const git = (...args: string[]) => execFileSync("git", args, { cwd: repository, encoding: "utf8" });
  const scope = ["src/app", ":(exclude)src/app/tests/**", ":(exclude,glob)src/app/**/*.md", ":(exclude)src/app/README.md"];
  const tag = git("tag", "--list", "v1.0.272").trim();
  const changed = git("diff", "--no-renames", "--name-only", "-z", baseline, ...(tag ? [tag] : []), "--", ...scope);
  const untracked = tag ? "" : git("ls-files", "--others", "--exclude-standard", "-z", "--", ...scope);
  const productionPaths = [...new Set((changed + untracked).split("\0").filter(Boolean))].sort();
  expect(productionPaths).toEqual([...Object.keys(proof.changes), ...Object.keys(proof.additions)].sort());
});
