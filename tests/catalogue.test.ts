import { test } from "node:test";
import assert from "node:assert/strict";
import { getVisibleProducts, products } from "../src/config/products";
test("unconfirmed example products are always hidden in production", () => {
  const old = { ...process.env };
  Object.assign(process.env, {
    NODE_ENV: "production",
    SHOW_EXAMPLE_PRODUCTS: "true",
  });
  try {
    assert.deepEqual(
      getVisibleProducts(),
      products.filter((p) => p.confirmed),
    );
  } finally {
    process.env = old;
  }
});
test("local preview exposes examples unless disabled", () => {
  const old = { ...process.env };
  Object.assign(process.env, {
    NODE_ENV: "development",
    SHOW_EXAMPLE_PRODUCTS: "true",
  });
  try {
    assert.equal(getVisibleProducts().length, 8);
    process.env.SHOW_EXAMPLE_PRODUCTS = "false";
    assert.deepEqual(
      getVisibleProducts(),
      products.filter((p) => p.confirmed),
    );
  } finally {
    process.env = old;
  }
});
