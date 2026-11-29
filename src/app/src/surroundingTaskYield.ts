let channel: MessageChannel | undefined;
const tasks: Array<() => void> = [];

/** Give input and paint a task boundary without chaining clamped timers on WebKit. */
export function yieldSurroundingTask(): Promise<void> {
  const scheduler = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
  if (typeof scheduler?.yield === "function") return scheduler.yield();
  if (typeof window === "undefined" || typeof window.MessageChannel !== "function") {
    return new Promise(resolve => setTimeout(resolve, 0));
  }
  if (!channel) {
    channel = new window.MessageChannel();
    channel.port1.onmessage = () => tasks.shift()?.();
  }
  const port = channel.port2;
  return new Promise(resolve => {
    tasks.push(resolve);
    port.postMessage(null);
  });
}
