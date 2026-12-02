"use client";

import { useEffect, useId, useRef, useState } from "react";
import s from "@/app/summit/summit.module.css";
import { summitQuestions, type SummitAnswers } from "@/config/summit";

type Status = "idle" | "sending" | "done" | "error";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Summit registration in two steps, like the roadshow form:
 * 1. contact details, 2. four quick questions about the business.
 * Sent to /api/summit, which works out the lead tier and adds the row to the sheet.
 */
export default function SummitForm() {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [answers, setAnswers] = useState<SummitAnswers>({});
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [touched1, setTouched1] = useState(false);
  const [touched2, setTouched2] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [regId, setRegId] = useState("");

  const nameOk = name.trim().length > 1;
  const phoneOk = phone.replace(/\D/g, "").length >= 7;
  const emailOk = emailPattern.test(email.trim());
  const step1Ok = nameOk && phoneOk && emailOk;
  const answersOk = summitQuestions.every((q) => answers[q.key]);
  const step2Ok = answersOk && consent;

  const toTop = () => formRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });

  // When the step changes (or registration completes), move keyboard focus to the new heading
  // so keyboard and screen-reader users carry on from there, not from the top of the page
  useEffect(() => {
    if (!moved.current) {
      moved.current = true;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
  }, [step, status === "done"]);

  const next = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched1(true);
    if (!step1Ok) return;
    setStep(2);
    toTop();
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched2(true);
    if (!step2Ok || status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/summit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          business: business.trim(),
          ...answers,
          consent,
          website,
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; id?: string } | null;
      if (res.ok && data?.ok) {
        setRegId(data.id ?? "");
        setStatus("done");
        toTop();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className={s.panel} role="status">
        <h2 ref={headingRef} tabIndex={-1} className={`${s.condensed} ${s.gold} ${s.panel__title} ${s.heading}`}>
          You are registered.
        </h2>
        <p className={s.panel__text}>
          Thank you, {name.trim().split(" ")[0]}. We look forward to seeing you at The George Hotel, Ikoyi, on 12 and 13
          December.
        </p>
        {regId ? (
          <p className={s.regId}>
            Your registration ID <strong>{regId}</strong>
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <form ref={formRef} className={s.panel} onSubmit={step === 1 ? next : submit} noValidate>
      <div className={s.stepHead}>
        <h2 ref={headingRef} tabIndex={-1} className={`${s.condensed} ${s.gold} ${s.panel__title} ${s.heading}`}>
          {step === 1 ? "Register" : "About your business"}
        </h2>
        <p className={s.stepCount} aria-live="polite">
          Step {step} of 2
        </p>
      </div>

      {step === 1 ? (
        <>
          <div className={s.field}>
            <label htmlFor={`${id}-name`}>Full name</label>
            <input
              id={`${id}-name`}
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              aria-invalid={touched1 && !nameOk}
              required
            />
            {touched1 && !nameOk ? <p className={s.error}>Please add your name.</p> : null}
          </div>
          <div className={s.field}>
            <label htmlFor={`${id}-phone`}>Phone (WhatsApp)</label>
            <input
              id={`${id}-phone`}
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              autoComplete="tel"
              inputMode="tel"
              placeholder="+234"
              aria-invalid={touched1 && !phoneOk}
              required
            />
            {touched1 && !phoneOk ? <p className={s.error}>Please add a phone number.</p> : null}
          </div>
          <div className={s.field}>
            <label htmlFor={`${id}-email`}>Email</label>
            <input
              id={`${id}-email`}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              aria-invalid={touched1 && !emailOk}
              required
            />
            {touched1 && !emailOk ? <p className={s.error}>Please add a valid email.</p> : null}
          </div>
          <div className={s.field}>
            <label htmlFor={`${id}-business`}>Business name (optional)</label>
            <input
              id={`${id}-business`}
              value={business}
              onChange={(e) => setBusiness(e.target.value)}
              autoComplete="organization"
            />
          </div>
          <button className={s.submit} type="submit">
            Continue
          </button>
        </>
      ) : (
        <>
          {summitQuestions.map((q) => {
            const missing = touched2 && !answers[q.key];
            return (
              <fieldset key={q.key} className={s.choice} aria-invalid={missing}>
                <legend>{q.label}</legend>
                <div className={s.chips}>
                  {q.options.map((opt) => (
                    <label key={opt} className={s.chip}>
                      <input
                        type="radio"
                        name={`${id}-${q.key}`}
                        value={opt}
                        checked={answers[q.key] === opt}
                        onChange={() => setAnswers((a) => ({ ...a, [q.key]: opt }))}
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
                {missing ? <p className={s.error}>Please choose one.</p> : null}
              </fieldset>
            );
          })}

          <label className={s.consent}>
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <span>I agree to be contacted about the summit by phone, WhatsApp or email.</span>
          </label>
          {touched2 && !consent ? <p className={s.error}>Please tick to agree.</p> : null}

          {/* Hidden from people; only bots fill it in */}
          <div className={s.trap} aria-hidden="true">
            <label htmlFor={`${id}-website`}>Website</label>
            <input
              id={`${id}-website`}
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          {status === "error" ? (
            <p className={s.error} role="alert">
              Something went wrong. Please try again, or RSVP by phone below.
            </p>
          ) : null}

          <div className={s.actions}>
            <button
              className={s.back}
              type="button"
              onClick={() => {
                setStep(1);
                setStatus("idle");
                toTop();
              }}
            >
              Back
            </button>
            <button className={s.submit} type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Registering..." : "Register"}
            </button>
          </div>
        </>
      )}
    </form>
  );
}
