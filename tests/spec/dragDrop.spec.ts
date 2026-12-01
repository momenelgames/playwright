import {test , expect} from "@playwright/test";

test("dargDrop" , async({page})=>{
   await page.goto("https://the-internet.herokuapp.com/drag_and_drop");
    const box1 = page.locator("//div[@id='column-a']")
    const box2 = page.locator("//div[@id='column-b']")

  await box1.dragTo(box2) // drag and drop using playwright built in function
  await box1.hover() // hover on box1 to check if the drag and drop was successful
  await page.mouse.down() // mouse down on box1 to simulate the drag action
  await box2.hover() // hover on box2 to simulate the drop action
  await page.mouse.up() // mouse up on box2 to complete the drop action
  await page.waitForTimeout(2000) // wait for 2 seconds to see the result of the drag and drop action
})