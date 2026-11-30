import { describe, expect, it } from "vitest";
import { getCaseMedia, getWorkMedia, hasCv, hasPortrait } from "./assets";

describe("assets discovery", () => {
  it("discovers real media when files exist and stays empty otherwise", () => {
    const dys = getWorkMedia("dys-importadora");
    expect(dys.length).toBeGreaterThan(0);
    expect(getWorkMedia("mainshop")).toEqual([]);
  });

  it("dedupes flat legacy twins and splits primary vs gallery", () => {
    const { primary, gallery } = getCaseMedia("dys-importadora");
    expect(primary).not.toBeNull();
    const srcs = [primary!.src, ...gallery.map((g) => g.src)];
    expect(new Set(srcs).size).toBe(srcs.length);
    expect(gallery.every((g) => g.src !== primary!.src)).toBe(true);
  });

  it("reports CV/portrait absence without failing", () => {
    expect(typeof hasCv()).toBe("boolean");
    expect(typeof hasPortrait()).toBe("boolean");
  });
});
