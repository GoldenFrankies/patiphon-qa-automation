// @ts-check
const { test, expect } = require("@playwright/test");

test.describe("Smart Welfare Demo — Booking Flow, Role Switch & Auth QA", () => {
  const DEMO_URL = "/demos/hospital-sports/index.html";

  test("TC-SW-01: Auto-logins directly to Staff Dashboard with today's date (no login wall)", async ({
    page,
  }) => {
    await page.goto(DEMO_URL);

    await expect(page.locator("#app-screen")).toBeVisible();
    await expect(page.locator("#auth-screen")).toBeHidden();
    await expect(page.locator("#header-role-badge")).toContainText(/บุคลากร|Staff/i);

    // Verify date input is auto-populated to today and not hardcoded to a past/future fixed date
    await page.locator("#staff-tab-booking").click();
    const dateVal = await page.locator("#booking-date").inputValue();
    expect(dateVal).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(dateVal).not.toBe("2026-11-09");
  });

  test("TC-SW-02: Staff can navigate to Booking tab, select an available slot, and submit booking", async ({
    page,
  }) => {
    await page.goto(DEMO_URL);

    await page.locator("#staff-tab-booking").click();
    await expect(page.locator("#staff-view-booking")).toBeVisible();

    // Select an available time slot button
    const availableSlotBtn = page
      .locator("#timeslot-list button")
      .filter({ hasText: /ว่าง|เลือกจอง/i })
      .first();
    await expect(availableSlotBtn).toBeVisible();
    await availableSlotBtn.click();

    await expect(page.locator("#form-selected-summary")).not.toBeEmpty();

    // Submit booking and verify confirmation popup
    await page.locator("#btn-submit-booking").click();
    await expect(page.locator("#popup-overlay")).toBeVisible();
    await expect(page.locator("#popup-title")).not.toBeEmpty();
  });

  test("TC-SW-03: One-click role switcher toggles cleanly between Staff and Admin", async ({
    page,
  }) => {
    await page.goto(DEMO_URL);

    // Switch to Admin
    const switchBtn = page.locator("#btn-quick-switch-role");
    await expect(switchBtn).toContainText(/Admin/i);
    await switchBtn.click();

    await expect(page.locator("#admin-nav-tabs")).toBeVisible();
    await expect(page.locator("#staff-nav-tabs")).toBeHidden();
    await expect(switchBtn).toContainText(/บุคลากร/);

    // Switch back to Staff
    await switchBtn.click();
    await expect(page.locator("#staff-nav-tabs")).toBeVisible();
    await expect(page.locator("#admin-nav-tabs")).toBeHidden();
  });

  test("TC-SW-04: Logout returns to Auth screen and rejects invalid credentials (Negative Test)", async ({
    page,
  }) => {
    await page.goto(DEMO_URL);

    await page.getByRole("button", { name: "ออกจากระบบ" }).click();
    await expect(page.locator("#auth-screen")).toBeVisible();
    await expect(page.locator("#app-screen")).toBeHidden();

    // Enter invalid credentials
    await page.locator("#login-email").fill("wrong-user@welfare-demo.local");
    await page.locator("#login-password").fill("wrongpass");
    await page.locator('#login-form button[type="submit"]').click();

    await expect(page.locator("#auth-alert")).toBeVisible();
    await expect(page.locator("#app-screen")).toBeHidden();
  });

  test("TC-SW-05: Anonymization guardrail — zero hospital name leakage", async ({
    page,
  }) => {
    await page.goto(DEMO_URL);
    const bodyText = await page.locator("body").innerText();
    expect(bodyText).not.toMatch(/โรงพยาบาลสมุทรปราการ|SMPK|smpkhos/i);
  });
});
