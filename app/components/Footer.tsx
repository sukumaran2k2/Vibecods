import styles from './Footer.module.css';
import Link from 'next/link';

const NAV_LINKS = [
  { label: 'About',       href: '#about' },
  { label: 'Services',    href: '#services' },
  { label: 'Work',        href: '#projects' },
  { label: 'Toolkit',     href: '#skills' },
  { label: 'Process',     href: '#testimonials' },
  { label: 'Journal',     href: '#blog' },
  { label: 'Contact',     href: '#contact' },
];

const SERVICE_LINKS = [
  { label: 'Web Development',     href: '#services' },
  { label: 'UI/UX Design',        href: '#services' },
  { label: 'E-Commerce',          href: '#services' },
  { label: 'SEO Optimization',    href: '#services' },
  { label: 'API Development',     href: '#services' },
  { label: 'Maintenance',         href: '#services' },
];

const SOCIALS = [
  { label: 'GitHub',   href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Twitter',  href: '#' },
  { label: 'Dribbble', href: '#' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.wordmark} aria-label="Vibecods — Home">
              <span className={styles.wordmarkText}>Vibecods</span>
              <span className={styles.wordmarkDot} aria-hidden="true" />
            </Link>
            <p className={styles.tagline}>
              An independent full‑stack practice by Sukumaran, based in Chennai.
              Currently taking on new client projects.
            </p>
          </div>

          <div className={styles.linkCol}>
            <span className={styles.colLabel}>Index</span>
            <ul>
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className={styles.link}>{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.linkCol}>
            <span className={styles.colLabel}>Services</span>
            <ul>
              {SERVICE_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className={styles.link}>{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.linkCol}>
            <span className={styles.colLabel}>Elsewhere</span>
            <ul>
              {SOCIALS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className={styles.link}
                    id={`footer-social-${label.toLowerCase()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label}
                    <span className={styles.ext} aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.colophon}>
          <p className={styles.copyright}>
            © {year} Sukumaran S. &nbsp;·&nbsp; All rights reserved.
          </p>
          <p className={styles.setInFraunces}>
            Set in <em>Fraunces</em> &amp; Inter. Hand‑built with Next.js.
          </p>
          <div className={styles.bottomLinks}>
            <a href="#" className={styles.link} id="footer-privacy">Privacy</a>
            <a href="#" className={styles.link} id="footer-terms">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
