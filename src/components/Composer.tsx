"use client";

import { useId, useState } from "react";
import { MailIcon, WhatsAppIcon } from "./icons";
import { residences } from "@/config/residences";
import { site } from "@/config/site";

/**
 * Writes the visitor's enquiry and sends it through their own WhatsApp or email app.
 * Nothing is sent to or stored by the website.
 */
export default function Composer() {
  const id = useId();
  const [name, setName] = useState("");
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState(false);

  const text = [
    "Hello Lussera Properties,",
    name ? `My name is ${name}.` : "",
    interest ? `I am interested in ${interest}.` : "",
    message,
  ]
    .filter(Boolean)
    .join(" ");

  const valid = name.trim().length > 1 && (interest || message.trim().length > 3);
  const wa = `https://wa.me/${site.contact.whatsapp.number}?text=${encodeURIComponent(text)}`;
  const mail = `mailto:${site.contact.email}?subject=${encodeURIComponent(
    `Enquiry${interest ? `: ${interest}` : ""}`,
  )}&body=${encodeURIComponent(text)}`;

  const guard = (e: React.MouseEvent) => {
    if (!valid) {
      e.preventDefault();
      setTouched(true);
    }
  };

  return (
    <form className="composer glass-panel" onSubmit={(e) => e.preventDefault()} noValidate>
      <h2 className="display glass-panel__title">Write to us</h2>
      <p className="glass-panel__text">Your message opens in WhatsApp or your email app, ready to send.</p>
      <div className="field">
        <label htmlFor={`${id}-name`}>Your name</label>
        <input
          id={`${id}-name`}
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          aria-invalid={touched && name.trim().length < 2}
          aria-describedby={`${id}-name-err`}
          required
        />
        {touched && name.trim().length < 2 ? (
          <p className="field__error" id={`${id}-name-err`}>
            Please add your name.
          </p>
        ) : null}
      </div>
      <div className="field">
        <label htmlFor={`${id}-interest`}>Interested in</label>
        <select id={`${id}-interest`} value={interest} onChange={(e) => setInterest(e.target.value)}>
          <option value="">Choose a residence (optional)</option>
          {residences.map((r) => (
            <option key={r.slug} value={r.name}>
              {r.name}, {r.area}
            </option>
          ))}
          <option value="buying a home in Dubai">Buying a home in Dubai</option>
          <option value="investing in Dubai property">Investing in Dubai property</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor={`${id}-msg`}>Message</label>
        <textarea
          id={`${id}-msg`}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Area, size, budget, timing"
          aria-invalid={touched && !interest && message.trim().length <= 3}
          aria-describedby={`${id}-msg-err`}
        />
        {touched && !interest && message.trim().length <= 3 ? (
          <p className="field__error" id={`${id}-msg-err`}>
            Please choose a residence or write a short message.
          </p>
        ) : null}
      </div>
      <div className="composer__actions">
        <a className="btn btn--solid" href={wa} target="_blank" rel="noopener noreferrer" onClick={guard}>
          <WhatsAppIcon />
          Send on WhatsApp
        </a>
        <a className="btn btn--line" href={mail} onClick={guard}>
          <MailIcon />
          Send by email
        </a>
      </div>
    </form>
  );
}
