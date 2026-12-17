import { expect, test } from "bun:test";
import { execFile, execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { promisify } from "node:util";
import proof from "./fixtures/source-history-v406.json";
import { sourceHistoryV406 } from "./helpers/sourceHistoryV406";
import { sourceHistoryV407 } from "./helpers/sourceHistoryV407";
import { expectedExactSourceRejection } from "./helpers/expectedExactSourceRejection";

const runGit = promisify(execFile);
const repository = new URL("../../..", import.meta.url);
const baseline = "093c7c30198928028df1cc2d307d3840b557be38";
const digest = (bytes: Uint8Array) => createHash("sha256").update(bytes).digest("hex");

test("the institutions, transport and memorial update restores each changed source to its v1.0.285 Git blob", async () => {
  for (const [path, hashes] of Object.entries(proof.changes)) {
    const current = sourceHistoryV407.restore(path, readFileSync(new URL(path, repository)));
    const { stdout: previous } = await runGit("git", ["show", baseline + ":" + path], { cwd: repository, encoding: "buffer", maxBuffer: 32 * 1024 * 1024 });
    expect(digest(current)).toBe(hashes.after);
    expect(digest(previous)).toBe(hashes.before);
    expect(Buffer.from(sourceHistoryV406.restore(path, current))).toEqual(previous);
    expect(() => sourceHistoryV406.restore(path, Buffer.concat([current, Buffer.from(" ")]))).toThrow(expectedExactSourceRejection(path));
  }
  for (const [path, hash] of Object.entries(proof.additions)) {
    expect(digest(sourceHistoryV407.restore(path, readFileSync(new URL(path, repository))))).toBe(hash);
    expect(sourceHistoryV406.isAddition(path)).toBeTrue();
    expect(execFileSync("git", ["ls-tree", "--name-only", baseline, "--", path], { cwd: repository }).length).toBe(0);
  }
});

test("the receipt includes every production source changed by v1.0.286", () => {
  const git = (...args: string[]) => execFileSync("git", args, { cwd: repository, encoding: "utf8" });
  const scope = ["src/app", ":(exclude)src/app/tests/**", ":(exclude,glob)src/app/**/*.md", ":(exclude)src/app/README.md"];
  const tag = git("tag", "--list", "v1.0.286").trim();
  const changed = git("diff", "--no-renames", "--name-only", "-z", baseline, ...(tag ? [tag] : []), "--", ...scope);
  const untracked = tag ? "" : git("ls-files", "--others", "--exclude-standard", "-z", "--", ...scope);
  const productionPaths = [...new Set((changed + untracked).split("\0").filter(Boolean))].sort();
  expect(productionPaths).toEqual([...Object.keys(proof.changes), ...Object.keys(proof.additions)].sort());
});
