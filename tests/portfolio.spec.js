// @ts-check
const { test, expect } = require("@playwright/test");

test.describe("Portfolio Website — Core UI, i18n, Modal & Mobile QA", () => {
  test("TC-PORT-01: Loads homepage with hero content, 3+ projects, and Smart Welfare as #1", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/Patiphon Aobtom/i);
    await expect(page.locator("#heroNamePrimary")).toContainText("ปฏิพล อบทม");
    await expect(page.locator("#heroRole")).toBeVisible();

    const projectCards = page.locator("#projectsGrid .project-card");
    await expect(projectCards).toHaveCount(4);
    await expect(projectCards.first()).toContainText("Smart Welfare");
  });

  test("TC-PORT-02: Switches language between TH and EN cleanly", async ({
    page,
  }) => {
    await page.goto("/");

    // Switch to EN
    await page.locator('.lang-btn[data-lang="en"]').click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("#ctaProjects")).toContainText(/View Projects|Projects/i);

    // Switch back to TH
    await page.locator('.lang-btn[data-lang="th"]').click();
    await expect(page.locator("html")).toHaveAttribute("lang", "th");
    await expect(page.locator("#ctaProjects")).toContainText("ดูผลงานทั้งหมด");
  });

  test("TC-PORT-03: Opens and closes Project Detail Modal with Live Demo link", async ({
    page,
  }) => {
    await page.goto("/");

    const firstCard = page.locator("#projectsGrid .project-card").first();
    await firstCard.scrollIntoViewIfNeeded();
    await firstCard.click();

    const modal = page.locator("#projectModal");
    await expect(modal).not.toHaveClass(/hidden/);
    await expect(page.locator("#modalTitle")).toContainText("Smart Welfare");
    await expect(page.locator("#modalLiveBtn")).toHaveAttribute(
      "href",
      /demos\/hospital-sports\/index\.html/
    );

    await page.locator("#modalCloseBtn").click();
    await expect(modal).toHaveClass(/hidden/);
  });

  test("TC-PORT-04: Reload stays at top of page (Regression check for BUG-004)", async ({
    page,
  }) => {
    await page.goto("/#contact");
    await page.waitForTimeout(400);

    await page.reload({ waitUntil: "load" });
    await page.waitForTimeout(300);

    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeLessThanOrEqual(5);
  });

  test("TC-PORT-05: No horizontal overflow and zero restricted wording across page", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Check horizontal overflow (critical for mobile BUG-003 regression)
    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth - document.documentElement.clientWidth;
    });
    expect(overflow).toBeLessThanOrEqual(2);

    // Content & compliance guardrail
    const bodyText = await page.locator("body").innerText();
    expect(bodyText).not.toMatch(/โรงพยาบาลสมุทรปราการ|SMPK|แจ้งซ่อม|ช่างซ่อม|IT Help Desk|สหกิจ/i);
  });
});
