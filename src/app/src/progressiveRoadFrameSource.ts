import { encodedRoadFrames, type RoadEntry } from "./binaryRoadBatchesV376";
import { mobileRoadDemandSource } from "./mobileRoadDemandSource";

type EncodedFrame = { entry: RoadEntry; bytes: Uint8Array };
type CertifyDirectory = (entries: readonly RoadEntry[], header: Uint8Array) => boolean | Promise<boolean>;

async function canonicalDirectory(entries: readonly RoadEntry[], header: Uint8Array): Promise<boolean> {
  if (!mobileRoadDemandSource || entries.length !== 425 || header.byteLength !== 22_542 ||
      !globalThis.crypto?.subtle) return false;
  try {
    const digest = await crypto.subtle.digest("SHA-256", new Uint8Array(header));
    const hex = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
    return hex === "9146b22de18f9baff411caf69fe6da288c1d5c4e139cddf955dc832f9fdad0d0";
  } catch { return false; }
}

/** The retained world owns one ordered HTTP response across camera/worker changes.
 * Only the certified finite street corpus may retain unseen frames as compressed
 * source. Every other source stays on the ordinary exact streaming path. */
export class ProgressiveRoadFrameSource {
  private readonly controller = new AbortController();
  private frames?: AsyncGenerator<EncodedFrame>;
  private held?: EncodedFrame;
  private reading?: Promise<EncodedFrame | undefined>;
  private order?: readonly RoadEntry[];
  private readonly deferred = new Map<string, EncodedFrame>();
  private wanted?: ReadonlySet<string>;
  private atEnd = false;
  private closed = false;

  constructor(private readonly url: string, private readonly fetcher: typeof fetch = fetch,
    private readonly certify: CertifyDirectory = canonicalDirectory) {}

  get hasDeferred(): boolean { return this.deferred.size > 0; }

  setWanted(wanted?: ReadonlySet<string>): void { this.wanted = wanted; }

  async next(completed: ReadonlySet<string>, wanted?: ReadonlySet<string>): Promise<{ entry: RoadEntry; bytes: Uint8Array<ArrayBuffer> } | undefined> {
    if (this.closed) return;
    this.setWanted(wanted);
    if (!this.reading) this.reading = this.read(completed).finally(() => { this.reading = undefined; });
    const frame = await this.reading;
    if (!frame || this.closed) return;
    // The transfer copy leaves a bounded retry if its receiver disappears.
    return { entry: frame.entry, bytes: new Uint8Array(frame.bytes) };
  }

  commit(id: string): void {
    if (this.held?.entry[0] === id) this.held = undefined;
    this.deferred.delete(id);
  }

  close(): void {
    this.closed = true;
    this.held = undefined;
    this.deferred.clear();
    this.order = undefined;
    this.controller.abort();
    void this.frames?.return(undefined).catch(() => {});
  }

  private eligible(id: string): boolean {
    return !this.order || !this.wanted || this.wanted.has(id);
  }

  private ready(completed: ReadonlySet<string>): EncodedFrame | undefined {
    // Iterate directory order even when an arrival or view revisits an older ID.
    if (this.deferred.size && this.order) for (const [id] of this.order) {
      if (completed.has(id)) this.deferred.delete(id);
      else if (this.eligible(id)) {
        const frame = this.deferred.get(id);
        if (frame) { this.deferred.delete(id); return frame; }
      }
    }
  }

  private async read(completed: ReadonlySet<string>): Promise<EncodedFrame | undefined> {
    try {
      if (!this.frames) {
        const fetcher = this.fetcher;
        const response = await fetcher(this.url, { signal: this.controller.signal });
        if (!response.ok || !response.body) {
          void response.body?.cancel().catch(() => {});
          throw new Error("Exact street stream failed with HTTP " + response.status);
        }
        this.frames = encodedRoadFrames(response.body, new Set(), undefined, this.controller.signal, async (entries, header) => {
          const totalBytes = entries.reduce((total, entry) => total + entry[4], 0);
          if (entries.length <= 425 && totalBytes <= 8_025_446 && await this.certify(entries, header)) this.order = entries;
        });
      }
      if (this.held) {
        const id = this.held.entry[0];
        if (!completed.has(id)) {
          if (this.eligible(id)) return this.held;
          this.deferred.set(id, { entry: this.held.entry, bytes: new Uint8Array(this.held.bytes) });
        }
        this.held = undefined;
      }
      this.held = this.ready(completed);
      if (this.held || this.atEnd) return this.held;
      let previousView = this.wanted;
      while (!this.closed) {
        const result = await this.frames.next();
        if (this.closed) return;
        if (result.done) { this.atEnd = true; break; }
        const frame = result.value;
        const id = frame.entry[0];
        if (!completed.has(id)) {
          if (this.eligible(id) && (!this.order || previousView === this.wanted)) {
            this.held = frame;
            return frame;
          }
          // A subarray may point at an arbitrarily larger HTTP chunk. Keep
          // only this encoded frame until it is independently owned or needed.
          this.deferred.set(id, { entry: frame.entry, bytes: new Uint8Array(frame.bytes) });
        }
        if (previousView !== this.wanted) {
          previousView = this.wanted;
          this.held = this.ready(completed);
          if (this.held) return this.held;
        }
      }
      this.held = this.ready(completed);
      return this.held;
    } catch (error) {
      if (!this.closed) { this.close(); throw error; }
    }
  }
}
