import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";

async function main() {
  console.log("Rendu de l'affiche et génération du PDF officiel haute joaillerie...");

  const photoPath = path.join(process.cwd(), "public", "photos", "couple-soiree.jpg");
  const photoBase64 = fs.readFileSync(photoPath).toString("base64");
  const photoUri = `data:image/jpeg;base64,${photoBase64}`;

  const fontLightBase64 = fs.readFileSync(path.join(process.cwd(), "public", "fonts", "Poppins-Light.woff2")).toString("base64");
  const fontRegularBase64 = fs.readFileSync(path.join(process.cwd(), "public", "fonts", "Poppins-Regular.woff2")).toString("base64");
  const fontMediumBase64 = fs.readFileSync(path.join(process.cwd(), "public", "fonts", "Poppins-Medium.woff2")).toString("base64");
  const fontSemiBoldBase64 = fs.readFileSync(path.join(process.cwd(), "public", "fonts", "Poppins-SemiBold.woff2")).toString("base64");

  const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<style>
@font-face { font-family: 'Poppins'; font-weight: 300; src: url('data:font/woff2;base64,${fontLightBase64}') format('woff2'); }
@font-face { font-family: 'Poppins'; font-weight: 400; src: url('data:font/woff2;base64,${fontRegularBase64}') format('woff2'); }
@font-face { font-family: 'Poppins'; font-weight: 500; src: url('data:font/woff2;base64,${fontMediumBase64}') format('woff2'); }
@font-face { font-family: 'Poppins'; font-weight: 600; src: url('data:font/woff2;base64,${fontSemiBoldBase64}') format('woff2'); }

* { box-sizing: border-box; margin: 0; padding: 0; }
html, body {
  width: 1080px;
  height: 1528px;
  background-color: #0E1528;
  font-family: 'Poppins', sans-serif;
  color: #F6F1E7;
  overflow: hidden;
  -webkit-font-smoothing: antialiased;
}
.poster {
  position: relative;
  width: 1080px;
  height: 1528px;
  background-color: #0E1528;
  overflow: hidden;
}
.bg-photo {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: url('${photoUri}');
  background-size: cover;
  background-position: center 22%;
  filter: contrast(1.06) brightness(0.96) saturate(1.05);
}
.overlay-gradient {
  position: absolute; inset: 0;
  background: linear-gradient(
    180deg,
    rgba(14, 21, 40, 0.90) 0%,
    rgba(14, 21, 40, 0.60) 18%,
    rgba(14, 21, 40, 0.25) 38%,
    rgba(14, 21, 40, 0.40) 52%,
    rgba(14, 21, 40, 0.88) 72%,
    rgba(14, 21, 40, 0.98) 88%,
    #0E1528 100%
  );
}
.outer-border { position: absolute; inset: 32px; border: 1.5px solid #D4BC8E; pointer-events: none; }
.inner-border { position: absolute; inset: 44px; border: 1px solid rgba(212, 188, 142, 0.4); pointer-events: none; }
.corner { position: absolute; width: 24px; height: 24px; }
.corner-tl { top: 38px; left: 38px; }
.corner-tr { top: 38px; right: 38px; }
.corner-bl { bottom: 38px; left: 38px; }
.corner-br { bottom: 38px; right: 38px; }

.content {
  position: relative; z-index: 10; height: 100%;
  display: flex; flex-direction: column; align-items: center; justify-content: space-between;
  padding: 68px 72px 64px; text-align: center;
}
.header { display: flex; flex-direction: column; align-items: center; }
.monogram-badge {
  display: inline-flex; align-items: center; justify-content: center;
  width: 72px; height: 72px; border: 1.5px solid #D4BC8E; border-radius: 50%;
  background: radial-gradient(circle, rgba(212, 188, 142, 0.22) 0%, rgba(14, 21, 40, 0.6) 80%);
  box-shadow: 0 0 24px rgba(212, 188, 142, 0.25); margin-bottom: 18px;
}
.monogram-letters { font-size: 26px; font-weight: 300; letter-spacing: 4px; color: #F6F1E7; padding-left: 4px; }
.celebration-type { font-size: 14px; font-weight: 500; letter-spacing: 7px; text-transform: uppercase; color: #D4BC8E; margin-bottom: 8px; }
.gold-divider { display: flex; align-items: center; gap: 14px; margin-top: 4px; }
.gold-line { width: 48px; height: 1px; background: linear-gradient(90deg, transparent, #D4BC8E, transparent); }
.gold-diamond { width: 6px; height: 6px; background-color: #D4BC8E; transform: rotate(45deg); }

.announcement { margin-top: 18px; }
.announcement .families-label { font-size: 13px; font-weight: 400; letter-spacing: 4px; text-transform: uppercase; color: #D4BC8E; }
.announcement .families-names { font-size: 18px; font-weight: 500; letter-spacing: 4px; text-transform: uppercase; color: #FFFFFF; margin-top: 4px; }
.announcement .invitation-lead { font-size: 14px; font-weight: 300; line-height: 1.6; color: #E6DDCB; margin-top: 6px; max-width: 640px; }

.couple-hero { margin-top: auto; margin-bottom: 24px; display: flex; flex-direction: column; align-items: center; }
.couple-names { display: flex; flex-direction: column; align-items: center; }
.name-elisabeth { font-size: 78px; font-weight: 300; letter-spacing: 6px; line-height: 1; color: #FFFFFF; text-shadow: 0 4px 30px rgba(0, 0, 0, 0.7); }
.ampersand { font-size: 44px; font-weight: 300; font-style: italic; color: #D4BC8E; margin: 4px 0; text-shadow: 0 2px 16px rgba(0, 0, 0, 0.8); }
.name-habib { font-size: 78px; font-weight: 300; letter-spacing: 6px; line-height: 1; color: #FFFFFF; text-shadow: 0 4px 30px rgba(0, 0, 0, 0.7); }
.verse { font-size: 13px; font-style: italic; font-weight: 300; color: #D4BC8E; margin-top: 14px; letter-spacing: 1px; }

.details-box {
  width: 100%; max-width: 934px; background: rgba(14, 21, 40, 0.82); backdrop-filter: blur(8px);
  border: 1px solid rgba(212, 188, 142, 0.65); box-shadow: 0 12px 40px rgba(0, 0, 0, 0.6), inset 0 0 30px rgba(212, 188, 142, 0.08);
  padding: 24px 32px; border-radius: 4px; margin-bottom: 20px;
}
.details-grid { display: grid; grid-template-columns: 1.1fr auto 0.9fr auto 1.4fr; align-items: center; gap: 20px; }
.v-sep { width: 1px; height: 64px; background: linear-gradient(180deg, transparent, rgba(212, 188, 142, 0.5), transparent); }

.col-date { display: flex; flex-direction: column; align-items: center; }
.col-date .day-name { font-size: 12px; font-weight: 500; letter-spacing: 3px; text-transform: uppercase; color: #D4BC8E; }
.col-date .day-num { font-size: 46px; font-weight: 300; line-height: 1; color: #FFFFFF; margin: 2px 0; }
.col-date .month-year { font-size: 13px; font-weight: 500; letter-spacing: 3px; text-transform: uppercase; color: #E6DDCB; }

.col-time { display: flex; flex-direction: column; align-items: center; }
.col-time .time-val { font-size: 30px; font-weight: 300; color: #FFFFFF; }
.col-time .time-label { font-size: 11px; font-weight: 500; letter-spacing: 3px; text-transform: uppercase; color: #D4BC8E; margin-top: 4px; }

.col-venue { display: flex; flex-direction: column; align-items: flex-start; text-align: left; }
.col-venue .venue-title { font-size: 14px; font-weight: 600; color: #FFFFFF; line-height: 1.3; }
.col-venue .venue-address { font-size: 12px; font-weight: 300; line-height: 1.45; color: #E6DDCB; margin-top: 3px; }
.col-venue .venue-city { font-size: 11px; font-weight: 500; letter-spacing: 2px; text-transform: uppercase; color: #D4BC8E; margin-top: 4px; }

.footer { width: 100%; display: flex; flex-direction: column; align-items: center; gap: 8px; }
.footer-info { font-size: 12px; font-weight: 300; color: #D4BC8E; letter-spacing: 2px; text-transform: uppercase; }
.footer-rsvp { font-size: 12px; font-weight: 400; color: #E6DDCB; letter-spacing: 1px; }
.footer-url { font-size: 13px; font-weight: 500; letter-spacing: 2px; color: #FFFFFF; border-bottom: 1px solid #D4BC8E; padding-bottom: 2px; margin-top: 4px; }
</style>
</head>
<body>
<div class="poster">
  <div class="bg-photo"></div>
  <div class="overlay-gradient"></div>
  <div class="outer-border"></div>
  <div class="inner-border"></div>

  <svg class="corner corner-tl" viewBox="0 0 24 24" fill="none">
    <path d="M0 0 L24 0 M0 0 L0 24" stroke="#D4BC8E" stroke-width="1.5" />
    <circle cx="6" cy="6" r="2.5" fill="#D4BC8E" />
  </svg>
  <svg class="corner corner-tr" viewBox="0 0 24 24" fill="none">
    <path d="M24 0 L0 0 M24 0 L24 24" stroke="#D4BC8E" stroke-width="1.5" />
    <circle cx="18" cy="6" r="2.5" fill="#D4BC8E" />
  </svg>
  <svg class="corner corner-bl" viewBox="0 0 24 24" fill="none">
    <path d="M0 24 L24 24 M0 24 L0 0" stroke="#D4BC8E" stroke-width="1.5" />
    <circle cx="6" cy="18" r="2.5" fill="#D4BC8E" />
  </svg>
  <svg class="corner corner-br" viewBox="0 0 24 24" fill="none">
    <path d="M24 24 L0 24 M24 24 L24 0" stroke="#D4BC8E" stroke-width="1.5" />
    <circle cx="18" cy="18" r="2.5" fill="#D4BC8E" />
  </svg>

  <div class="content">
    <div class="header">
      <div class="monogram-badge"><span class="monogram-letters">E·H</span></div>
      <p class="celebration-type">Invitation Officielle · Mariage Religieux</p>
      <div class="gold-divider">
        <div class="gold-line"></div>
        <div class="gold-diamond"></div>
        <div class="gold-line"></div>
      </div>
      <div class="announcement">
        <p class="families-label">Les familles</p>
        <p class="families-names">KOKO &amp; TAKOUDJOU</p>
        <p class="invitation-lead">ont l'honneur et la joie de vous convier à la célébration du mariage de leurs enfants</p>
      </div>
    </div>

    <div class="couple-hero">
      <div class="couple-names">
        <h1 class="name-elisabeth">Élisabeth</h1>
        <span class="ampersand">&amp;</span>
        <h1 class="name-habib">Habib</h1>
      </div>
      <p class="verse">« Ce que Dieu a uni, que l'homme ne le sépare pas » — Matthieu 19:6</p>
    </div>

    <div class="details-box">
      <div class="details-grid">
        <div class="col-date">
          <span class="day-name">Samedi</span>
          <span class="day-num">19</span>
          <span class="month-year">Décembre 2026</span>
        </div>
        <div class="v-sep"></div>
        <div class="col-time">
          <span class="time-val">10 h 00</span>
          <span class="time-label">Précises</span>
        </div>
        <div class="v-sep"></div>
        <div class="col-venue">
          <span class="venue-title">Église Rencontre Prophétique Internationale</span>
          <span class="venue-address">Carrefour Limousine d'Avédji (dans le von de la station April)</span>
          <span class="venue-city">Lomé · Togo</span>
        </div>
      </div>
    </div>

    <div class="footer">
      <p class="footer-info">Dress Code : Nuances d'Ivoire, Champagne &amp; Nuit de Lomé</p>
      <p class="footer-rsvp">Prière de confirmer votre présence avant le 1er Décembre 2026</p>
      <p class="footer-url">elisabeth-habib-2026.com</p>
    </div>
  </div>
</div>
</body>
</html>`;

  const browser = await chromium.launch({ channel: "msedge" });
  try {
    const page = await browser.newPage({
      viewport: { width: 1080, height: 1528 },
      deviceScaleFactor: 2,
    });

    await page.setContent(html, { waitUntil: "networkidle" });

    const privateDir = path.join(process.cwd(), "private");
    if (!fs.existsSync(privateDir)) fs.mkdirSync(privateDir, { recursive: true });

    const pdfPath = path.join(privateDir, "invitation.pdf");
    await page.pdf({
      path: pdfPath,
      width: "148mm",
      height: "210mm",
      printBackground: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
    });
    console.log(`✓ PDF officiel généré avec succès (${(fs.statSync(pdfPath).size / 1024).toFixed(1)} KB) : ${pdfPath}`);

    const brandDir = path.join(process.cwd(), "public", "brand");
    if (!fs.existsSync(brandDir)) fs.mkdirSync(brandDir, { recursive: true });

    const pngPath = path.join(brandDir, "affiche-1080x1350.png");
    await page.screenshot({ path: pngPath });
    console.log(`✓ PNG haute fidélité généré avec succès (${(fs.statSync(pngPath).size / 1024).toFixed(1)} KB) : ${pngPath}`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("Erreur de génération :", err);
  process.exit(1);
});
