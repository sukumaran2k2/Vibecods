import styles from './Footer.module.css';
import Link from 'next/link';
import Image from 'next/image';

const NAV_LINKS = [
  { label: 'About',       href: '#about' },
  { label: 'Services',    href: '#services' },
  { label: 'Work',        href: '#projects' },
  { label: 'Toolkit',     href: '#skills' },
  { label: 'Process',     href: '#testimonials' },
  { label: 'Blog',        href: '/blog' },
  { label: 'Contact',     href: '#contact' },
];

const SERVICE_LINKS = [
  { label: 'Digital Marketing', href: '/services/digital-marketing' },
  { label: 'Web Development',   href: '/services/web-dev' },
  { label: 'UI/UX Design',      href: '/services/ui-ux' },
  { label: 'E-Commerce',        href: '/services/ecommerce' },
  { label: 'SEO Optimization',  href: '/services/seo' },
  { label: 'API Development',   href: '/services/api' },
  { label: 'Maintenance',       href: '/services/maintenance' },
];

const SOCIALS = [
  { label: 'GitHub',   href: 'https://github.com/sukumaran2k2' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Twitter',  href: '#' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.wordmark} aria-label="Vibecods — Home">
              <Image
                src="/vibecods-logo.webp"
                alt="Vibecods"
                width={140}
                height={36}
                className={`${styles.footerLogo} ${styles.logoLight}`}
              />
              <Image
                src="/vibecods-logo-dark.webp"
                alt="Vibecods"
                width={140}
                height={36}
                className={`${styles.footerLogo} ${styles.logoDark}`}
              />
            </Link>
            <p className={styles.tagline}>
              Web development &amp; digital marketing studio in Chennai.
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
