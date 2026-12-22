"use client";

import { useState } from "react";

const ENDPOINT = "https://formspree.io/f/mnnanybe";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form className="contact-form" action={ENDPOINT} method="POST" onSubmit={send}>
      <input type="hidden" name="_subject" value="Message from the Cara website" />
      <label>Your name<input name="name" autoComplete="name" required /></label>
      <label>Your email<input name="email" type="email" autoComplete="email" required /></label>
      <label className="wide">Message<textarea name="message" rows={6} required /></label>
      <button className="button" disabled={status === "sending"}>{status === "sending" ? "Sending" : "Send message"}</button>
      <p role="status">
        {status === "sent" && "Message sent. We’ll reply by email."}
        {status === "failed" && "Your message didn’t send. Check your connection and send it again."}
      </p>
    </form>
  );
}
