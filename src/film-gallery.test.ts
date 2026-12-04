import { describe, expect, it } from "vitest";
import { visiblePresets } from "./catalog";

describe("film comparison gallery", () => {
  it("shows the six downloadable skills with their assigned original and distinct results", () => {
    expect(visiblePresets.map((preset) => preset.id)).toEqual([
      "film-400h-original", "film-800z-original", "film-160ns-original",
      "film-ilford-hp5", "film-general-a-soft-clear", "film-general-b-dense-separation",
    ]);
    expect(visiblePresets.map((preset) => preset.comparisonBefore?.split("/").pop())).toEqual([
      "before.webp", "before-5364.webp", "before-5364.webp", "before.webp", "before-5364.webp", "before.webp",
    ]);
    expect(visiblePresets.every((preset) => preset.downloadUrl)).toBe(true);
    expect(new Set(visiblePresets.map((preset) => preset.image)).size).toBe(6);
  });
});
