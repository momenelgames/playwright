import { test, expect } from "@playwright/test";
import { Live } from "../pages/liveUpdate";
//The server pushes updates to the page with Server-Sent Events (EventSource).
//  Each one shows up when it arrives; the server sends a few and then a "done" event.
// Change how many and how often with ?count= (1 to 10) and ?interval= (ms, 200 to 2000).
test("liveupdate", async ({ page }) => {
  const live = new Live(page);
  await page.goto(
    "https://the-internet.herokuapp.com/live_updates?count=5&interval=200ms",
  ); // اهم حاجة ال query string عشان نتحكم في عدد التحديثات و المدة بين كل تحديث و التاني

  await live.assertLive();
});
