import test from "node:test";
import assert from "node:assert/strict";
import { contactText, createLimiter } from "../lib/contact.ts";

const form = { name: "Visitor", email: "visitor@example.org", message: "Hello" };

test("optional fields may be omitted or selected", () => {
  assert.match(contactText(form, []), /Message: Hello/);
  assert.match(contactText({ ...form, service: "SEO", budget: "70k+" }, ["SEO"]), /Service: SEO/);
});

test("invalid or oversized submissions are rejected", () => {
  for (const change of [{ name: " " }, { email: "invalid" }, { message: [] },
    { message: "x".repeat(5001) }, { budget: "unknown" }, { service: "unknown" }]) {
    assert.equal(contactText({ ...form, ...change }, []), null);
  }
});

test("limits are isolated and expire after one minute", () => {
  const allow = createLimiter();
  for (let i = 0; i < 5; i++) assert.ok(allow("a", 0));
  assert.equal(allow("a", 59999), false);
  assert.ok(allow("b", 59999));
  assert.ok(allow("a", 60000));
});
