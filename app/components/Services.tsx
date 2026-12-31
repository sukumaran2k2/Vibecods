import Image from "next/image";
import Link from "next/link";
import styles from "./Services.module.css";
import { SERVICES, type Service } from "@/lib/data";

type CardSpan = "wide" | "wideRow2" | "medium" | "expanded";
type CardTheme = "blue" | "green" | "yellow" | "lavender" | "cyan" | "slate";

interface BentoConfig {
  id: string;
  span: CardSpan;
  theme: CardTheme;
}

const BENTO_ORDER: BentoConfig[] = [
  { id: "web-dev", span: "wide", theme: "blue" },
  { id: "ecommerce", span: "medium", theme: "green" },
  { id: "ui-ux", span: "medium", theme: "yellow" },
  { id: "digital-marketing", span: "wideRow2", theme: "lavender" },
  { id: "seo", span: "expanded", theme: "cyan" },
  { id: "maintenance", span: "expanded", theme: "slate" },
];

function ArrowDownRight() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 7l10 10" />
      <path d="M17 7v10H7" />
    </svg>
  );
}

function SwapGlyph() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 16V4m0 0L3 8m4-4l4 4" />
      <path d="M17 8v12m0 0l4-4m-4 4l-4-4" />
    </svg>
  );
}

function ServiceMockup({ id }: { id: string }) {
  switch (id) {
    case "web-dev":
      return (
        <div className={`${styles.visual} ${styles.visualDevices}`} aria-hidden="true">
          {/* Back desktop/tablet window */}
          <div className={styles.tabletBack}>
            <div className={styles.browserTop}>
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.dot} />
            </div>
            <div className={styles.screenMedia}>
              <Image
                src="/webdev-desktop-ui.jpg"
                alt=""
                fill
                sizes="260px"
                className={styles.screenImg}
              />
            </div>
          </div>

          {/* Center laptop */}
          <div className={styles.laptopWrap}>
            <div className={styles.laptopScreen}>
              <div className={styles.laptopCamera} />
              <div className={styles.screenMedia}>
                <Image
                  src="/webdev-laptop-ui.jpg"
                  alt=""
                  fill
                  sizes="300px"
                  className={styles.screenImg}
                />
              </div>
            </div>
            <div className={styles.laptopBase}>
              <div className={styles.laptopNotch} />
            </div>
          </div>

          {/* Front mobile phone */}
          <div className={styles.phoneFront}>
            <div className={styles.phoneSpeaker} />
            <div className={styles.screenMedia}>
              <Image
                src="/webdev-mobile-ui.jpg"
                alt=""
                fill
                sizes="140px"
                className={styles.screenImg}
              />
            </div>
          </div>
        </div>
      );

    case "ecommerce":
      return (
        <div className={`${styles.visual} ${styles.visualDualPhones}`} aria-hidden="true">
          <div className={`${styles.miniPhone} ${styles.miniPhoneLeft}`}>
            <div className={styles.phoneSpeaker} />
            <div className={styles.storeScreen}>
              <div className={styles.storeHeader}>
                <span className={styles.storeLogo}>LUKE</span>
                <span className={styles.storeBag}>2</span>
              </div>
              <div className={styles.storeThumbWrap}>
                <Image
                  src="/luke-fashion-preview.png"
                  alt=""
                  fill
                  sizes="140px"
                  className={styles.screenImg}
                />
              </div>
              <div className={styles.storeMeta}>
                <span className={styles.storeTitle}>Summer Linen</span>
                <span className={styles.storePrice}>₹2,499</span>
              </div>
              <div className={styles.storeCta}>Add to Bag</div>
            </div>
          </div>

          <div className={styles.swapBadge}>
            <SwapGlyph />
          </div>

          <div className={`${styles.miniPhone} ${styles.miniPhoneRight}`}>
            <div className={styles.phoneSpeaker} />
            <div className={styles.checkoutScreen}>
              <div className={styles.checkoutTop}>Checkout</div>
              <div className={styles.checkoutAmount}>₹4,299</div>
              <div className={styles.checkoutMethods}>
                <span className={styles.methodActive}>UPI / GPay</span>
                <span className={styles.methodIdle}>Razorpay</span>
              </div>
              <div className={styles.checkoutLine} />
              <div className={styles.checkoutBtn}>Pay Now ✓</div>
            </div>
          </div>
        </div>
      );

    case "ui-ux":
      return (
        <div className={`${styles.visual} ${styles.visualComparison}`} aria-hidden="true">
          <div className={`${styles.boardFrame} ${styles.boardDark}`}>
            <div className={styles.boardTop}>
              <span className={styles.boardTag}>Wireframe</span>
            </div>
            <div className={styles.wireHero}>
              <span className={styles.wireLineLg} />
              <span className={styles.wireLineSm} />
              <span className={styles.wireBtn} />
            </div>
            <div className={styles.wireGrid}>
              <span className={styles.wireBox} />
              <span className={styles.wireBox} />
            </div>
          </div>

          <div className={styles.swapBadge}>
            <SwapGlyph />
          </div>

          <div className={`${styles.boardFrame} ${styles.boardLight}`}>
            <div className={styles.boardTop}>
              <span className={styles.boardTagLight}>Final UI</span>
            </div>
            <div className={styles.screenMedia}>
              <Image
                src="/urbannest-preview.png"
                alt=""
                fill
                sizes="180px"
                className={styles.screenImg}
              />
            </div>
          </div>
        </div>
      );

    case "digital-marketing":
      return (
        <div className={`${styles.visual} ${styles.visualMarketing}`} aria-hidden="true">
          <div className={styles.floatingPanel}>
            <div className={styles.panelHead}>Campaign Setup</div>
            <div className={styles.panelField}>
              <span className={styles.panelLabel}>Attribution</span>
              <span className={styles.panelValue}>GA4 + Meta Pixel</span>
            </div>
            <div className={styles.panelToggleRow}>
              <span className={styles.panelLabel}>Retargeting</span>
              <span className={styles.toggleOn} />
            </div>
            <div className={styles.panelToggleRow}>
              <span className={styles.panelLabel}>A/B Creative</span>
              <span className={styles.toggleOn} />
            </div>
          </div>

          <div className={styles.marketingLaptop}>
            <div className={styles.marketingScreen}>
              <div className={styles.dashNav}>
                <span className={styles.dashBrand}>Growth Studio</span>
                <span className={styles.dashLive}>● Live ROAS 4.2x</span>
              </div>
              <div className={styles.dashBody}>
                <div className={styles.dashMetric}>
                  <span className={styles.dashKpi}>-35%</span>
                  <span className={styles.dashSub}>Avg. CPA</span>
                </div>
                <div className={styles.dashBars}>
                  <span style={{ height: "38%" }} />
                  <span style={{ height: "54%" }} />
                  <span style={{ height: "48%" }} />
                  <span style={{ height: "76%" }} />
                  <span style={{ height: "94%" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case "seo":
      return (
        <div className={`${styles.visual} ${styles.visualCompact}`} aria-hidden="true">
          <div className={styles.seoPanel}>
            <div className={styles.seoHeader}>
              <span className={styles.seoScore}>99</span>
              <div className={styles.seoLabels}>
                <span className={styles.seoTitle}>Core Web Vitals</span>
                <span className={styles.seoSub}>LCP 1.1s · CLS 0.00</span>
              </div>
            </div>
            <div className={styles.seoRanks}>
              <span className={styles.seoRankBadge}>#1 Search</span>
              <span className={styles.seoRankText}>Schema + Speed Verified</span>
            </div>
          </div>
        </div>
      );

    case "maintenance":
    default:
      return (
        <div className={`${styles.visual} ${styles.visualCompact}`} aria-hidden="true">
          <div className={styles.uptimePanel}>
            <div className={styles.uptimeTop}>
              <span className={styles.uptimeDot} />
              <span className={styles.uptimeVal}>99.98% Uptime</span>
              <span className={styles.uptimeSla}>&lt;2h SLA</span>
            </div>
            <div className={styles.uptimeBars}>
              {Array.from({ length: 14 }).map((_, idx) => (
                <span key={idx} className={styles.uptimeTick} />
              ))}
            </div>
          </div>
        </div>
      );
  }
}

export default function Services() {
  const serviceMap = new Map<string, Service>(SERVICES.map((s) => [s.id, s]));

  const orderedServices = BENTO_ORDER.map((cfg) => {
    const service = serviceMap.get(cfg.id);
    return service ? { ...cfg, service } : null;
  }).filter((entry): entry is BentoConfig & { service: Service } => entry !== null);

  return (
    <section
      className={`section ${styles.services}`}
      id="services"
      aria-label="Services"
    >
      <div className="container">
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className={`eyebrow ${styles.eyebrow}`}>Services</span>
            <h2 className={styles.title}>
              What we can <em>do for you</em>.
            </h2>
          </div>
          <p className={styles.headerText}>
            From web development and SEO to digital marketing and
            e-commerce — every service built end-to-end, in-house.
          </p>
        </div>
      </div>

      <div className={styles.bentoWrap}>
        <div className={styles.bento}>
          {orderedServices.map(({ id, span, theme, service }) => (
            <article
              key={id}
              id={`service-${id}`}
              className={`${styles.card} ${styles[`span_${span}`]} ${styles[`theme_${theme}`]}`}
            >
              <div className={styles.cardInner}>
                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>{service.title}</h3>
                  <p className={styles.cardDesc}>{service.desc}</p>

                  <Link
                    href={`/services/${service.id}`}
                    className={styles.ctaGroup}
                    aria-label={`Learn more about ${service.title}`}
                  >
                    <span className={styles.ctaLabel}>Learn More</span>
                    <span className={styles.ctaIconBox} aria-hidden="true">
                      <ArrowDownRight />
                    </span>
                  </Link>
                </div>

                <ServiceMockup id={service.id} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
