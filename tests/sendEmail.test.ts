import test from "node:test";
import assert from "node:assert/strict";
// @ts-ignore
import handler from "../api/sendEmail.js";

// Runs the real handler with the real Resend SDK; only the network call is stubbed, so this
// catches SDK option renames (e.g. resend 6 reads `replyTo`, and silently drops `reply_to`).
function fakeRes() {
  const res: { statusCode: number; body: unknown; headers: Record<string, string>; status: Function; json: Function; setHeader: Function } = {
    statusCode: 0,
    body: undefined,
    headers: {},
    status(code: number) {
      res.statusCode = code;
      return res;
    },
    json(payload: unknown) {
      res.body = payload;
      return res;
    },
    setHeader(name: string, value: string) {
      res.headers[name] = value;
    },
  };
  return res;
}

test("handler sends via Resend with the visitor as Reply-To", async (t) => {
  const savedEnv = { ...process.env };
  const savedFetch = globalThis.fetch;
  const calls: { url: string; body: Record<string, unknown> }[] = [];
  t.after(() => {
    process.env = savedEnv;
    globalThis.fetch = savedFetch;
  });

  process.env.RESEND_API_KEY = "re_test_dummy_key";
  process.env.CONTACT_FORM_FROM_EMAIL = "Portfolio <contact@example.com>";
  process.env.CONTACT_FORM_TO_EMAIL = "owner@example.com";
  globalThis.fetch = (async (url: string | URL, init?: RequestInit) => {
    calls.push({ url: String(url), body: JSON.parse(String(init?.body ?? "{}")) });
    return new Response(JSON.stringify({ id: "email_123" }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;

  const res = fakeRes();
  await handler({ method: "POST", body: { senderEmail: "visitor@example.org", message: "Hello <b>there</b>" } }, res);

  assert.equal(res.statusCode, 200, JSON.stringify(res.body));
  assert.deepEqual(res.body, { success: true, id: "email_123" });
  assert.equal(calls.length, 1);
  assert.match(calls[0].url, /\/emails$/);
  const sent = calls[0].body;
  assert.equal(sent.from, "Portfolio <contact@example.com>");
  assert.equal(sent.to, "owner@example.com");
  assert.equal(sent.reply_to, "visitor@example.org", "Reply-To must reach the Resend API");
  assert.ok(String(sent.html).includes("Hello &lt;b&gt;there&lt;/b&gt;"), "message HTML must be escaped");
});

test("handler surfaces Resend API errors as 500", async (t) => {
  const savedEnv = { ...process.env };
  const savedFetch = globalThis.fetch;
  t.after(() => {
    process.env = savedEnv;
    globalThis.fetch = savedFetch;
  });

  process.env.RESEND_API_KEY = "re_test_dummy_key";
  process.env.CONTACT_FORM_FROM_EMAIL = "contact@example.com";
  process.env.CONTACT_FORM_TO_EMAIL = "owner@example.com";
  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ name: "validation_error", message: "Invalid `from` field.", statusCode: 422 }), {
      status: 422,
      headers: { "content-type": "application/json" },
    })) as typeof fetch;

  const res = fakeRes();
  await handler({ method: "POST", body: { senderEmail: "visitor@example.org", message: "Hi" } }, res);

  assert.equal(res.statusCode, 500);
  assert.deepEqual(res.body, { error: "Invalid `from` field." });
});
