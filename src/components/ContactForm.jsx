"use client";
import { useState } from "react";
import { email } from "../data/site";

const topics = ["Hiring", "Freelance", "Web Development", "Other"];

export default function ContactForm() {
  const [state, setState] = useState("idle");

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        Object.fromEntries(new FormData(form)),
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      );
      form.reset();
      setState("sent");
    } catch (err) {
      console.error("Contact form failed:", err);
      setState("failed");
    }
  };

  return (
    <form onSubmit={submit} className="glow">
      <fieldset>
        <legend>What is it about?</legend>
        {topics.map((t, i) => (
          <label key={t} className="chip">
            <input type="radio" name="interested_in" value={t} defaultChecked={i === 0} />
            <span>{t}</span>
          </label>
        ))}
      </fieldset>
      <div className="pair">
        <label>Name<input id="name" name="name" autoComplete="name" required /></label>
        <label>Email<input id="email" name="email" type="email" autoComplete="email" required /></label>
      </div>
      <label>Phone (optional)<input id="phone" name="phone" type="tel" autoComplete="tel" /></label>
      <label>Message<textarea id="message" name="message" rows={4} required /></label>
      <button className="btn" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
      <p role="status">
        {state === "sent" && "Message sent. Thank you!"}
        {state === "failed" && <>That didn’t send. Please email <a href={`mailto:${email}`}>{email}</a> instead.</>}
      </p>
    </form>
  );
}
