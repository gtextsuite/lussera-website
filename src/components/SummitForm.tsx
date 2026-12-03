"use client";

import { useEffect, useId, useRef, useState } from "react";
import s from "@/app/summit/summit.module.css";
import { summitQuestions, type SummitAnswers } from "@/config/summit";

type Status = "idle" | "sending" | "done" | "error";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Summit registration in two steps, like the roadshow form:
 * 1. contact details, 2. four questions about the business and the consent box.
 * Every field is required. Each step's button stays locked (dimmed) until that step is complete;
 * pressing it early points out what is missing. Sent to /api/summit, which checks everything again,
 * works out the lead tier and adds the row to the sheet.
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
  const businessOk = business.trim().length > 1;
  const step1Ok = nameOk && phoneOk && emailOk && businessOk;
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

  /** Puts the cursor in the first field that still needs filling in */
  const focusFirstMissing = () =>
    requestAnimationFrame(() =>
      formRef.current?.querySelector<HTMLElement>('input[aria-invalid="true"], select[aria-invalid="true"]')?.focus(),
    );

  const next = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched1(true);
    if (!step1Ok) return focusFirstMissing();
    setStep(2);
    toTop();
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched2(true);
    if (!step2Ok) return focusFirstMissing();
    if (status === "sending") return;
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

  const req = (
    <span className={s.req} aria-hidden="true">
      *
    </span>
  );

  const textField = (
    key: string,
    label: string,
    value: string,
    set: (v: string) => void,
    ok: boolean,
    message: string,
    extra: React.InputHTMLAttributes<HTMLInputElement> = {},
  ) => {
    const bad = touched1 && !ok;
    return (
      <div className={s.field}>
        <label htmlFor={`${id}-${key}`}>
          {label} {req}
        </label>
        <input
          id={`${id}-${key}`}
          value={value}
          onChange={(e) => set(e.target.value)}
          required
          aria-required="true"
          aria-invalid={bad}
          aria-describedby={bad ? `${id}-${key}-err` : undefined}
          {...extra}
        />
        {bad ? (
          <p id={`${id}-${key}-err`} className={s.error}>
            {message}
          </p>
        ) : null}
      </div>
    );
  };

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
      <div className={s.progress} aria-hidden="true">
        <span className={s.progressOn} />
        <span className={step === 2 ? s.progressOn : undefined} />
      </div>
      <p className={s.note}>
        All fields are required {req}
      </p>

      {step === 1 ? (
        <>
          {textField("name", "Full name", name, setName, nameOk, "Please enter your full name.", {
            autoComplete: "name",
          })}
          {textField("phone", "Phone (WhatsApp)", phone, setPhone, phoneOk, "Please enter a valid phone number.", {
            type: "tel",
            autoComplete: "tel",
            inputMode: "tel",
            placeholder: "+234",
          })}
          {textField("email", "Email address", email, setEmail, emailOk, "Please enter a valid email address.", {
            type: "email",
            autoComplete: "email",
          })}
          {textField("business", "Business name", business, setBusiness, businessOk, "Please enter your business name.", {
            autoComplete: "organization",
          })}
          <button className={s.submit} type="submit" aria-disabled={!step1Ok}>
            Continue
          </button>
          {!step1Ok ? <p className={s.hint}>Fill in all fields to continue.</p> : null}
        </>
      ) : (
        <>
          {summitQuestions.map((q) => {
            const bad = touched2 && !answers[q.key];
            return (
              <div key={q.key} className={s.field}>
                <label htmlFor={`${id}-${q.key}`}>
                  {q.label} {req}
                </label>
                <div className={s.select}>
                  <select
                    id={`${id}-${q.key}`}
                    value={answers[q.key] ?? ""}
                    onChange={(e) => setAnswers((a) => ({ ...a, [q.key]: e.target.value }))}
                    required
                    aria-required="true"
                    aria-invalid={bad}
                    aria-describedby={bad ? `${id}-${q.key}-err` : undefined}
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    {q.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                {bad ? (
                  <p id={`${id}-${q.key}-err`} className={s.error}>
                    Please select an option.
                  </p>
                ) : null}
              </div>
            );
          })}

          <div className={`${s.consentBox} ${touched2 && !consent ? s.consentMissing : ""}`}>
            <label className={s.consent}>
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                required
                aria-required="true"
                aria-invalid={touched2 && !consent}
              />
              <span>
                I agree to be contacted about the summit by phone, WhatsApp or email. {req}
              </span>
            </label>
          </div>
          {touched2 && !consent ? <p className={s.error}>Please tick the box to finish your registration.</p> : null}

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
            <button className={s.submit} type="submit" aria-disabled={!step2Ok || status === "sending"}>
              {status === "sending" ? "Registering..." : "Complete registration"}
            </button>
          </div>
          {!step2Ok ? (
            <p className={s.hint}>
              {answersOk ? "Tick the box above to complete your registration." : "Answer all four questions and tick the box to complete your registration."}
            </p>
          ) : null}
        </>
      )}
    </form>
  );
}
