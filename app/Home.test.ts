import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto("http://localhost:3000/");

  expect(page).toHaveTitle("Create Next App");

  await page.getByPlaceholder("Text Placeholder").fill("Hello, World!");
  await expect(page.getByTestId("text-output")).toHaveText("Hello, World!");
});
