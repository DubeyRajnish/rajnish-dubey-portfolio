"use client";
import emailjs from "@emailjs/browser";
import { LoaderCircle, Send } from "lucide-react";
import { FormEvent, useState } from "react";
type State = "idle" | "sending" | "success" | "error";
export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      setState("error");
      setMessage("Email delivery is not configured yet. Please use the email link on this page.");
      return;
    }
    setState("sending");
    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      form.reset();
      setState("success");
      setMessage("Thank you - your message has been sent successfully.");
    } catch {
      setState("error");
      setMessage("Message could not be sent. Please email Rajnish directly.");
    }
  }
  return (
    <form className="form card" onSubmit={submit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="subject">Subject</label>
        <input id="subject" name="subject" required />
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required />
      </div>
      <button disabled={state === "sending"} className="button button-primary" type="submit">
        {state === "sending" ? (
          <LoaderCircle className="animate-spin" size={17} />
        ) : (
          <Send size={17} />
        )}
        {state === "sending" ? "Sending..." : "Send Message"}
      </button>
      {state !== "idle" && (
        <p className={`form-status ${state}`} role="status" aria-live="polite">
          {message}
        </p>
      )}
    </form>
  );
}
