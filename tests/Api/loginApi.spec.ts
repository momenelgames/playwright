import { test, expect } from "@playwright/test";

test("Login API test", async ({ request }) => {
  const res = await request.post("https://api.restful-api.dev/login", {
    headers: { "x-api-key": "c53d7c6b-5cfc-49fc-81cd-72221b19eb90" },
    data: {
      email: "momon@nnn.com",
      password: 12341234,
    },
  });

  const body = await res.json();
  console.log(body);
  
  const bodyId = body.user.id;
  expect(body.token).toBeDefined();
  expect(body.tokenType).toBe("Bearer");
  expect(body.expiresIn).toBe(3600);
  expect(bodyId).toMatch(
    /^[0-9a-fA-f]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
  );
});

