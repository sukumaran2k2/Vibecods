'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import styles from './Hero.module.css';

/* ════════════════════════════════════════════════════════════════════
   Single-source-of-truth 30° Isometric Projection (viewBox 640 × 500)
   Every HTML card (transform-origin: 0 0 + exact CSS matrix) and every
   SVG grid line, copper circuit path, traveling pulse, node ring, cube,
   and port pin derives from the same (X, Y, Z) -> 0.0000px snap error.
   ════════════════════════════════════════════════════════════════════ */

const VIEW_W = 640;
const VIEW_H = 500;
const COS30 = Math.cos(Math.PI / 6); // 0.8660254
const SIN30 = Math.sin(Math.PI / 6); // 0.5
const OX = 258.51;
const OY = 282.0;

type Vec3 = readonly [number, number, number];
type Vec2 = readonly [number, number];

function iso(x: number, y: number, z = 0): Vec2 {
  return [
    +(OX + (x - y) * COS30).toFixed(2),
    +(OY + (x + y) * SIN30 - z).toFixed(2),
  ];
}

function polyline(points: readonly Vec3[]): string {
  return points
    .map(([x, y, z], i) => {
      const [sx, sy] = iso(x, y, z);
      return `${i === 0 ? 'M' : 'L'}${sx} ${sy}`;
    })
    .join(' ');
}

function wallStyle(x: number, y: number, zTop: number, w: number, h: number): CSSProperties {
  const [sx, sy] = iso(x, y, zTop);
  return {
    left: `${((sx / VIEW_W) * 100).toFixed(3)}%`,
    top: `${((sy / VIEW_H) * 100).toFixed(3)}%`,
    width: `${((w / VIEW_W) * 100).toFixed(3)}%`,
    height: `${((h / VIEW_H) * 100).toFixed(3)}%`,
  };
}

function floorStyle(x: number, y: number, w: number, d: number): CSSProperties {
  const [sx, sy] = iso(x, y, 0);
  return {
    left: `${((sx / VIEW_W) * 100).toFixed(3)}%`,
    top: `${((sy / VIEW_H) * 100).toFixed(3)}%`,
    width: `${((w / VIEW_W) * 100).toFixed(3)}%`,
    height: `${((d / VIEW_H) * 100).toFixed(3)}%`,
  };
}

const LAYOUT = {
  miniProfile: wallStyle(-38, -28, 224, 64, 44),
  dashboard:   wallStyle(44, -44, 212, 204, 142),
  wireframe:   wallStyle(176, -138, 240, 100, 86),
  commandBar:  wallStyle(152, -78, 220, 118, 20),
  storefront:  wallStyle(-124, 68, 152, 144, 119),
  sparkline:   wallStyle(196, 14, 150, 96, 68),
  floorBadge:  floorStyle(-114, 128, 58, 30),
  mobile:      floorStyle(-24, 126, 60, 106),
  code:        floorStyle(72, 46, 84, 63),
  floorTileA:  floorStyle(76, 134, 66, 54),
  floorTileB:  floorStyle(174, 92, 66, 54),
};

const GRID_PATHS: string[] = [];
for (let y = -120; y <= 250; y += 50) {
  GRID_PATHS.push(polyline([[-140, y, 0], [310, y, 0]]));
}
for (let x = -140; x <= 310; x += 50) {
  GRID_PATHS.push(polyline([[x, -120, 0], [x, 250, 0]]));
}

const CONNECTORS = {
  miniToDash:       polyline([[26, -28, 198], [44, -28, 198], [44, -44, 198]]),
  dashToCmd:        polyline([[122, -44, 212], [122, -78, 212], [152, -78, 212]]),
  storeToBadge:     polyline([[-70, 68, 33], [-70, 68, 0], [-70, 128, 0]]),
  badgeToRing1:     polyline([[-70, 158, 0], [-70, 192, 0]]),
  ring1Stub:        polyline([[-70, 192, 0], [-70, 218, 0]]),
  ring1ToMobile:    polyline([[-70, 192, 0], [-24, 192, 0]]),
  stream1:          polyline([[20, 68, 108], [44, 68, 108], [44, -44, 108]]),
  stream2:          polyline([[20, 68, 94], [44, 68, 94], [44, -44, 94]]),
  stream3:          polyline([[20, 68, 80], [48, 68, 80], [48, 68, 0], [72, 68, 0]]),
  stream4:          polyline([[20, 68, 66], [36, 68, 66], [36, 68, 0], [36, 86, 0], [72, 86, 0]]),
  mobileToCube:     polyline([[36, 164, 0], [56, 164, 0]]),
  cubeToTileA:      polyline([[56, 164, 0], [76, 164, 0]]),
  codeToRing2:      polyline([[156, 86, 0], [156, 118, 0]]),
  ring2ToTileA:     polyline([[156, 118, 0], [120, 118, 0], [120, 134, 0]]),
  ring2ToTileB:     polyline([[156, 118, 0], [174, 118, 0]]),
  tileBToWireframe: polyline([[240, 118, 0], [276, 118, 0], [276, -138, 0], [276, -138, 154]]),
  dashToSparkline:  polyline([[248, -44, 108], [248, 14, 108]]),
};

const PINS = {
  ring1:          iso(-70, 192, 0),
  ring2:          iso(156, 118, 0),
  cube:           iso(56, 164, 0),
  orbital:        iso(16, 4, 146),
  miniRight:      iso(26, -28, 198),
  dashLeftMini:   iso(44, -44, 198),
  dashTopCmd:     iso(122, -44, 212),
  cmdLeft:        iso(152, -78, 212),
  storeBottom:    iso(-70, 68, 33),
  badgeTop:       iso(-70, 128, 0),
  badgeBottom:    iso(-70, 158, 0),
  mobileLeft:     iso(-24, 192, 0),
  mobileRight:    iso(36, 164, 0),
  tileALeft:      iso(76, 164, 0),
  tileATop:       iso(120, 134, 0),
  tileBLeft:      iso(174, 118, 0),
  tileBRight:     iso(240, 118, 0),
  wireBR:         iso(276, -138, 154),
  storeRight1:    iso(20, 68, 108),
  storeRight2:    iso(20, 68, 94),
  storeRight3:    iso(20, 68, 80),
  storeRight4:    iso(20, 68, 66),
  dashLeft1:      iso(44, -44, 108),
  dashLeft2:      iso(44, -44, 94),
  codeLeft1:      iso(72, 68, 0),
  codeLeft2:      iso(72, 86, 0),
  codeRight:      iso(156, 86, 0),
  dashRightSpark: iso(248, -44, 108),
};

const ALL_PINS: readonly Vec2[] = [
  PINS.miniRight,
  PINS.dashLeftMini,
  PINS.dashTopCmd,
  PINS.cmdLeft,
  PINS.storeBottom,
  PINS.badgeTop,
  PINS.badgeBottom,
  PINS.mobileLeft,
  PINS.mobileRight,
  PINS.tileALeft,
  PINS.tileATop,
  PINS.tileBLeft,
  PINS.tileBRight,
  PINS.wireBR,
  PINS.storeRight1,
  PINS.storeRight2,
  PINS.storeRight3,
  PINS.storeRight4,
  PINS.dashLeft1,
  PINS.dashLeft2,
  PINS.codeLeft1,
  PINS.codeLeft2,
  PINS.codeRight,
  PINS.dashRightSpark,
];

// Single-layer pulse wire (no GPU filter passes, half the DOM/SVG nodes of dual tail+head)
function PulseWire({
  d,
  duration,
  delay,
  dashed = false,
  animate = true,
}: {
  d: string;
  duration?: string;
  delay?: string;
  dashed?: boolean;
  animate?: boolean;
}) {
  return (
    <g>
      <path
        d={d}
        className={dashed ? styles.wireDash : styles.wireRail}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {animate && (
        <path
          d={d}
          pathLength={100}
          className={styles.wirePulse}
          style={{
            '--pulse-dur': duration ?? '3s',
            '--pulse-delay': delay ?? '0s',
          } as CSSProperties}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

function RingEllipse({
  at,
  rx,
  ry,
  delay = '0s',
}: {
  at: Vec2;
  rx: number;
  ry: number;
  delay?: string;
}) {
  return (
    <g style={{ transformOrigin: `${at[0]}px ${at[1]}px`, '--ripple-delay': delay } as CSSProperties}>
      <ellipse cx={at[0]} cy={at[1]} rx={rx} ry={ry} className={styles.ringRipple} />
      <ellipse
        cx={at[0]}
        cy={at[1]}
        rx={rx}
        ry={ry}
        stroke="#B8622B"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        fill="#FDFCF9"
        fillOpacity="0.82"
      />
      <ellipse cx={at[0]} cy={at[1]} rx={rx * 0.36} ry={ry * 0.36} fill="#B8622B" />
    </g>
  );
}

function IsoCube({ at, r = 11 }: { at: Vec2; r?: number }) {
  const dx = r * COS30;
  const dy = r * SIN30;
  const [cx, cy] = at;
  return (
    <g stroke="#B8622B" strokeWidth="1.2" strokeLinejoin="round">
      <polygon
        points={`${cx},${cy - r} ${cx + dx},${cy - dy} ${cx + dx},${cy + dy} ${cx},${cy + r} ${cx - dx},${cy + dy} ${cx - dx},${cy - dy}`}
        fill="#FDFCF9"
        fillOpacity="0.92"
      />
      <path d={`M${cx - dx} ${cy - dy} L${cx} ${cy} L${cx + dx} ${cy - dy} M${cx} ${cy} L${cx} ${cy + r}`} />
      <circle cx={cx} cy={cy} r="2.2" fill="#E58A4E" stroke="none" className={styles.livePulse} />
    </g>
  );
}

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function subscribePageVisibility(callback: () => void) {
  document.addEventListener('visibilitychange', callback);
  return () => document.removeEventListener('visibilitychange', callback);
}

function getPageHiddenSnapshot() {
  return document.visibilityState === 'hidden';
}

function getPageHiddenServerSnapshot() {
  return false;
}

export default function HeroScene() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const pageHidden = useSyncExternalStore(
    subscribePageVisibility,
    getPageHiddenSnapshot,
    getPageHiddenServerSnapshot,
  );
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = sceneRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '80px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const paused = userPaused ?? prefersReducedMotion;
  const suspended = paused || !inView || pageHidden;

  return (
    <div className={styles.stickerStage}>
      <div
        ref={sceneRef}
        className={styles.composition}
        aria-hidden="true"
        data-paused={suspended ? 'true' : undefined}
      >
        {/* Layer 1: Isometric floor grid & back/floor copper circuits */}
        <svg
          className={styles.svgBack}
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g className={styles.isoGridLines} strokeWidth="0.9">
            {GRID_PATHS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>

          {/* Back wall & perimeter circuits (pulses reserved for primary visible routes) */}
          <PulseWire d={CONNECTORS.miniToDash} dashed animate={false} />
          <PulseWire d={CONNECTORS.dashToCmd} duration="3.4s" delay="0.9s" dashed />
          <PulseWire d={CONNECTORS.tileBToWireframe} duration="4.8s" delay="1.6s" dashed />
          <PulseWire d={CONNECTORS.dashToSparkline} animate={false} />

          {/* Floor flowing circuits */}
          <PulseWire d={CONNECTORS.storeToBadge} duration="3.6s" delay="0s" />
          <PulseWire d={CONNECTORS.badgeToRing1} animate={false} />
          <path d={CONNECTORS.ring1Stub} className={styles.wireDashStatic} />
          <PulseWire d={CONNECTORS.ring1ToMobile} duration="2.8s" delay="1.1s" />
          <PulseWire d={CONNECTORS.mobileToCube} duration="2.6s" delay="0.4s" />
          <PulseWire d={CONNECTORS.cubeToTileA} animate={false} />
          <PulseWire d={CONNECTORS.codeToRing2} animate={false} />
          <PulseWire d={CONNECTORS.ring2ToTileA} duration="3.2s" delay="1.4s" />
          <PulseWire d={CONNECTORS.ring2ToTileB} duration="2.8s" delay="0.7s" />

          {/* Concentric floor target rings with ripple pulses */}
          <RingEllipse at={PINS.ring1} rx={11} ry={6.5} delay="0s" />
          <RingEllipse at={PINS.ring2} rx={10} ry={5.8} delay="1.8s" />

          {/* Floating 3D copper orbital ribbon arc */}
          <g className={styles.orbitalArc}>
            <g transform={`translate(${PINS.orbital[0] - 16} ${PINS.orbital[1] - 16})`}>
              <path
                d="M4 18 C4 6, 28 6, 28 18 L28 28 C28 16, 4 16, 4 28 Z"
                fill="#E58A4E"
                fillOpacity="0.3"
                stroke="#B8622B"
                strokeWidth="1.2"
              />
              <path
                d="M2 23 C2 35, 30 35, 30 23"
                stroke="#B8622B"
                strokeWidth="1.2"
                strokeOpacity="0.65"
                fill="none"
              />
            </g>
          </g>
        </svg>

        {/* Layer 2: Upright back cards */}
        <div className={styles.partMiniProfile} style={LAYOUT.miniProfile}>
          <div className={styles.miniProfileThumb} />
          <div className={styles.miniProfileLines}>
            <span className={styles.lineShort} />
            <span className={styles.lineLong} />
            <span className={styles.lineAccent} />
          </div>
        </div>

        <div className={styles.partWireframe} style={LAYOUT.wireframe}>
          <div className={styles.wireHeader}>
            <span className={styles.wireBadge} />
            <span>wireframe.fig</span>
          </div>
          <div className={styles.wireMedia}>
            <Image
              src="/hero-part-wireframe.jpg"
              alt=""
              fill
              sizes="(max-width: 960px) 22vw, 120px"
              className={styles.partImg}
            />
          </div>
        </div>

        {/* Layer 3: Flat floor-plane cards (Z = 0) */}
        <div className={styles.partFloorBadge} style={LAYOUT.floorBadge}>
          <span className={`${styles.floorAvatar} ${styles.livePulse}`} />
          <div className={styles.floorLines}>
            <span className={styles.lineShort} />
            <span className={styles.lineAccent} />
          </div>
        </div>

        <div className={styles.partCode} style={LAYOUT.code}>
          <div className={styles.codeMedia}>
            <Image
              src="/hero-part-code.jpg"
              alt=""
              fill
              sizes="(max-width: 960px) 24vw, 130px"
              className={styles.partImg}
            />
          </div>
        </div>

        <div className={styles.partFloorTileA} style={LAYOUT.floorTileA}>
          <div className={styles.tileBarsRow}>
            <span className={styles.tileLoad1} />
            <span />
            <span />
          </div>
          <div className={styles.tilePill} />
        </div>

        <div className={styles.partFloorTileB} style={LAYOUT.floorTileB}>
          <div className={styles.tileBoxes}>
            <span className={styles.tileSyncA} />
            <span className={styles.tileSyncB} />
          </div>
          <div className={styles.tileBarBottom} />
        </div>

        <div className={styles.partMobile} style={LAYOUT.mobile}>
          <div className={styles.phoneNotch} />
          <div className={styles.mobileMedia}>
            <Image
              src="/hero-part-mobile.jpg"
              alt=""
              fill
              sizes="(max-width: 960px) 22vw, 120px"
              className={styles.partImg}
              fetchPriority="high"
              loading="eager"
            />
          </div>
        </div>

        {/* Layer 4: Centerpiece Live Dark Dashboard & Floating Wall Parts */}
        <div className={styles.partDashboard} style={LAYOUT.dashboard}>
          <div className={styles.dashTopBar}>
            <span className={styles.macDots}>
              <span />
              <span />
              <span />
            </span>
            <span className={styles.dashAddress}>vibecods.com / studio</span>
            <span className={styles.dashPill}>
              <span className={`${styles.liveTinyDot} ${styles.livePulse}`} />
              Live
            </span>
          </div>

          <div className={styles.dashBodyGrid}>
            <div className={styles.dashSidebar}>
              <span className={styles.dashNavActive} />
              <span className={styles.dashNavItem} />
              <span className={styles.dashNavItem} />
              <span className={styles.dashNavItem} />
              <span className={styles.dashNavItem} />
            </div>

            <div className={styles.dashMain}>
              <div className={styles.dashKpiRow}>
                <div className={styles.dashTile}>
                  <span className={styles.dashTileLabel}>Revenue</span>
                  <span className={styles.dashTileVal}>$148.9k</span>
                </div>
                <div className={styles.dashTile}>
                  <span className={styles.dashTileLabel}>ROAS</span>
                  <span className={styles.dashTileVal}>4.2x</span>
                </div>
                <div className={styles.dashTile}>
                  <span className={styles.dashTileLabel}>Score</span>
                  <span className={styles.dashTileValAccent}>99</span>
                </div>
              </div>

              <div className={styles.dashChartsRow}>
                <div className={styles.dashAreaCard}>
                  <svg viewBox="0 0 180 76" className={styles.dashAreaSvg} fill="none">
                    <defs>
                      <linearGradient id="heroDashFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#E0894F" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#E0894F" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <line x1="0" y1="22" x2="180" y2="22" stroke="rgba(255,255,255,0.06)" />
                    <line x1="0" y1="48" x2="180" y2="48" stroke="rgba(255,255,255,0.06)" />
                    <path
                      d="M4 62 C26 56, 36 38, 56 44 C76 50, 88 24, 110 30 C132 36, 148 16, 176 12 L176 74 L4 74 Z"
                      fill="url(#heroDashFill)"
                    />
                    <path
                      d="M4 62 C26 56, 36 38, 56 44 C76 50, 88 24, 110 30 C132 36, 148 16, 176 12"
                      stroke="#E58A4E"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeOpacity="0.55"
                    />
                    <path
                      d="M4 62 C26 56, 36 38, 56 44 C76 50, 88 24, 110 30 C132 36, 148 16, 176 12"
                      pathLength={100}
                      className={styles.chartTrace}
                    />
                    <circle cx="110" cy="30" r="3" fill="#FDFCF9" stroke="#E58A4E" strokeWidth="1.5" />
                    <circle cx="176" cy="12" r="5" fill="#E58A4E" className={styles.chartHeadPing} />
                    <circle cx="176" cy="12" r="2.8" fill="#FFB878" />
                  </svg>
                </div>

                <div className={styles.dashSideWidgets}>
                  <div className={styles.dashMiniBars}>
                    <span className={styles.eqBar1} />
                    <span className={styles.eqBar2} />
                    <span className={styles.eqBar3} />
                    <span className={styles.eqBar4} />
                    <span className={styles.eqBar5} />
                  </div>
                  <div className={styles.dashDonut} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.partCommandBar} style={LAYOUT.commandBar}>
          <span className={`${styles.cmdDot} ${styles.livePulse}`} />
          <span className={styles.cmdText}>
            deploy --prod
            <span className={styles.cmdCursor} />
          </span>
          <span className={styles.cmdStatus}>OK</span>
        </div>

        <div className={styles.partStorefront} style={LAYOUT.storefront}>
          <div className={styles.miniBrowserBar}>
            <span className={styles.macDots}>
              <span />
              <span />
              <span />
            </span>
            <span className={styles.miniBarUrl}>atelier.store</span>
          </div>
          <div className={styles.storefrontMedia}>
            <Image
              src="/hero-part-storefront.jpg"
              alt=""
              fill
              sizes="(max-width: 960px) 32vw, 180px"
              className={styles.partImg}
            />
          </div>
        </div>

        <div className={styles.partSparkline} style={LAYOUT.sparkline}>
          <div className={styles.sparkHeader}>
            <span className={styles.sparkTitle}>Conversion</span>
            <span className={styles.sparkDelta}>+42.8%</span>
          </div>
          <svg viewBox="0 0 120 42" className={styles.sparkSvg} fill="none">
            <defs>
              <linearGradient id="heroSparkFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#B8622B" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#B8622B" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M2 34 C18 30, 26 22, 44 25 C62 28, 72 13, 90 16 C104 18, 110 8, 118 5 L118 41 L2 41 Z"
              fill="url(#heroSparkFill)"
            />
            <path
              d="M2 34 C18 30, 26 22, 44 25 C62 28, 72 13, 90 16 C104 18, 110 8, 118 5"
              stroke="#B8622B"
              strokeWidth="1.9"
              strokeOpacity="0.5"
              strokeLinecap="round"
            />
            <path
              d="M2 34 C18 30, 26 22, 44 25 C62 28, 72 13, 90 16 C104 18, 110 8, 118 5"
              pathLength={100}
              className={styles.sparkTrace}
            />
            <circle cx="118" cy="5" r="2.6" fill="#B8622B" />
          </svg>
          <div className={styles.sparkFoot}>
            <span>LCP 0.8s</span>
            <span>99.9% SLA</span>
          </div>
        </div>

        {/* Layer 5: Foreground active data streams, wireframe cube & static crisp port pins */}
        <svg
          className={styles.svgFront}
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <PulseWire d={CONNECTORS.stream1} duration="2.8s" delay="0s" />
          <PulseWire d={CONNECTORS.stream2} duration="3.2s" delay="0.8s" />
          <PulseWire d={CONNECTORS.stream3} duration="3.4s" delay="0.4s" />
          <PulseWire d={CONNECTORS.stream4} duration="3.8s" delay="1.2s" />

          <IsoCube at={PINS.cube} r={11} />

          <g>
            {ALL_PINS.map(([cx, cy], i) => (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r="2.75"
                fill="#B8622B"
                stroke="#FDFCF9"
                strokeWidth="1"
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Accessible Pause/Play control for continuous motion (WCAG 2.2.2) */}
      <button
        type="button"
        className={styles.motionToggle}
        onClick={() => setUserPaused(!paused)}
      >
        {paused ? (
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        ) : (
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </svg>
        )}
        <span>{paused ? 'Play animation' : 'Pause animation'}</span>
      </button>
    </div>
  );
}
