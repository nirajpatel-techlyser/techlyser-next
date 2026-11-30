import { existsSync } from "node:fs";

export type SuggestedMockupInput = {
  pageLabel: string;
  pageUrl: string;
  device: "desktop" | "mobile";
  businessName?: string | null;
  websiteHost?: string | null;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function windowsBrowserCandidates() {
  if (process.platform !== "win32") {
    return [process.env.PUPPETEER_EXECUTABLE_PATH, process.env.CHROME_PATH].filter(
      (p): p is string => Boolean(p),
    );
  }
  return [
    process.env.PUPPETEER_EXECUTABLE_PATH,
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  ].filter((p): p is string => Boolean(p && existsSync(p)));
}

async function loadPuppeteer(): Promise<typeof import("puppeteer") | null> {
  try {
    return await import(/* webpackIgnore: true */ "puppeteer");
  } catch {
    return null;
  }
}

async function launchBrowser(puppeteer: typeof import("puppeteer")) {
  const args = [
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-dev-shm-usage",
    "--font-render-hinting=none",
    "--hide-scrollbars",
  ];
  for (const executablePath of windowsBrowserCandidates()) {
    try {
      return await puppeteer.launch({ headless: true, executablePath, args });
    } catch {
      // try next
    }
  }
  try {
    return await puppeteer.launch({ headless: true, channel: "chrome", args });
  } catch {
    return puppeteer.launch({ headless: true, args });
  }
}

/** Polished illustrative redesign concept for the audited page. */
export function buildSuggestedMockupHtml(input: SuggestedMockupInput) {
  const brand = escapeHtml(input.businessName || input.websiteHost || "Your brand");
  const page = escapeHtml(input.pageLabel);
  const isMobile = input.device === "mobile";
  const width = isMobile ? 420 : 1280;
  const height = isMobile ? 780 : 720;

  const tips = [
    "Clearer hero hierarchy + primary CTA above the fold",
    "Trust signals (reviews, logos, proof) near conversion",
    "Tighter spacing, readable type, stronger contrast",
    "Mobile-first sticky CTA for contact / booking",
  ];

  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"/>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:${width}px;height:${height}px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;background:#f8fafc;color:#0f172a}
  .frame{width:100%;height:100%;display:flex;flex-direction:column;background:#fff}
  .badge{position:absolute;top:12px;right:12px;z-index:5;background:#ff5400;color:#fff;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:6px 10px;border-radius:999px;box-shadow:0 8px 20px rgba(255,84,0,.35)}
  .wrap{position:relative;flex:1;display:flex;flex-direction:column}
  header{display:flex;align-items:center;justify-content:space-between;padding:${isMobile ? "14px 16px" : "18px 36px"};border-bottom:1px solid #e2e8f0;background:#fff}
  .logo{font-weight:800;font-size:${isMobile ? "15px" : "18px"};color:#0b1220}
  .logo span{color:#ff5400}
  nav{display:${isMobile ? "none" : "flex"};gap:18px;font-size:13px;color:#475569}
  .cta-sm{background:#0b1220;color:#fff;border:0;border-radius:999px;padding:8px 14px;font-size:12px;font-weight:700}
  .hero{padding:${isMobile ? "28px 16px 18px" : "48px 36px 28px"};background:linear-gradient(135deg,#0b1220 0%,#1e293b 55%,#ff5400 160%);color:#fff;display:grid;grid-template-columns:${isMobile ? "1fr" : "1.2fr .8fr"};gap:${isMobile ? "16px" : "28px"};align-items:center}
  .eyebrow{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#fdba74;font-weight:700;margin-bottom:10px}
  h1{font-size:${isMobile ? "26px" : "40px"};line-height:1.15;margin-bottom:12px}
  .lead{font-size:${isMobile ? "13px" : "15px"};color:#cbd5e1;max-width:520px;line-height:1.5}
  .actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
  .btn{border:0;border-radius:10px;padding:${isMobile ? "11px 14px" : "12px 18px"};font-weight:700;font-size:13px;cursor:default}
  .btn-primary{background:#ff5400;color:#fff}
  .btn-secondary{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.35)}
  .hero-card{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);border-radius:16px;padding:16px;backdrop-filter:blur(6px)}
  .hero-card .row{height:10px;border-radius:6px;background:rgba(255,255,255,.18);margin-bottom:8px}
  .hero-card .row.w60{width:60%} .hero-card .row.w80{width:80%} .hero-card .row.w40{width:40%}
  .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}
  .stat{background:rgba(255,255,255,.1);border-radius:10px;padding:10px;text-align:center}
  .stat b{display:block;font-size:16px;color:#fff} .stat span{font-size:10px;color:#fdba74}
  .section{padding:${isMobile ? "16px" : "22px 36px"};flex:1}
  .section h2{font-size:${isMobile ? "15px" : "18px"};margin-bottom:12px}
  .cards{display:grid;grid-template-columns:${isMobile ? "1fr" : "1fr 1fr 1fr"};gap:12px}
  .card{border:1px solid #e2e8f0;border-radius:14px;padding:14px;background:#fff;box-shadow:0 8px 24px rgba(15,23,42,.04)}
  .card .icon{width:28px;height:28px;border-radius:8px;background:#ffedd5;margin-bottom:10px}
  .card h3{font-size:13px;margin-bottom:6px} .card p{font-size:11px;color:#64748b;line-height:1.45}
  .tips{margin-top:14px;border:1px dashed #fdba74;background:#fff7ed;border-radius:12px;padding:12px 14px}
  .tips strong{display:block;color:#9a3412;font-size:11px;letter-spacing:.08em;text-transform:uppercase;margin-bottom:8px}
  .tips li{font-size:11px;color:#9a3412;margin-left:16px;margin-bottom:4px}
  footer{padding:10px 16px;border-top:1px solid #e2e8f0;font-size:10px;color:#64748b;display:flex;justify-content:space-between;background:#f8fafc}
</style></head>
<body>
  <div class="frame">
    <div class="wrap">
      <div class="badge">Suggested · ${page}</div>
      <header>
        <div class="logo">${brand.split(".")[0]}<span>.</span></div>
        <nav><span>Home</span><span>Services</span><span>About</span><span>Contact</span></nav>
        <button class="cta-sm">Get started</button>
      </header>
      <section class="hero">
        <div>
          <div class="eyebrow">Growth-focused redesign concept</div>
          <h1>Turn more visitors into enquiries on ${page}</h1>
          <p class="lead">Illustrative layout for ${brand}: clearer value proposition, stronger CTA path, and trust cues — not a live redesign of the current site.</p>
          <div class="actions">
            <button class="btn btn-primary">Primary CTA</button>
            <button class="btn btn-secondary">Secondary action</button>
          </div>
        </div>
        <div class="hero-card">
          <div class="row w80"></div>
          <div class="row w60"></div>
          <div class="row w40"></div>
          <div class="stats">
            <div class="stat"><b>+CTR</b><span>CTA clarity</span></div>
            <div class="stat"><b>+Trust</b><span>Proof near fold</span></div>
            <div class="stat"><b>+UX</b><span>Mobile path</span></div>
          </div>
        </div>
      </section>
      <section class="section">
        <h2>Content blocks visitors should see next</h2>
        <div class="cards">
          <div class="card"><div class="icon"></div><h3>Offer clarity</h3><p>Lead with outcomes, not jargon. One idea per section.</p></div>
          <div class="card"><div class="icon"></div><h3>Social proof</h3><p>Reviews, logos, or metrics beside the first CTA.</p></div>
          <div class="card"><div class="icon"></div><h3>Frictionless contact</h3><p>Short form / WhatsApp / call — visible without scrolling forever.</p></div>
        </div>
        <div class="tips">
          <strong>What this concept improves</strong>
          <ul>${tips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
        </div>
      </section>
      <footer>
        <span>Illustrative concept for audit report · Techlyser</span>
        <span>${escapeHtml(input.pageUrl.slice(0, 48))}</span>
      </footer>
    </div>
  </div>
</body></html>`;
}

export async function renderSuggestedMockupPng(
  input: SuggestedMockupInput,
): Promise<{ bytes: Uint8Array; mimeType: "image/png" } | null> {
  const puppeteer = await loadPuppeteer();
  if (!puppeteer) return null;

  const isMobile = input.device === "mobile";
  const width = isMobile ? 420 : 1280;
  const height = isMobile ? 780 : 720;
  const html = buildSuggestedMockupHtml(input);

  let browser: Awaited<ReturnType<typeof puppeteer.launch>> | null = null;
  try {
    browser = await launchBrowser(puppeteer);
    const page = await browser.newPage();
    await page.setViewport({ width, height, deviceScaleFactor: 1 });
    await page.emulateMediaType("screen");
    await page.setContent(html, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });
    await new Promise((r) => setTimeout(r, 250));
    const pngBytes = await page.screenshot({
      type: "png",
      clip: { x: 0, y: 0, width, height },
    });
    return { bytes: pngBytes, mimeType: "image/png" };
  } catch (err) {
    console.error("[suggested-mockup]", err);
    return null;
  } finally {
    if (browser) await browser.close().catch(() => undefined);
  }
}

/** Capture a live page screenshot for "actual" frames when thum.io fails. */
export async function capturePageScreenshotPng(
  pageUrl: string,
  device: "desktop" | "mobile",
): Promise<{ bytes: Uint8Array; mimeType: "image/png" } | null> {
  const puppeteer = await loadPuppeteer();
  if (!puppeteer) return null;

  const isMobile = device === "mobile";
  const width = isMobile ? 420 : 1400;
  const height = isMobile ? 820 : 900;

  let browser: Awaited<ReturnType<typeof puppeteer.launch>> | null = null;
  try {
    browser = await launchBrowser(puppeteer);
    const page = await browser.newPage();
    await page.setViewport({
      width,
      height,
      deviceScaleFactor: 1,
      isMobile,
      hasTouch: isMobile,
    });
    await page.emulateMediaType("screen");
    await page.goto(pageUrl, {
      waitUntil: "domcontentloaded",
      timeout: 35000,
    });
    await new Promise((r) => setTimeout(r, 1200));
    const pngBytes = await page.screenshot({
      type: "png",
      clip: { x: 0, y: 0, width, height },
    });
    return { bytes: pngBytes, mimeType: "image/png" };
  } catch (err) {
    console.error("[actual-screenshot]", err);
    return null;
  } finally {
    if (browser) await browser.close().catch(() => undefined);
  }
}
