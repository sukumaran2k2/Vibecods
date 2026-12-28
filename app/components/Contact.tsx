'use client';

import { useState, useRef } from 'react';
import styles from './Contact.module.css';

const SERVICES_OPTIONS = [
  'Digital Marketing',
  'Web Development',
  'UI/UX Design',
  'E-Commerce',
  'SEO Optimization',
  'API Development',
  'Maintenance & Support',
  'Other',
];

// TODO: replace the email value+href with your real address before deploying.
// The GitHub and Telegram handles below are already yours (from the repo URL
// and the original data file). Change them if you want a different public one.
const CONTACT_ITEMS = [
  { label: 'Email',    value: 'your@email.com — replace me',  href: 'mailto:your@email.com' },
  { label: 'GitHub',   value: 'github.com/sukumaran2k2',       href: 'https://github.com/sukumaran2k2' },
  { label: 'Telegram', value: '@vibecods',                     href: 'https://t.me/webifydev' },
];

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
    <section className={`section ${styles.contact}`} id="contact" aria-label="Contact form">
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Contact / Say hello</span>
          <h2 className={styles.title}>
            Tell me about the <em>work</em>, or just say hi.<br />
            I usually reply within a day.
          </h2>
        </div>

        <div className={styles.layout}>
          <aside className={styles.info} aria-label="Contact information">
            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>Based</span>
              <p className={styles.infoText}>
                Chennai, India<br />
                IST (UTC +05:30) — happy to overlap on other timezones.
              </p>
            </div>

            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>Channels</span>
              <ul className={styles.channelList}>
                {CONTACT_ITEMS.map(({ label, value, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className={styles.channel}
                      id={`contact-${label.toLowerCase()}`}
                    >
                      <span className={styles.channelLabel}>{label}</span>
                      <span className={styles.channelValue}>{value}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>Open for</span>
              <p className={styles.infoText}>
                <span className={styles.availDot} aria-hidden="true" />
                New client projects — marketing sites, product UIs, full‑stack web apps.
              </p>
            </div>

            <div className={styles.infoFooter}>
              <p className={styles.infoFooterText}>
                Short and specific is best — the project, roughly what it needs,
                and anything I should know. If you're not sure it's a fit, send
                a few lines anyway and we'll figure it out.
              </p>
            </div>
          </aside>

          <div className={styles.formSide}>
            {status === 'sent' ? (
              <div className={styles.success} role="alert">
                <div className={styles.successMark}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                </div>
                <h3 className={styles.successTitle}>Message received.</h3>
                <p className={styles.successText}>
                  Thanks for reaching out. You'll hear back from me within a day.
                </p>
                <button className="btn btn-ghost" onClick={() => setStatus('idle')} id="contact-send-another">
                  Send another
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                className={styles.form}
                onSubmit={handleSubmit}
                aria-label="Contact form"
                noValidate
              >
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="contact-name" className={styles.label}>
                      <span className={styles.num}>01</span> Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      className={styles.input}
                      placeholder="How should we address you"
                      value={form.name}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="contact-email" className={styles.label}>
                      <span className={styles.num}>02</span> Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      className={styles.input}
                      placeholder="where we should reply"
                      value={form.email}
                      onChange={handleChange}
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="contact-service" className={styles.label}>
                      <span className={styles.num}>03</span> Engagement type
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      className={styles.input}
                      value={form.service}
                      onChange={handleChange}
                    >
                      <option value="">Select</option>
                      {SERVICES_OPTIONS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="contact-budget" className={styles.label}>
                      <span className={styles.num}>04</span> Budget
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      className={styles.input}
                      value={form.budget}
                      onChange={handleChange}
                    >
                      <option value="">Select</option>
                      <option value="<5k">Under $5,000</option>
                      <option value="5k-15k">$5,000 – $15,000</option>
                      <option value="15k-50k">$15,000 – $50,000</option>
                      <option value="50k+">$50,000+</option>
                    </select>
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-message" className={styles.label}>
                    <span className={styles.num}>05</span> Your message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className={`${styles.input} ${styles.textarea}`}
                    placeholder="A sentence or ten. What you're building, who it's for, and what you'd want help with."
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={styles.submitRow}>
                  <p className={styles.consent}>
                    I'll only use this to reply. No newsletter, no third parties.
                  </p>
                  <button
                    type="submit"
                    className={`btn btn-primary btn-lg ${styles.submitBtn}`}
                    id="contact-submit-btn"
                    disabled={status === 'sending'}
                  >
                    {status === 'sending' ? 'Sending…' : (
                      <>
                        Send message
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>
                        </svg>
                      </>
                    )}
                  </button>
                </div>
                {status === 'error' && (
                  <p className={styles.errorMsg}>
                    Something failed on my end. You can also reach me via GitHub.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
