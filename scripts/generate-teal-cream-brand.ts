/**
 * Recolor Techlyser logos to the Teal Cream palette and write a downloadable kit.
 *
 * Mapping:
 *   transparent → transparent
 *   white → cream #F3EBDD
 *   black/gray → deep teal #013230
 *   orange/red → orange #FF6A1F
 */
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const CREAM = "#F3EBDD";
const TEAL = "#013230";
const ORANGE = "#FF6A1F";

const ROOT = process.cwd();
const SRC_COLOR = path.join(ROOT, "public/images/TEXHLYSER_Logo.svg");
const SRC_WHITE = path.join(ROOT, "public/images/TEXHLYSER_white_Logo.svg");

const PUBLIC_DIR = path.join(ROOT, "public/images/brand/teal-cream");
const KIT_DIR = path.join(ROOT, "brand-kits/teal-cream");
const ZIP_PATH = path.join(
  ROOT,
  "public/brand-kits/techlyser-teal-cream-logos.zip",
);

const FULL_VIEWBOX = { width: 21000, height: 5080 };

function recolorFullLogo(svg: string, wordmark: "teal" | "cream") {
  const wordmarkFill = wordmark === "teal" ? TEAL : CREAM;

  return svg
    .replace(/stop-color:#FF6600/gi, `stop-color:${ORANGE}`)
    .replace(/stop-color:red/gi, `stop-color:${ORANGE}`)
    .replace(/#FF6600/gi, ORANGE)
    .replace(/#333333/gi, wordmarkFill)
    .replace(/#4D4D4D/gi, wordmarkFill)
    .replace(/#FEFEFE/gi, CREAM)
    .replace(/fill:white/gi, `fill:${CREAM}`)
    .replace(/fill="white"/gi, `fill="${CREAM}"`);
}

function extractPath(svg: string, className: string) {
  const match = svg.match(
    new RegExp(`<path class="${className}" d="([^"]+)"`),
  );
  if (!match?.[1]) {
    throw new Error(`Could not find path ${className}`);
  }
  return match[1];
}

function iconSvg(source: string) {
  const shield = extractPath(source, "fil0");
  const tee = extractPath(source, "fil1");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="2100 -800 7200 7200" width="512" height="512">
  <defs>
    <linearGradient id="mark" gradientUnits="userSpaceOnUse" x1="6930.64" y1="884.01" x2="3342.16" y2="4859.07">
      <stop offset="0" stop-color="${ORANGE}"/>
      <stop offset="1" stop-color="${ORANGE}"/>
    </linearGradient>
  </defs>
  <path fill="url(#mark)" d="${shield}"/>
  <path fill="${CREAM}" fill-rule="nonzero" d="${tee}"/>
</svg>
`;
}

function withSolidBackground(svg: string, background: string) {
  return svg.replace(
    /<svg([^>]*)>/,
    `<svg$1><rect x="0" y="0" width="${FULL_VIEWBOX.width}" height="${FULL_VIEWBOX.height}" fill="${background}"/>`,
  );
}

function hexToRgb(hex: string) {
  const value = hex.replace("#", "");
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16),
    alpha: 1,
  };
}

async function renderPng(svg: string, width: number, height: number) {
  return sharp(Buffer.from(svg), { density: 300 })
    .resize(width, height, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();
}

async function onCanvas(
  png: Buffer,
  width: number,
  height: number,
  color: string,
  padRatio = 0.12,
) {
  const innerW = Math.round(width * (1 - padRatio * 2));
  const innerH = Math.round(height * (1 - padRatio * 2));
  const resized = await sharp(png)
    .resize(innerW, innerH, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  return sharp({
    create: {
      width,
      height,
      channels: 4,
      background: hexToRgb(color),
    },
  })
    .composite([{ input: resized, gravity: "center" }])
    .png()
    .toBuffer();
}

function pngToIco(images: { png: Buffer; size: number }[]) {
  const count = images.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(count, 4);

  const entries = Buffer.alloc(16 * count);
  const payloads: Buffer[] = [];
  let offset = 6 + 16 * count;

  images.forEach((image, index) => {
    const entry = entries.subarray(index * 16, index * 16 + 16);
    entry.writeUInt8(image.size >= 256 ? 0 : image.size, 0);
    entry.writeUInt8(image.size >= 256 ? 0 : image.size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(image.png.length, 8);
    entry.writeUInt32LE(offset, 12);
    payloads.push(image.png);
    offset += image.png.length;
  });

  return Buffer.concat([header, entries, ...payloads]);
}

async function emptyDir(dir: string) {
  if (existsSync(dir)) await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });
}

async function write(rel: string, data: string | Buffer) {
  const full = path.join(KIT_DIR, rel);
  await mkdir(path.dirname(full), { recursive: true });
  await writeFile(full, data);
}

async function main() {
  const colorSvg = await readFile(SRC_COLOR, "utf8");
  const whiteSvg = await readFile(SRC_WHITE, "utf8");

  const logoOnLight = recolorFullLogo(colorSvg, "teal");
  const logoOnDark = recolorFullLogo(whiteSvg, "cream");
  const icon = iconSvg(whiteSvg);
  const logoOnCreamSvg = withSolidBackground(logoOnLight, CREAM);
  const logoOnTealSvg = withSolidBackground(logoOnDark, TEAL);

  await emptyDir(PUBLIC_DIR);
  await emptyDir(KIT_DIR);
  await mkdir(path.dirname(ZIP_PATH), { recursive: true });

  await writeFile(path.join(PUBLIC_DIR, "logo-on-light.svg"), logoOnLight);
  await writeFile(path.join(PUBLIC_DIR, "logo-on-dark.svg"), logoOnDark);
  await writeFile(path.join(PUBLIC_DIR, "icon.svg"), icon);

  await write("svg/logo-full-teal-wordmark.svg", logoOnLight);
  await write("svg/logo-full-cream-wordmark.svg", logoOnDark);
  await write("svg/icon.svg", icon);
  await write("svg/logo-on-cream.svg", logoOnCreamSvg);
  await write("svg/logo-on-teal.svg", logoOnTealSvg);

  const fullTealPng = await renderPng(logoOnLight, 2100, 508);
  const fullCreamPng = await renderPng(logoOnDark, 2100, 508);
  const icon512 = await renderPng(icon, 512, 512);
  const icon192 = await renderPng(icon, 192, 192);
  const icon180 = await renderPng(icon, 180, 180);
  const icon64 = await renderPng(icon, 64, 64);
  const icon50 = await renderPng(icon, 50, 50);
  const icon32 = await renderPng(icon, 32, 32);
  const icon16 = await renderPng(icon, 16, 16);

  await write("png/logo-full-teal-wordmark.png", fullTealPng);
  await write("png/logo-full-cream-wordmark.png", fullCreamPng);
  await write("png/icon-512.png", icon512);
  await write("png/icon-192.png", icon192);
  await write("png/icon-180.png", icon180);
  await write("png/icon-64.png", icon64);
  await write("png/icon-50.png", icon50);
  await write("png/icon-32.png", icon32);
  await write("png/icon-16.png", icon16);

  const logoOnCream = await onCanvas(fullTealPng, 2400, 800, CREAM, 0.1);
  const logoOnTeal = await onCanvas(fullCreamPng, 2400, 800, TEAL, 0.1);
  const iconOnCream = await onCanvas(icon512, 512, 512, CREAM, 0.1);
  const iconOnTeal = await onCanvas(icon512, 512, 512, TEAL, 0.1);

  await write("backgrounds/logo-on-cream.png", logoOnCream);
  await write("backgrounds/logo-on-teal.png", logoOnTeal);
  await write("backgrounds/icon-on-cream.png", iconOnCream);
  await write("backgrounds/icon-on-teal.png", iconOnTeal);

  const ico = pngToIco([
    { png: icon16, size: 16 },
    { png: icon32, size: 32 },
    { png: icon50, size: 48 },
  ]);
  await write("favicon/favicon.ico", ico);
  await write("favicon/favicon-16.png", icon16);
  await write("favicon/favicon-32.png", icon32);
  await write("favicon/favicon-50.png", icon50);
  await write("favicon/apple-touch-180.png", icon180);

  await writeFile(path.join(PUBLIC_DIR, "favicon-50.png"), icon50);
  await writeFile(path.join(PUBLIC_DIR, "favicon-32.png"), icon32);
  await writeFile(path.join(PUBLIC_DIR, "apple-180.png"), icon180);
  await writeFile(path.join(PUBLIC_DIR, "icon-192.png"), icon192);
  await writeFile(path.join(PUBLIC_DIR, "icon-512.png"), icon512);
  await writeFile(path.join(PUBLIC_DIR, "favicon.ico"), ico);

  await write(
    "README.txt",
    `Techlyser Teal Cream brand kit
================================

Colors
  Cream       ${CREAM}   (replaces white)
  Deep Teal   ${TEAL}   (replaces black)
  Orange      ${ORANGE}   (replaces orange/red)
  Transparent backgrounds stay transparent.

Transparent
  svg/png/logo-full-teal-wordmark.*   Full logo, teal wordmark (use on cream/light)
  svg/png/logo-full-cream-wordmark.*  Full logo, cream wordmark (use on teal/dark)
  svg/png/icon.svg + png/icon-*.png   Mark only

On background
  backgrounds/logo-on-cream.png
  backgrounds/logo-on-teal.png
  backgrounds/icon-on-cream.png
  backgrounds/icon-on-teal.png

Favicon
  favicon/favicon.ico
  favicon/favicon-16.png
  favicon/favicon-32.png
  favicon/favicon-50.png
  favicon/apple-touch-180.png
`,
  );

  if (existsSync(ZIP_PATH)) await rm(ZIP_PATH, { force: true });
  execFileSync(
    "powershell.exe",
    [
      "-NoProfile",
      "-Command",
      `Compress-Archive -Path '${KIT_DIR}\\*' -DestinationPath '${ZIP_PATH}' -Force`,
    ],
    { stdio: "inherit" },
  );

  console.log(`Wrote kit to ${KIT_DIR}`);
  console.log(`Wrote zip to ${ZIP_PATH}`);
  console.log(`Wrote site assets to ${PUBLIC_DIR}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
