import { chromium } from "@playwright/test";
import { mkdir, readFile } from "node:fs/promises";

const base = process.env.PORTFOLIO_LOCAL_URL || "http://127.0.0.1:3000";
const browser = await chromium.launch({
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE
    ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE }
    : {}),
});

try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  await mkdir("public/resume", { recursive: true });
  await mkdir("public/images", { recursive: true });
  const result = await page.goto(new URL("/resume", base).href);
  if (!result?.ok()) throw new Error("The résumé page failed to load.");
  await page
    .getByRole("heading", { name: "Professional Experience" })
    .waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: "public/resume/shakil-shaikh-resume.pdf",
    format: "A4",
    tagged: true,
    margin: { top: "14mm", right: "14mm", bottom: "14mm", left: "14mm" },
  });

  const portrait = (await readFile("public/images/portrait.webp")).toString(
    "base64",
  );
  await page.goto("about:blank");
  await page.setContent(`<meta charset="utf-8"><style>
    *{box-sizing:border-box} body{margin:0;background:#0b1120;color:#f8fafc;font-family:Arial,sans-serif}
    main{height:630px;display:grid;grid-template-columns:1.5fr 1fr;align-items:center;gap:60px;padding:70px}
    p{color:#94a3b8;font-size:24px} h1{font-size:74px;margin:.2em 0;letter-spacing:-3px}
    strong{font-size:30px} span{color:#60a5fa}
    img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:16px;border:1px solid #263449}
  </style><main><div><strong>SS<span>.</span></strong><h1>Shakil Shaikh</h1><strong>Full Stack Software Engineer</strong><p>Backend Engineering · IAM &amp; CIAM</p></div><img src="data:image/webp;base64,${portrait}" alt=""></main>`);
  await page.screenshot({ path: "public/images/social-card.png" });
} finally {
  await browser.close();
}
