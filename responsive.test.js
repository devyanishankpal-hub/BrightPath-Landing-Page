import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";

describe("BrightPath responsive layout", () => {
  const css = readFileSync(new URL("../src/style.css", import.meta.url), "utf8");
  const html = readFileSync(new URL("../index-day3.html", import.meta.url), "utf8");

  it("includes a mobile breakpoint", () => {
    expect(css).toContain("@media (max-width: 560px)");
  });

  it("includes a tablet breakpoint", () => {
    expect(css).toContain("@media (max-width: 800px)");
  });

  it("sets the mobile viewport", () => {
    expect(html).toContain('name="viewport"');
  });

  it("includes touch-friendly navigation controls", () => {
    expect(css).toContain("min-height: 44px");
  });
});
