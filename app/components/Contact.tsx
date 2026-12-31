'use client';

import { useState, useRef } from 'react';
import styles from './Contact.module.css';

import Link from "next/link";
import { SERVICES } from "@/lib/data";

const SERVICES_OPTIONS = [...SERVICES.map(service => service.title), "Other"];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', service: '', budget: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error('Failed');
      setStatus('sent');
      formRef.current?.reset();
      setForm({ name: '', email: '', service: '', budget: '', message: '' });
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <section className={`section ${styles.contact}`} id="contact" aria-label="Contact">
      <div className="container">
        {/* Big CTA headline */}
        <div className={styles.cta}>
          <p className={styles.ctaEyebrow}>Have a project in mind?</p>
          <h2 className={styles.ctaTitle}><em>Let&apos;s talk.</em></h2>
        </div>

        {/* Top bar: subtitle + link chips */}
        <div className={styles.topBar}>
          <p className={styles.sub}>
            I usually reply within a day. Short and specific is best.
          </p>
          <div className={styles.links}>
            <a href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`} className={styles.chip} id="contact-email">
              <span className={styles.chipDot} />Email
            </a>
            <a href="https://github.com/sukumaran2k2" className={styles.chip} target="_blank" rel="noopener noreferrer" id="contact-github">
              <span className={styles.chipDot} />GitHub
            </a>
            <a href="https://t.me/webifydev" className={styles.chip} target="_blank" rel="noopener noreferrer" id="contact-telegram">
              <span className={styles.chipDot} />Telegram
            </a>
            <span className={styles.location}>Chennai, IN · IST</span>
          </div>
        </div>

        {/* Two-column: form + aside */}
        <div className={styles.layout}>
          {status === 'sent' ? (
            <div className={styles.success} role="alert">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4F7A4C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
              <div>
                <h3 className={styles.successTitle}>Sent.</h3>
                <p className={styles.successSub}>I&apos;ll reply within a day.</p>
              </div>
              <button className={styles.againBtn} onClick={() => setStatus('idle')} id="contact-send-another">Send another</button>
            </div>
          ) : (
            <form ref={formRef} className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.row2}>
                <input name="name" maxLength={100} type="text" className={styles.input} placeholder="Name" value={form.name} onChange={handleChange} required autoComplete="name" />
                <input name="email" maxLength={254} type="email" className={styles.input} placeholder="Email" value={form.email} onChange={handleChange} required autoComplete="email" />
              </div>
              <div className={styles.row2}>
                <select name="service" className={styles.input} value={form.service} onChange={handleChange}>
                  <option value="">Service</option>
                  {SERVICES_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <select name="budget" className={styles.input} value={form.budget} onChange={handleChange}>
                  <option value="">Budget</option>
                  <option value="15k">₹15,000</option>
                  <option value="15k-25k">₹15,000 – ₹25,000</option>
                  <option value="25k-40k">₹25,000 – ₹40,000</option>
                  <option value="40k-70k">₹40,000 – ₹70,000</option>
                  <option value="70k+">₹70,000+</option>
                  <option value="discuss">Let&apos;s discuss</option>
                </select>
              </div>
              <textarea name="message" maxLength={5000} className={`${styles.input} ${styles.textarea}`} placeholder="Tell me about the project…" rows={4} value={form.message} onChange={handleChange} required />
              <div className={styles.foot}>
                <span className={styles.consent}>No newsletter, no third parties.</span>
                <button type="submit" className={styles.send} id="contact-submit-btn" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send message →'}
                </button>
              </div>
              {status === 'error' && <p className={styles.err}>Something went wrong — try GitHub or Telegram instead.</p>}
            </form>
          )}

          <aside className={styles.aside}>
            <p className={styles.note}>
              <Link href="/services/web-dev">Website development</Link>,{' '}
              <Link href="/services/digital-marketing">digital marketing</Link>,{' '}
              <Link href="/services/seo">SEO</Link>,{' '}
              <Link href="/services/ecommerce">e-commerce</Link>, and{' '}
              <Link href="/services/ui-ux">UI/UX design</Link>.
              Tell us about the project and what it needs.
            </p>
            <div className={styles.avail}>
              <span className={styles.availDot} />
              <span>Taking new projects</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
