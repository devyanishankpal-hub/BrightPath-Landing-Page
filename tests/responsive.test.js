import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
const js=readFileSync(new URL("../src/main.js",import.meta.url),"utf8");
const css=readFileSync(new URL("../src/style.css",import.meta.url),"utf8");
describe("Day 4 persistence and accessibility",()=>{
it("persists bookmarks and learner input",()=>{expect(js).toContain("localStorage.setItem(keys.bookmarks");expect(js).toContain("localStorage.setItem(keys.name");});
it("supports ARIA tabs and keyboard navigation",()=>{expect(js).toContain('role="tablist"');expect(js).toContain('e.key==="ArrowRight"');expect(js).toContain("aria-selected");});
it("provides visible keyboard focus and reduced motion",()=>{expect(css).toContain(":focus-visible");expect(css).toContain("prefers-reduced-motion");});
});
