export const COLOR_PALETTE_IDS = ["classic", "teal-cream"] as const;

export type ColorPaletteId = (typeof COLOR_PALETTE_IDS)[number];

export const DEFAULT_COLOR_PALETTE_ID: ColorPaletteId = "classic";

export type ColorPalette = {
  id: ColorPaletteId;
  name: string;
  description: string;
  colors: {
    cream: string;
    ink: string;
    primary: string;
    backgroundDark: string;
    backgroundLight: string;
  };
  logos: {
    onDark: string;
    onLight: string;
    icon: string;
    favicon: string;
    apple: string;
  };
  kitZip?: string;
};

export const COLOR_PALETTES: ColorPalette[] = [
  {
    id: "classic",
    name: "Classic",
    description: "Black, white, and the original orange-red mark.",
    colors: {
      cream: "#FFFFFF",
      ink: "#000000",
      primary: "#FB2C36",
      backgroundDark: "#000000",
      backgroundLight: "#FFFFFF",
    },
    logos: {
      onDark: "/images/TEXHLYSER_white_Logo.svg",
      onLight: "/images/TEXHLYSER_Logo.svg",
      icon: "/images/50x50_favicon_Icon.png",
      favicon: "/images/50x50_favicon_Icon.png",
      apple: "/images/50x50_favicon_Icon.png",
    },
  },
  {
    id: "teal-cream",
    name: "Teal Cream",
    description: "Deep teal, cream, and orange — the new Techlyser brand.",
    colors: {
      cream: "#F3EBDD",
      ink: "#013230",
      primary: "#FF6A1F",
      backgroundDark: "#013230",
      backgroundLight: "#F3EBDD",
    },
    logos: {
      onDark: "/images/brand/teal-cream/logo-on-dark.svg",
      onLight: "/images/brand/teal-cream/logo-on-light.svg",
      icon: "/images/brand/teal-cream/icon.svg",
      favicon: "/images/brand/teal-cream/favicon-50.png",
      apple: "/images/brand/teal-cream/apple-180.png",
    },
    kitZip: "/brand-kits/techlyser-teal-cream-logos.zip",
  },
];

const PALETTE_BY_ID = new Map(
  COLOR_PALETTES.map((palette) => [palette.id, palette]),
);

export function isColorPaletteId(value: string): value is ColorPaletteId {
  return COLOR_PALETTE_IDS.includes(value as ColorPaletteId);
}

export function getColorPalette(id: string | null | undefined): ColorPalette {
  if (id && isColorPaletteId(id)) {
    return PALETTE_BY_ID.get(id) ?? COLOR_PALETTES[0];
  }
  return PALETTE_BY_ID.get(DEFAULT_COLOR_PALETTE_ID) ?? COLOR_PALETTES[0];
}
