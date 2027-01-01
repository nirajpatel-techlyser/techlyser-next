import { readFileSync } from "node:fs";
import path from "node:path";
import {
  DEFAULT_COLOR_PALETTE_ID,
  getColorPalette,
  isColorPaletteId,
  type ColorPalette,
  type ColorPaletteId,
} from "@/lib/color-palettes";

export function getActivePaletteId(): ColorPaletteId {
  try {
    const raw = readFileSync(
      path.join(process.cwd(), "src/data/active-color-palette.json"),
      "utf8",
    );
    const parsed = JSON.parse(raw) as { id?: string };
    if (parsed.id && isColorPaletteId(parsed.id)) return parsed.id;
  } catch {
    // Fall through to the code default when the file is missing.
  }
  return DEFAULT_COLOR_PALETTE_ID;
}

export function getActiveColorPalette(): ColorPalette {
  return getColorPalette(getActivePaletteId());
}
