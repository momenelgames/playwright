import { test, expect } from "@playwright/test";
import { framPage } from "../pages/frams";
test("frames", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/nested_frames");
  const frame  = new framPage(page);
  await frame.framePage();
});
