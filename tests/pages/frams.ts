import { expect, Locator, Page } from "@playwright/test";

export class framPage {
  readonly page: Page;
  readonly bottomFrame: Locator;

  constructor(page: Page) {
    this.page = page;
    this.bottomFrame = page
      .frameLocator('[name="frame-bottom"]')
      .locator('body:has-text("BOTTOM")');
  }

  async framePage() {
    await expect(this.bottomFrame).toHaveText("BOTTOM");
    const topfram = this.page.frame("frame-top");
    const childFrames = topfram?.childFrames();
    const middleFrame = childFrames[1];
    const leftFrame = childFrames[0];
    const rightFrame = childFrames[2];
    await expect(middleFrame.locator("[id='content']")).toHaveText("MIDDLE");
    await expect(
      leftFrame.locator('//body[contains(text(),"LEFT")]'),
    ).toHaveText("LEFT");
    await expect(
      rightFrame.locator('//body[contains(text(),"RIGHT")]'),
    ).toHaveText("RIGHT");
  }
}
