import { test, expect, request } from "@playwright/test";

test("Get Auth Api", async ({ request }) => {
  const payload = {
    name: "Samsung tab A12",
    data: {
      cpu: "Snapdragon 680",
      color: "black",
      ram: "8 G",
      rom: "256",
      year: "2025",
      price: 499.99,
    },
  };
  const PostRes = await request.post(
    "https://api.restful-api.dev/collections/tablets/objects",
    {
      headers: { "x-api-key": "c53d7c6b-5cfc-49fc-81cd-72221b19eb90" },
      data: payload,
    },
  );

  expect(PostRes.status()).toBe(200);

  const res = await request.get(
    "https://api.restful-api.dev/collections/laptops/objects",
    {
      headers: { "x-api-key": "c53d7c6b-5cfc-49fc-81cd-72221b19eb90" },
    },
  );

  const body = await res.json();
  console.log(body);

  const FindItem = body.find((item: any) => item.name === "Samsung tab A12");

  expect(FindItem).toBeDefined();
  expect(FindItem.data.cpu).toEqual("Snapdragon 680");
});

test("Put Auth Api", async ({ request }) => {
  const payload = {
    name: "Samsung tab A12",
    data: {
      cpu: "Snapdragon 888",
      color: "black",
      ram: "16 G",
      rom: "512",
      year: "2026",
      price: 655.99,
    },
  };

  const res = await request.put(
    "https://api.restful-api.dev/collections/tablets/objects/ff808181a09d98f701a2083bddd025c6",
    {
      headers: { "x-api-key": "c53d7c6b-5cfc-49fc-81cd-72221b19eb90" },
      data: payload,
    },
  );

  const body = await res.json();
  console.log(body);
  const headers = res.headers();
  console.log(headers);

  expect(res.status()).toBe(200);
  expect(body).not.toEqual(payload);
  expect(body.name).toEqual("Samsung tab A12");
});

test("Patch Auth Api", async ({ request }) => {
  const res = await request.patch(
    "https://api.restful-api.dev/collections/laptops/objects/ff808181a09d98f701a2080d483a253e",
    {
      headers: { "x-api-key": "c53d7c6b-5cfc-49fc-81cd-72221b19eb90" },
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
  expect(body.name).not.toEqual("dell G15");
});

test("Delete Auth Api", async ({ request }) => {
  const res = await request.delete(
    "https://api.restful-api.dev/collections/laptops/objects/ff808181a09d98f701a2080d483a253e",
    {
      headers: { "x-api-key": "c53d7c6b-5cfc-49fc-81cd-72221b19eb90" },
    },
  );

  const body = await res.json();

  expect(res.status()).toBe(404);
  expect(res.ok()).toBeFalsy();
});
