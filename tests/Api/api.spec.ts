import { test, expect, request } from "@playwright/test";
// Get Api
test("Get Api", async ({ request }) => {
  const startTime = Date.now();
  const res = await request.get("https://api.restful-api.dev/objects");
  const body = await res.json();
  console.log(body);
  const reqHeaders = res.headers();
  const resTime = Date.now() - startTime;
  console.log(`reqHeaders`, reqHeaders);
  console.log(`Response time: ${resTime} ms`);
  expect(res.status()).toBe(200);
  expect(resTime).toBeLessThan(1000);
  expect(reqHeaders["content-type"]).toBe("application/json;charset=UTF-8");
  expect(body[0].id).toEqual("1");
});
// Post Api
test("Post Api ", async ({ request }) => {
  const payload = {
    name: "Apple MacBook Pro 16",
    data: {
      year: 2019,
      price: 1849.99,
      "CPU model": "Intel Core i9",
      "Hard disk size": "1 TB",
    },
  };
  const res = await request.post("https://api.restful-api.dev/objects", {
    data: payload,
  });

  const body = await res.json();
  console.log(body);

  expect(res.status()).toBe(200);
  expect(body.name).toEqual("Apple MacBook Pro 16");

  expect(body.id).toBeDefined();

  expect(body.data.price).toEqual(1849.99);
});
// Put Api
test("Put Api", async ({ request }) => {
  const startTime = Date.now();
  const payload = {
    name: "Apple MacBook Pro 20",
    data: {
      year: 2026,
      price: 1999.99,
      "CPU model": "m5 Pro",
      "Hard disk size": "1 TB",
    },
  };
  const res = await request.put(
    "https://api.restful-api.dev/objects/ff808181a09d98f701a2003f2a5114e0",
    {
      data: payload,
    },
  );
  const endTime = Date.now() - startTime;
  const body = await res.json();
  console.log(body);

  expect(res.status()).toBe(200);
  expect(body.name).toEqual("Apple MacBook Pro 20");
  expect(body.updatedAt).toBeGreaterThanOrEqual(startTime);
  expect(body.updatedAt).toBeLessThanOrEqual(endTime);
  expect(body.id).toBeDefined();

  expect(body.data.price).toEqual(1999.99);
});
// Patch Api
test("Patch Api", async ({ request }) => {
  const res = await request.patch(
    "https://api.restful-api.dev/objects/ff808181a09d98f701a2003f2a5114e0",
    {
      data: {
        name: "Apple MacBook air m4",
      },
    },
  );
  const body = await res.json();
  console.log(body);

  expect(res.status()).toBe(200);
  expect(body.name).toEqual("Apple MacBook air m4");
  expect(body.id).toBeDefined();
});
// Delete Api
test("Delete Api", async ({ request }) => {
  const res = await request.delete(
    "https://api.restful-api.dev/objects/ff808181a09d98f701a2003f2a5114e0",
  );
  const body = await res.json();
  console.log(body);
  expect(res.status()).toBe(200);
  expect(body.message).toContain("Object with id");
});
