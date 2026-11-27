import "@testing-library/jest-dom";
import { vi } from "vitest";

// jsdom does not implement IntersectionObserver nor media playback.
class IntersectionObserverStub implements IntersectionObserver {
  readonly root = null;
  readonly rootMargin = "";
  readonly thresholds = [];
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
  takeRecords = vi.fn(() => []);
}

vi.stubGlobal("IntersectionObserver", IntersectionObserverStub);

vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(() =>
  Promise.resolve(),
);
vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
