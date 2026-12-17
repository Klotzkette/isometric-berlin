import { expect, test } from "bun:test";
import { execFile, execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { promisify } from "node:util";
import proof from "./fixtures/source-history-v411.json";
import { sourceHistoryV411 } from "./helpers/sourceHistoryV411";
import { sourceHistoryV412 } from "./helpers/sourceHistoryV412";
import { expectedExactSourceRejection } from "./helpers/expectedExactSourceRejection";

const runGit = promisify(execFile);
const repository = new URL("../../..", import.meta.url);
const baseline = "ce824488e2fa320d49116f086a444b5111842b69";
const digest = (bytes: Uint8Array) => createHash("sha256").update(bytes).digest("hex");

test("the heritage refinement restores each changed source to its v1.0.290 Git blob", async () => {
  for (const [path, hashes] of Object.entries(proof.changes)) {
    const current = sourceHistoryV412.restore(path, readFileSync(new URL(path, repository)));
    const { stdout: previous } = await runGit("git", ["show", baseline + ":" + path], { cwd: repository, encoding: "buffer", maxBuffer: 32 * 1024 * 1024 });
    expect(digest(current)).toBe(hashes.after);
    expect(digest(previous)).toBe(hashes.before);
    expect(Buffer.from(sourceHistoryV411.restore(path, current))).toEqual(previous);
    expect(() => sourceHistoryV411.restore(path, Buffer.concat([current, Buffer.from(" ")]))).toThrow(expectedExactSourceRejection(path));
  }
  const paths = new Set(execFileSync("git", ["ls-tree","-r","--name-only",baseline,"--","src/app"],
    {cwd:repository, encoding:"utf8", maxBuffer:8*1024*1024}).split("\n"));
  for (const [path, hash] of Object.entries(proof.additions)) {
    expect(digest(sourceHistoryV412.restore(path, readFileSync(new URL(path, repository))))).toBe(hash);
    expect(sourceHistoryV411.isAddition(path)).toBeTrue();
    expect(paths.has(path)).toBeFalse();
  }
});

test("the receipt includes every production source changed by v1.0.291", () => {
  const git = (...args: string[]) => execFileSync("git", args, { cwd: repository, encoding: "utf8" });
  const scope = ["src/app", ":(exclude)src/app/tests/**", ":(exclude,glob)src/app/**/*.md", ":(exclude)src/app/README.md"];
  const tag = git("tag", "--list", "v1.0.291").trim();
  const changed = git("diff", "--no-renames", "--name-only", "-z", baseline, ...(tag ? [tag] : []), "--", ...scope);
  const untracked = tag ? "" : git("ls-files", "--others", "--exclude-standard", "-z", "--", ...scope);
  const productionPaths = [...new Set((changed + untracked).split("\0").filter(Boolean))].sort();
  expect(productionPaths).toEqual([...Object.keys(proof.changes), ...Object.keys(proof.additions)].sort());
});
