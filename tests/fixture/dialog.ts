import { test as base } from "@playwright/test";
import { confirm } from "../pages/confirm";
import { alert } from "../pages/alert";
import { prompt } from "../pages/propmt";
type fixtrue = {
  Confirm: confirm;
  Alert: alert;
  Prompt: prompt;
};

export const test = base.extend<fixtrue>({
  Confirm: async ({ page }, use) => {
    const Confirm = new confirm(page);
    use(Confirm);
  },
  Alert: async ({ page }, use) => {
    const Alert = new alert(page);
    use(Alert);
  },
  Prompt: async ({ page }, use) => {
    const Prompt = new prompt(page);
    use(Prompt);
  },
});

export const expect = test.expect;
