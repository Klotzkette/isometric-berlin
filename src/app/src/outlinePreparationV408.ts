/** Coarse-pointer viewers have a separate runtime per world family. A new
 * family gets its own preparation on remount. A persistent runtime keeps
 * both sets of proofs so it can switch modes without losing monuments. */
export async function prepareOutlineSourcesV408(
  mobile: boolean, native: boolean,
  active: () => boolean, yieldTask: () => Promise<void>,
  prepareParks: (family: boolean) => Promise<unknown>,
  prepareNative: () => Promise<unknown>,
  prepareTheatres: (family: boolean) => Promise<unknown>,
): Promise<boolean> {
  const families = mobile ? [native] : [false, true];
  for (const family of families) {
    if (!active()) return false;
    await prepareParks(family);
    // Weakly held park sources are collectible only in a subsequent task.
    if (mobile && active()) await yieldTask();
  }
  if (!active()) return false;
  if (!mobile || native) await prepareNative();
  for (const family of families) {
    if (!active()) return false;
    await prepareTheatres(family);
  }
  return active();
}
