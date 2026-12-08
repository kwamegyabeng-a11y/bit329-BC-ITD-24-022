import test from "node:test";
import assert from "node:assert/strict";

let theme;
try {
  theme = await import("../theme.js");
} catch {
  theme = {};
}

test("a saved theme wins over the operating system preference", () => {
  assert.equal(theme.resolveTheme?.("dark", "light"), "dark");
});

test("the operating system preference is used when no theme is saved", () => {
  assert.equal(theme.resolveTheme?.(null, "dark"), "dark");
});

test("an invalid saved value falls back to the operating system preference", () => {
  assert.equal(theme.resolveTheme?.("blue", "light"), "light");
});

test("the toggle switches between light and dark", () => {
  assert.equal(theme.toggleTheme?.("light"), "dark");
  assert.equal(theme.toggleTheme?.("dark"), "light");
});
