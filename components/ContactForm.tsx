"use client";

import { useEffect, useRef, useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const mountedRef = useRef(true);

  useEffect(() => {
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const TARGET_PHONE = "918075595509";

  const handleSend = () => {
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setSending(true);
    setError("");
    const cleanPhone = phone.replace(/[^0-9]/g, "");
    const text = encodeURIComponent(
      `Name: ${name.trim()}\nPhone: ${cleanPhone}\nEmail: ${email.trim()}\nMessage: ${message.trim()}`
    );
    const whatsapp = `https://wa.me/${TARGET_PHONE}?text=${text}`;
    const popup = window.open(whatsapp, "_blank");
    if (!popup) {
      setError("Pop-up blocked. Please allow pop-ups for this site.");
      if (mountedRef.current) setSending(false);
      return;
    }
    setTimeout(() => {
      if (mountedRef.current) setSending(false);
    }, 2000);
  };

  const fieldClass =
    "w-full border-b border-ink/25 bg-transparent px-0 py-3 text-base sm:text-sm text-ink outline-none transition-colors duration-300 placeholder:text-ink-soft/50 focus:border-ink";

  const labelClass =
    "mb-1 block font-mono text-[0.85rem] tracking-[0.16em] text-ink-soft uppercase";

  return (
    <div className="space-y-4" onClick={(e) => e.stopPropagation()}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="contact-name">
            Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={fieldClass}
            placeholder="Your name"
            autoComplete="name"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="contact-phone">
            Phone *
          </label>
          <input
            id="contact-phone"
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={fieldClass}
            placeholder="+91 00000 00000"
            autoComplete="tel"
          />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="contact-email">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          inputMode="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={fieldClass}
          placeholder="you@company.com"
          autoComplete="email"
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="contact-message">
          Message *
        </label>
        <textarea
          id="contact-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${fieldClass} min-h-[130px] resize-y`}
          placeholder="Tell me about your project..."
        />
      </div>

      {error ? <p className="text-[0.9rem] text-accent-deep">{error}</p> : null}

      <button
        type="button"
        onClick={handleSend}
        disabled={sending || !name.trim() || !phone.trim() || !message.trim()}
        className="mt-2 inline-flex w-full items-center justify-center gap-3 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-on-dark transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 sm:w-auto"
      >
        {sending ? "Opening WhatsApp..." : "Send via WhatsApp"}
        <span aria-hidden>-&gt;</span>
      </button>

      <p className="mt-3 font-mono text-[0.85rem] text-ink-soft/70">
        Opens WhatsApp with your message prefilled.
      </p>
    </div>
  );
}
