import { describe, expect, test } from "bun:test";

import { fetchJsonWithRetry, type FetchLike } from "../src/resilientFetch";

describe("resilient JSON loading", () => {
  test("retries one transient failure and returns parsed JSON", async () => {
    let calls = 0;
    const fetcher: FetchLike = async () => {
      calls += 1;
      if (calls === 1) {
        throw new TypeError("temporary network failure");
      }
      return new Response(JSON.stringify({ ready: true }), { status: 200 });
    };

    await expect(
      fetchJsonWithRetry<{ ready: boolean }>("scene.json", { fetcher }),
    ).resolves.toEqual({ ready: true });
    expect(calls).toBe(2);
  });

  test("times out stalled transfers instead of waiting forever", async () => {
    const fetcher: FetchLike = (_input, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener(
          "abort",
          () => reject(init.signal?.reason),
          { once: true },
        );
      });

    await expect(
      fetchJsonWithRetry("stalled.json", {
        attempts: 1,
        fetcher,
        timeoutMs: 5,
      }),
    ).rejects.toBeDefined();
  });

  test("retries a stalled body even when the response ignores abort", async () => {
    let calls = 0;
    let release!: () => void;
    const body = new ReadableStream<Uint8Array>({ start(stream) { release = () => stream.close(); } });
    try {
      const result = await fetchJsonWithRetry("initial-world.json", {
        timeoutMs: 15, fetcher: async () => ++calls === 1 ? new Response(body) : Response.json({ current: true }),
      });
      expect(result).toEqual({ current: true });
      expect(calls).toBe(2);
    } finally { release(); }
  });

  test("cancels late response data after the old request has returned control", async () => {
    let deliver!: (response: Response) => void;
    let released = false;
    const controller = new AbortController();
    const result = fetchJsonWithRetry("old-world.json", {
      signal: controller.signal, fetcher: () => new Promise(resolve => { deliver = resolve; }),
    });
    controller.abort();
    await expect(result).rejects.toBeDefined();
    deliver(new Response(new ReadableStream({ cancel() { released = true; } })));
    await Promise.resolve();
    expect(released).toBeTrue();
  });

  test("honours parent cancellation without retrying", async () => {
    const controller = new AbortController();
    let calls = 0;
    const fetcher: FetchLike = (_input, init) => {
      calls += 1;
      return new Promise((_resolve, reject) => {
        init?.signal?.addEventListener(
          "abort",
          () => reject(init.signal?.reason),
          { once: true },
        );
      });
    };
    const request = fetchJsonWithRetry("scene.json", {
      fetcher,
      signal: controller.signal,
    });
    controller.abort();

    await expect(request).rejects.toBeDefined();
    expect(calls).toBe(1);
  });
});
