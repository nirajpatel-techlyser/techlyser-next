import assert from "node:assert/strict";
import { test } from "node:test";
import {
  COLOR_PALETTES,
  getColorPalette,
  isColorPaletteId,
} from "./color-palettes";

test("teal-cream palette maps white, black, and orange", () => {
  const palette = getColorPalette("teal-cream");
  assert.equal(palette.colors.cream, "#F3EBDD");
  assert.equal(palette.colors.ink, "#013230");
  assert.equal(palette.colors.primary, "#FF6A1F");
  assert.ok(palette.logos.onDark.includes("teal-cream"));
  assert.ok(palette.logos.onLight.includes("teal-cream"));
  assert.ok(palette.kitZip);
});

test("classic palette keeps the original assets", () => {
  const palette = getColorPalette("classic");
  assert.equal(palette.logos.onDark, "/images/TEXHLYSER_white_Logo.svg");
  assert.equal(palette.colors.primary, "#FB2C36");
});

test("unknown palette ids fall back to classic", () => {
  assert.equal(getColorPalette("nope").id, "classic");
  assert.equal(isColorPaletteId("teal-cream"), true);
  assert.equal(isColorPaletteId("neon"), false);
  assert.equal(COLOR_PALETTES.length >= 2, true);
});
