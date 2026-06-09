import { test, expect } from "@playwright/test";

test("Verify Salesforce Login Page", async ({ page }) => {
  test.setTimeout(120_000);

  await page.goto("https://venizumglobal-dev-ed.develop.my.salesforce.com");
  await page.getByLabel("username").fill("gurumoorthi.m@global.com");
  await page.getByLabel("password").fill("Verbis@2026");
  await page.getByRole("button", { name: "Log In" }).click();

  const verificationCode = page.getByLabel("Verification Code");
  const firstStep = await Promise.race([
    page.waitForURL(/lightning/, { timeout: 90_000 }).then(() => "logged-in"),
    verificationCode.waitFor({ state: "visible", timeout: 90_000 }).then(() => "verification"),
  ]);

  if (firstStep === "verification") {
    const code = process.env.SALESFORCE_VERIFICATION_CODE;

    if (!code) {
      throw new Error(
        "Salesforce is asking for an emailed verification code. Run the test again with SALESFORCE_VERIFICATION_CODE set to the code from your email."
      );
    }

    await verificationCode.fill(code);
    await page.getByRole("button", { name: "Verify" }).click();
    await page.waitForURL(/lightning/, { timeout: 90_000 });
  }

  await expect(page).toHaveURL(/lightning/);
  await page.context().storageState({ path: "auth.json" });
});
