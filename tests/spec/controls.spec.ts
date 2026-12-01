import{test , expect}   from "@playwright/test";

test("controls" , async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/dynamic_controls")
    page.locator('[type="checkbox"]').check()
    await expect(page.locator("//button[normalize-space()='Remove']")).toBeEnabled()
    await page.locator("//button[normalize-space()='Remove']").click()
    await expect(page.locator("//button[normalize-space()='Remove']")).toBeDisabled()
    await expect(page.locator('[id="message"]')).toHaveText("It's gone!")
    await expect(page.locator("//button[normalize-space()='Add']")).toBeEnabled()
    await page.locator("//button[normalize-space()='Add']").click()
    await expect(page.locator("[id='message']")).toHaveText("It's back!")
})

test("enable disable" , async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/dynamic_controls")
    await expect(page.locator("//input[@type='text']")).toBeDisabled()
    await page.locator("//button[normalize-space()='Enable']").click()
    await expect(page.locator("//input[@type='text']")).toBeEnabled()
    await expect(page.locator('[id="message"]')).toHaveText("It's enabled!")
    page.locator("//button[normalize-space()='Disable']").click()
    await expect(page.locator('[id="message"]')).toHaveText("It's disabled!")
})