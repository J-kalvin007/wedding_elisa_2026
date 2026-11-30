import "./_env";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";

async function main() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const targetUrl = `${baseUrl}/affiche`;

  console.log(`Rendu de l'affiche depuis ${targetUrl}...`);
  const privateDir = path.join(process.cwd(), "private");
  await mkdir(privateDir, { recursive: true });

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: 1080, height: 1350 },
      deviceScaleFactor: 2,
    });

    await page.goto(targetUrl, { waitUntil: "networkidle" });

    const pdfPath = path.join(privateDir, "invitation.pdf");
    await page.pdf({
      path: pdfPath,
      width: "148mm",
      height: "210mm",
      printBackground: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
    });
    console.log(`✓ PDF généré : ${pdfPath}`);

    const brandDir = path.join(process.cwd(), "public", "brand");
    await mkdir(brandDir, { recursive: true });
    const pngPath = path.join(brandDir, "affiche-1080x1350.png");
    await page.screenshot({ path: pngPath });
    console.log(`✓ PNG généré : ${pngPath}`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
