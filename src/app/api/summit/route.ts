/**
 * Summit registrations. The form posts here; this checks the answers, works out the lead tier,
 * gives the registration an ID and passes it on to the summit's Google Apps Script, which adds
 * a row to the "Summit" tab of the sheet.
 * The script's address is kept in Vercel's settings as SUMMIT_SCRIPT_URL, never in the code,
 * and the browser never talks to Google directly (so the site's security settings stay as they are).
 */

import { randomInt } from "node:crypto";
import { summitQuestions, summitTier, type SummitQuestionKey } from "@/config/summit";

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "";

/** Stops a spreadsheet from treating a typed value as a formula */
const safeCell = (value: string) => (/^[=+\-@\t\r]/.test(value) ? `'${value}` : value);

/** A short ID people can quote at the door, e.g. GS-7K3QM (no 0/O or 1/I to mix up) */
const newId = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let id = "GS-";
  for (let i = 0; i < 5; i++) id += chars[randomInt(chars.length)];
  return id;
};

export async function POST(request: Request) {
  const scriptUrl = process.env.SUMMIT_SCRIPT_URL;
  if (!scriptUrl) {
    console.error("Summit: SUMMIT_SCRIPT_URL is not set");
    return Response.json({ ok: false }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // A hidden field people never see: if it is filled in, a bot sent the form
  if (clean(body.website, 200)) return Response.json({ ok: true, id: newId() });

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  const email = clean(body.email, 160);
  const business = clean(body.business, 160);

  // Every field is required, the business name included
  if (
    name.length < 2 ||
    phone.replace(/\D/g, "").length < 7 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    business.length < 2
  ) {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (body.consent !== true) return Response.json({ ok: false }, { status: 400 });

  // Each answer must be one of the listed choices, word for word
  const answers = {} as Record<SummitQuestionKey, string>;
  for (const q of summitQuestions) {
    const value = clean(body[q.key], 120);
    if (!(q.options as readonly string[]).includes(value)) return Response.json({ ok: false }, { status: 400 });
    answers[q.key] = value;
  }

  const id = newId();

  try {
    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: safeCell(name),
        phone: safeCell(phone),
        email: safeCell(email),
        business: safeCell(business),
        id,
        tier: summitTier(answers),
        ...answers,
        consent: "Yes",
      }),
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (!res.ok || !data?.ok) {
      console.error("Summit: the sheet did not confirm the row", res.status);
      return Response.json({ ok: false }, { status: 502 });
    }
    return Response.json({ ok: true, id });
  } catch (error) {
    console.error("Summit: could not reach the sheet", error);
    return Response.json({ ok: false }, { status: 502 });
  }
}
