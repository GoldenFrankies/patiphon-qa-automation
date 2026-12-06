// @ts-check
const { test, expect } = require("@playwright/test");

test.describe("Asset Management Demo — Passcode Auth, RBAC & Guardrail QA", () => {
  const LOGIN_URL = "/demos/asset-management/index.html#/login";

  test("TC-ASSET-01: Submit button stays disabled until email and full 6-digit passcode are entered (Negative Test)", async ({
    page,
  }) => {
    await page.goto(LOGIN_URL, { waitUntil: "domcontentloaded" });

    const submitBtn = page.locator('form button[type="submit"]');
    await expect(submitBtn).toBeDisabled();

    await page.locator('input[type="email"]').fill("admin@organization.go.th");
    // Enter only 3 digits on the keypad
    const keyOne = page.locator(".keypad-btn.number-btn", { hasText: "1" });
    await keyOne.click();
    await keyOne.click();
    await keyOne.click();

    await expect(submitBtn).toBeDisabled();
  });

  test("TC-ASSET-02: Admin quick-login enters Dashboard and persists session (BUG-002 Regression)", async ({
    page,
  }) => {
    await page.goto(LOGIN_URL, { waitUntil: "domcontentloaded" });

    const adminQuickBtn = page.getByRole("button", { name: /111111/ });
    await expect(adminQuickBtn).toBeVisible();
    await adminQuickBtn.click();

    const submitBtn = page.locator('form button[type="submit"]');
    await expect(submitBtn).toBeEnabled();
    await submitBtn.click();

    await expect(page).toHaveURL(/#\/dashboard/i);
    await page.waitForTimeout(800);
    // Ensure session does NOT silently reset after mount
    await expect(page).toHaveURL(/#\/dashboard/i);
  });

  test("TC-ASSET-03: Employee quick-login enters Dashboard directly, not /maintenance (BUG-001 Regression)", async ({
    page,
  }) => {
    await page.goto(LOGIN_URL, { waitUntil: "domcontentloaded" });

    const empQuickBtn = page.getByRole("button", { name: /333333/ });
    await expect(empQuickBtn).toBeVisible();
    await empQuickBtn.click();

    const submitBtn = page.locator('form button[type="submit"]');
    await expect(submitBtn).toBeEnabled();
    await submitBtn.click();

    await expect(page).toHaveURL(/#\/dashboard/i);
    await expect(page).not.toHaveURL(/maintenance/i);
  });

  test("TC-ASSET-04: Content guardrail — zero repair/helpdesk/technician wording in UI", async ({
    page,
  }) => {
    await page.goto(LOGIN_URL, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: /111111/ }).click();
    await page.locator('form button[type="submit"]').click();
    await expect(page).toHaveURL(/#\/dashboard/i);
    await expect(page.locator("main")).toBeVisible();

    const bodyText = await page.locator("body").innerText();
    expect(bodyText).not.toMatch(/แจ้งซ่อม|ช่างซ่อม|IT Help Desk|Technician|Repair/i);
  });

  test("TC-ASSET-05: Zero horizontal overflow on mobile across Dashboard, Assets, and Transfers (BUG-006 Regression)", async ({
    page,
  }) => {
    await page.goto(LOGIN_URL, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: /111111/ }).click();
    await page.locator('form button[type="submit"]').click();
    await expect(page).toHaveURL(/#\/dashboard/i);

    for (const route of ["#/dashboard", "#/assets", "#/transfers"]) {
      await page.goto(`/demos/asset-management/index.html${route}`, {
        waitUntil: "domcontentloaded",
      });
      await page.waitForTimeout(300);
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth - document.documentElement.clientWidth;
      });
      expect(overflow, `Overflow detected on ${route}`).toBeLessThanOrEqual(2);
    }
  });
});
