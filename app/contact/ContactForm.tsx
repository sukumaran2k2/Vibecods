"use client";

import { useState, useRef } from "react";
import { SERVICES } from "@/lib/data";
import styles from "../components/DedicatedPage.module.css";

const SERVICE_OPTIONS = [...SERVICES.map((s) => s.title), "Other"];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    budget: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("Failed to submit");
      setStatus("sent");
      formRef.current?.reset();
      setForm({ name: "", email: "", service: "", budget: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className={styles.formCard}>
        <div className={styles.successBox} role="status">
          <span className={styles.cardIdx}>Message received</span>
          <h2 className={styles.sectionHeading}>
            Thanks — <em>we&apos;ll be in touch.</em>
          </h2>
          <p className={styles.cardDesc}>
            We usually reply within one business day with honest thoughts on
            scope and next steps.
          </p>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setStatus("idle")}
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.formCard}>
      <form ref={formRef} className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.fieldRow}>
          <div className={styles.field}>
            <label htmlFor="contact-page-name" className={styles.label}>
              Name
            </label>
            <input
              id="contact-page-name"
              name="name"
              type="text"
              maxLength={100}
              className={styles.input}
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              required
              autoComplete="name"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-page-email" className={styles.label}>
              Email
            </label>
            <input
              id="contact-page-email"
              name="email"
              type="email"
              maxLength={254}
              className={styles.input}
              placeholder="you@company.com"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </div>
        </div>

        <div className={styles.fieldRow}>
          <div className={styles.field}>
            <label htmlFor="contact-page-service" className={styles.label}>
              Service
            </label>
            <select
              id="contact-page-service"
              name="service"
              className={styles.input}
              value={form.service}
              onChange={handleChange}
            >
              <option value="">Select a service</option>
              {SERVICE_OPTIONS.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-page-budget" className={styles.label}>
              Budget Range
            </label>
            <select
              id="contact-page-budget"
              name="budget"
              className={styles.input}
              value={form.budget}
              onChange={handleChange}
            >
              <option value="">Select budget</option>
              <option value="15k">₹15,000</option>
              <option value="15k-25k">₹15,000 – ₹25,000</option>
              <option value="25k-40k">₹25,000 – ₹40,000</option>
              <option value="40k-70k">₹40,000 – ₹70,000</option>
              <option value="70k+">₹70,000+</option>
              <option value="discuss">Let&apos;s discuss</option>
            </select>
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-page-message" className={styles.label}>
            Project Details
          </label>
          <textarea
            id="contact-page-message"
            name="message"
            maxLength={5000}
            className={`${styles.input} ${styles.textarea}`}
            placeholder="Share what you are building, your ideal timeline, and any links or references."
            rows={5}
            value={form.message}
            onChange={handleChange}
            required
          />
        </div>

        {status === "error" && (
          <p className={styles.errorMsg} role="alert">
            Something went wrong — please try again or reach out via GitHub or
            Telegram.
          </p>
        )}

        <div className={styles.formFoot}>
          <span className={styles.privacyNote}>
            No newsletter, no third-party sharing.
          </span>
          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending…" : "Send inquiry →"}
          </button>
        </div>
      </form>
    </div>
  );
}
