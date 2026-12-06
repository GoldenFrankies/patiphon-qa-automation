// @ts-check
const { test, expect } = require("@playwright/test");

test.describe("IT Requisition & Time-Log Demo — Validation & Workflows QA", () => {
  const LOGIN_URL = "/demos/it-requisition/index.html";

  test("TC-IT-01: Rejects empty and malformed email on login form (Negative Test)", async ({
    page,
  }) => {
    await page.goto(LOGIN_URL);

    await page.locator("#email").fill("");
    await page.locator("#password").fill("");
    await page.locator('#login-form button[type="submit"]').click();

    await expect(page.locator("#email-error")).toContainText("กรุณากรอกอีเมล");
    await expect(page.locator("#password-error")).toContainText("กรุณากรอกรหัสผ่าน");

    // Malformed email format
    await page.locator("#email").fill("not-an-email");
    await page.locator("#password").fill("123456");
    await page.locator('#login-form button[type="submit"]').click();

    await expect(page.locator("#email-error")).toContainText("รูปแบบอีเมลไม่ถูกต้อง");
  });

  test("TC-IT-02: Routes Admin and Employee emails to their respective dashboards", async ({
    page,
  }) => {
    // Admin login
    await page.goto(LOGIN_URL);
    await page.locator("#email").fill("admin@demo.co.th");
    await page.locator("#password").fill("123456");
    await page.locator('#login-form button[type="submit"]').click();
    await expect(page).toHaveURL(/dashboard-admin\.html/);

    // Employee login
    await page.goto(LOGIN_URL);
    await page.locator("#email").fill("staff@demo.co.th");
    await page.locator("#password").fill("123456");
    await page.locator('#login-form button[type="submit"]').click();
    await expect(page).toHaveURL(/dashboard-employee\.html/);
    await expect(page.locator(".role-badge")).toContainText("พนักงาน");
  });

  test("TC-IT-03: Employee can submit a valid work time-log entry", async ({
    page,
  }) => {
    await page.goto("/demos/it-requisition/time-log.html", {
      waitUntil: "domcontentloaded",
    });

    let dialogMessage = "";
    page.once("dialog", async (dialog) => {
      dialogMessage = dialog.message();
      await dialog.accept();
    });

    await page.locator("#log-date").fill("2026-12-06");
    await page.locator("#project").selectOption("main");
    await page.locator("#hours").fill("8");
    await page.locator("#note").fill("Automated QA verification entry");
    await page.locator('#time-log-form button[type="submit"]').click();

    expect(dialogMessage).toContain("บันทึกชั่วโมงทำงานเรียบร้อย");
    await expect(page.locator("#hours")).toHaveValue("");
  });

  test("TC-IT-04: Admin can approve a pending IT equipment requisition", async ({
    page,
  }) => {
    await page.goto("/demos/it-requisition/approve-requisition.html", {
      waitUntil: "domcontentloaded",
    });

    const firstRow = page.locator("#approval-table-body tr").first();
    await expect(firstRow).toContainText("รออนุมัติ");

    const approveBtn = firstRow.locator('[data-action="approve"]');
    await approveBtn.scrollIntoViewIfNeeded();
    await approveBtn.click();
    await expect(firstRow).toContainText("อนุมัติแล้ว");
  });
});
