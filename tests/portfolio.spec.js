import { test, expect } from "@playwright/test";

test.describe("QA Engineer portfolio", () => {
  test("shows the professional introduction", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Mihil Ekhankar/i })).toBeVisible();
    await expect(page.getByText(/4\+ years in QA/i)).toBeVisible();
  });

  test("navigates to the selected projects", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /Explore my work/i }).click();
    await expect(page).toHaveURL(/#projects$/);
    await expect(page.getByRole("heading", { name: /Projects that show/i })).toBeVisible();
    await expect(page.getByRole("heading", { name: "QAOpsPlaywright" })).toBeVisible();
  });

  test("links to the print-ready resume", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: /View resume/i })).toHaveAttribute("href", "/resume.html");
  });

  test("filters the sample QA cases by API area", async ({ page }) => {
    await page.goto("/#qa-lab");
    await page.getByRole("button", { name: "API", exact: true }).click();
    await expect(page.getByText("TC-003")).toBeVisible();
    await expect(page.getByText("TC-001")).toHaveCount(0);
  });

  test("searches the sample test suite", async ({ page }) => {
    await page.goto("/#qa-lab");
    await page.getByPlaceholder("Search test cases...").fill("required field");
    await expect(page.getByText("TC-003")).toBeVisible();
    await expect(page.getByText("TC-001")).toHaveCount(0);
  });

  test("labels the simulated outcome as a demo", async ({ page }) => {
    await page.goto("/#qa-lab");
    await page.getByRole("button", { name: /Run sample simulation/i }).click();
    await expect(page.getByText(/Sample simulation complete/i)).toBeVisible();
    await expect(page.getByText(/not a live test run/i)).toBeVisible();
    await expect(page.getByText("05 passed")).toBeVisible();
    await expect(page.getByText("01 failed")).toBeVisible();
  });
});
