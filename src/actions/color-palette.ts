"use server";

import { writeFile } from "node:fs/promises";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import {
  isColorPaletteId,
  type ColorPaletteId,
} from "@/lib/color-palettes";

const PALETTE_FILE = path.join(
  process.cwd(),
  "src/data/active-color-palette.json",
);

export async function updateColorPalette(paletteId: ColorPaletteId) {
  const session = await auth();
  if (!session?.user) {
    return { success: false as const, error: "Unauthorized" };
  }

  if (!isColorPaletteId(paletteId)) {
    return { success: false as const, error: "Invalid color palette" };
  }

  try {
    await writeFile(
      PALETTE_FILE,
      `${JSON.stringify({ id: paletteId }, null, 2)}\n`,
      "utf8",
    );
  } catch {
    return {
      success: false as const,
      error: "Could not save the palette locally.",
    };
  }

  revalidatePath("/", "layout");
  revalidatePath("/admin/settings");

  return { success: true as const, paletteId };
}
