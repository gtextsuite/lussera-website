"use client";

import { useId, useState } from "react";
import s from "@/app/summit/summit.module.css";

type Status = "idle" | "sending" | "done" | "error";

/** Summit registration: name, phone and email, sent to the summit sheet through /api/summit. */
export default function SummitForm() {
  const id = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [website, setWebsite] = useState("");
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const nameOk = name.trim().length > 1;
  const phoneOk = phone.replace(/\D/g, "").length >= 7;
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const valid = nameOk && phoneOk && emailOk;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!valid || status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/summit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), phone: phone.trim(), email: email.trim(), business: business.trim(), website }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className={s.panel} role="status">
        <h2 className={`${s.condensed} ${s.gold} ${s.panel__title}`}>You are registered.</h2>
        <p className={s.panel__text}>
          Thank you, {name.trim().split(" ")[0]}. We look forward to seeing you at The George Hotel, Ikoyi.
        </p>
      </div>
    );
  }

  return (
    <form className={s.panel} onSubmit={submit} noValidate>
      <h2 className={`${s.condensed} ${s.gold} ${s.panel__title}`}>Register</h2>
      <div className={s.field}>
        <label htmlFor={`${id}-name`}>Full name</label>
        <input
          id={`${id}-name`}
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          aria-invalid={touched && !nameOk}
          required
        />
        {touched && !nameOk ? <p className={s.error}>Please add your name.</p> : null}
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
          aria-invalid={touched && !phoneOk}
          required
        />
        {touched && !phoneOk ? <p className={s.error}>Please add a phone number.</p> : null}
      </div>
      <div className={s.field}>
        <label htmlFor={`${id}-email`}>Email</label>
        <input
          id={`${id}-email`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          aria-invalid={touched && !emailOk}
          required
        />
        {touched && !emailOk ? <p className={s.error}>Please add a valid email.</p> : null}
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
      <button className={s.submit} type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Registering..." : "Register for the summit"}
      </button>
    </form>
  );
}
