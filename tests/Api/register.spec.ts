import { test, expect } from "@playwright/test";

test("Register API test", async ({ request }) => {
  const payload = {
    email: "momon@nnn.com",
    password: "12341234",
    name: "momo",
  };
  const res = await request.post("https://api.restful-api.dev/register", {
    headers: { "x-api-key": "c53d7c6b-5cfc-49fc-81cd-72221b19eb90" },
    data: payload,
  });

  const body = await res.json();
  expect(res.status()).toBe(200);
  expect(body.tokenType).toBe("Bearer");
  expect(body.expiresIn).toBe(3600);
  expect(body.token).toBeDefined();
});
