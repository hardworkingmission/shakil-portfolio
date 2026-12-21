import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("desktop navigation, keyboard entry and theme persistence", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const nav = page.getByRole("navigation", { name: "Primary", exact: true });
  await nav.getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/#about$/);
  await expect(nav.getByRole("link", { name: "About" })).toHaveAttribute(
    "aria-current",
    "location",
  );
  await page
    .getByRole("button", { name: "Toggle light and dark theme" })
    .click();
  await expect(page.locator("html")).toHaveClass("light");
  await page.reload();
  await expect(page.locator("html")).toHaveClass("light");
});

test("mobile menu uses keyboard dismissal and route links", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open navigation" });
  await trigger.click();
  await expect(
    page.getByRole("dialog", { name: "Site navigation" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page
    .getByRole("dialog")
    .getByRole("link", { name: "Services" })
    .click();
  await expect(page).toHaveURL(/#services$/);
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("project filters and case-study route", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: "Backend" }).click();
  await expect(page.getByRole("status")).toHaveText("2 projects");
  await page.getByLabel("Technology").selectOption("RabbitMQ");
  await expect(page.getByRole("status")).toHaveText("1 project");
  await page.getByLabel("Search projects").fill("missing project");
  await expect(page.getByText("No matching projects")).toBeVisible();
  await page.getByRole("button", { name: "Reset filters" }).click();
  await expect(page.getByRole("status")).toHaveText("5 projects");
  await page
    .getByRole("link", { name: "View Case Study for GrammarFlow" })
    .click();
  await expect(
    page.getByRole("heading", { name: "GrammarFlow", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("navigation", { name: "On this page" })
    .getByRole("link", { name: "Architecture diagram" })
    .click();
  await expect(page).toHaveURL(/#diagram$/);
  await expect(page.getByText("Representative Architecture")).toBeVisible();
  await expect(page.locator("#verified-outcomes")).toHaveText(
    "Verified outcomes",
  );
});

test("blog drafts stay private and unknown routes return 404", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Primary", exact: true })
    .getByRole("link", { name: "Blog" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Articles are in preparation" }),
  ).toBeVisible();
  for (const route of [
    "/blog/oauth-vs-oidc",
    "/projects/missing",
    "/missing",
  ]) {
    expect((await page.goto(route))?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: "Page Not Found" }),
    ).toBeVisible();
  }
});

test("downloads the public résumé and handles contact validation without credentials", async ({
  page,
}) => {
  await page.goto("/resume");
  const pending = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download Résumé" }).last().click();
  expect((await pending).suggestedFilename()).toBe("shakil-shaikh-resume.pdf");
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.getByLabel("Name")).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByLabel("Name")).toBeFocused();
  await page.getByLabel("Name").fill("Test Sender");
  await page.getByLabel("Email").fill("test@example.com");
  await page.getByLabel("Subject").fill("Local verification");
  await page.getByLabel("Opportunity type").selectOption("General enquiry");
  await page
    .getByLabel("Message")
    .fill("This is an automated local verification message.");
  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.getByRole("status")).toContainText(
    "Email delivery is unavailable",
  );
});

test("audits core pages in both themes", async ({ page }) => {
  for (const theme of ["dark", "light"]) {
    await page.goto("/");
    await page.evaluate((value) => localStorage.setItem("theme", value), theme);
    for (const route of [
      "/",
      "/projects/enterprise-identity",
      "/contact",
      "/blog",
      "/resume",
    ]) {
      await page.goto(route);
      await expect(page.locator("html")).toHaveClass(theme);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(violations, `${theme} ${route}`).toEqual([]);
    }
  }
});

for (const width of [320, 390, 768, 1024, 1280, 1440, 1920]) {
  test(`responsive layout at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "/",
      "/about",
      "/projects",
      "/projects/enterprise-identity",
      "/blog",
      "/resume",
      "/contact",
      "/privacy",
    ]) {
      await page.goto(route);
      const docWidth = await page.evaluate(
        () => document.documentElement.scrollWidth,
      );
      expect(docWidth, route).toBeLessThanOrEqual(width);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      if (route === "/" && [390, 768, 1440].includes(width)) {
        await page.screenshot({
          path: testInfo.outputPath(`hybrid-${width}-dark.png`),
          fullPage: true,
        });
        await page
          .getByRole("button", { name: "Toggle light and dark theme" })
          .click();
        await expect(page.locator("html")).toHaveClass("light");
        await page.screenshot({
          path: testInfo.outputPath(`hybrid-${width}-light.png`),
          fullPage: true,
        });
      }
    }
  });
}
