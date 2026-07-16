import {
  lazy,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type CSSProperties,
  type ReactNode,
} from "react";
import type { ControlDefinition } from "../../catalog/types";
import type { ControlValue } from "../../catalog/types";
import { ControlPanel } from "../../components/preview/ControlPanel";
import { premiumControlSpecs } from "./premiumControlSpecs";

type LoadedModule = {
  default: ComponentType<any>;
};

type PreviewConfig = {
  load: () => Promise<LoadedModule>;
  props?: Record<string, unknown>;
  controls?: ControlDefinition[];
  children?: ReactNode;
  stage?: "background" | "content" | "text" | "wide" | "tall";
  render?: (Component: ComponentType<any>, props: Record<string, unknown>, children?: ReactNode) => ReactNode;
};

const text = "Build expressive interfaces with verified animated components";

const sampleItems = [
  { title: "Design Systems", description: "Reusable UI foundations", id: 1 },
  { title: "Hero Sections", description: "Immersive first screens", id: 2 },
  { title: "Dashboards", description: "Operational interfaces", id: 3 },
];

const previewImagePalettes = [
  ["#0f172a", "#06b6d4", "#a855f7"],
  ["#101827", "#22c55e", "#38bdf8"],
  ["#111827", "#f59e0b", "#ef4444"],
  ["#0b1220", "#94a3b8", "#e2e8f0"],
];

const makePreviewImage = (index: number) => {
  const [base, accent, glow] = previewImagePalettes[index % previewImagePalettes.length];
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="480" height="360" viewBox="0 0 480 360">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${base}"/>
          <stop offset="1" stop-color="#020617"/>
        </linearGradient>
        <radialGradient id="orb" cx="35%" cy="25%" r="62%">
          <stop offset="0" stop-color="${accent}" stop-opacity="0.9"/>
          <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="orb2" cx="78%" cy="72%" r="58%">
          <stop offset="0" stop-color="${glow}" stop-opacity="0.75"/>
          <stop offset="1" stop-color="${glow}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="480" height="360" fill="url(#bg)"/>
      <rect width="480" height="360" fill="url(#orb)"/>
      <rect width="480" height="360" fill="url(#orb2)"/>
      <path d="M0 268 C82 232 138 286 210 250 C286 212 334 232 480 184 L480 360 L0 360 Z" fill="rgba(255,255,255,0.14)"/>
      <path d="M0 292 C98 258 162 318 246 276 C326 236 382 262 480 224" fill="none" stroke="rgba(255,255,255,0.38)" stroke-width="4"/>
      <circle cx="${96 + index * 22}" cy="${78 + (index % 3) * 24}" r="${24 + (index % 2) * 8}" fill="rgba(255,255,255,0.72)"/>
    </svg>
  `;

  return `data:image/svg+xml;base64,${btoa(svg)}`;
};

const imageItems = Array.from({ length: 8 }, (_, index) => ({
  id: String(index + 1),
  img: makePreviewImage(index),
  image: makePreviewImage(index),
  url: "#",
  height: 260 + (index % 3) * 60,
  title: `Component ${index + 1}`,
  subtitle: "Preview asset",
  handle: "@catalog",
  location: "UI library",
  borderColor: index % 2 ? "#8b5cf6" : "#06b6d4",
  gradient: "linear-gradient(135deg, #06b6d4, #8b5cf6)",
}));

const icon = <span className="sample-icon">+</span>;
const inlineLogoUrl =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='132' height='32' viewBox='0 0 132 32'%3E%3Ctext x='0' y='23' fill='white' font-family='system-ui,Arial,sans-serif' font-size='18' font-weight='800'%3EBUI%3C/text%3E%3C/svg%3E";
const inlineDarkLogoUrl =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='132' height='32' viewBox='0 0 132 32'%3E%3Ctext x='0' y='23' fill='%23120F17' font-family='system-ui,Arial,sans-serif' font-size='18' font-weight='800'%3EBUI%3C/text%3E%3C/svg%3E";
const profileAvatarUrl =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='720' height='900' viewBox='0 0 720 900'%3E%3Crect width='720' height='900' fill='%230f172a'/%3E%3Ccircle cx='360' cy='270' r='118' fill='%2394a3b8'/%3E%3Cpath d='M245 304c40 58 190 58 230 0v145c-52 78-178 78-230 0z' fill='%2364748b'/%3E%3Cpath d='M150 850c28-210 140-320 210-320s182 110 210 320z' fill='%231e293b'/%3E%3Cpath d='M245 545c38 38 192 38 230 0l56 305H189z' fill='%23334155'/%3E%3C/svg%3E";
const metallicShapeUrl =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='900' viewBox='0 0 900 900'%3E%3Crect width='900' height='900' fill='none'/%3E%3Cg fill='none' stroke='%23d7dde8' stroke-width='68' stroke-linecap='round' stroke-linejoin='round'%3E%3Cellipse cx='450' cy='450' rx='330' ry='118'/%3E%3Cellipse cx='450' cy='450' rx='330' ry='118' transform='rotate(60 450 450)'/%3E%3Cellipse cx='450' cy='450' rx='330' ry='118' transform='rotate(120 450 450)'/%3E%3C/g%3E%3Ccircle cx='450' cy='450' r='62' fill='%23d7dde8'/%3E%3C/svg%3E";
const logoLoopItems = ["A", "G", "B", "V", "S", "R"].map((label) => ({
  node: <span className="logo-loop-mark">{label}</span>,
  title: label,
}));

const hyperspeedPresetOptions: Record<string, Record<string, unknown>> = {
  one: {},
  two: {
    distortion: "xyDistortion",
    speedUp: 2.6,
    colors: {
      roadColor: 0x080816,
      islandColor: 0x11111f,
      background: 0x050510,
      shoulderLines: 0xff2bd6,
      brokenLines: 0x22d3ee,
      leftCars: [0xff2bd6, 0x8b5cf6, 0x22d3ee],
      rightCars: [0x06b6d4, 0x4f46e5, 0xf59e0b],
      sticks: 0xff2bd6,
    },
  },
  three: {
    distortion: "mountainDistortion",
    speedUp: 1.8,
    colors: {
      roadColor: 0x100d06,
      islandColor: 0x1f1608,
      background: 0x050403,
      shoulderLines: 0xfbbf24,
      brokenLines: 0xf97316,
      leftCars: [0xfbbf24, 0xf97316, 0xffffff],
      rightCars: [0xfacc15, 0xfb923c, 0xfef3c7],
      sticks: 0xfbbf24,
    },
  },
  four: {
    distortion: "turbulentDistortionStill",
    speedUp: 2.2,
    colors: {
      roadColor: 0x050508,
      islandColor: 0x0f172a,
      background: 0x020617,
      shoulderLines: 0xffffff,
      brokenLines: 0x94a3b8,
      leftCars: [0xffffff, 0xa855f7, 0x22d3ee],
      rightCars: [0x22c55e, 0x38bdf8, 0xffffff],
      sticks: 0x94a3b8,
    },
  },
  five: {
    distortion: "LongRaceDistortion",
    speedUp: 3,
    colors: {
      roadColor: 0x020617,
      islandColor: 0x0b1220,
      background: 0x020617,
      shoulderLines: 0x38bdf8,
      brokenLines: 0xffffff,
      leftCars: [0x38bdf8, 0x22c55e, 0x818cf8],
      rightCars: [0xf43f5e, 0xfb7185, 0xffffff],
      sticks: 0x38bdf8,
    },
  },
  six: {
    distortion: "deepDistortion",
    speedUp: 2.4,
    colors: {
      roadColor: 0x070711,
      islandColor: 0x151527,
      background: 0x02020a,
      shoulderLines: 0xa855f7,
      brokenLines: 0x06b6d4,
      leftCars: [0xa855f7, 0x06b6d4, 0xf0abfc],
      rightCars: [0x14b8a6, 0x818cf8, 0xffffff],
      sticks: 0xa855f7,
    },
  },
};

const makeRange = (
  key: string,
  label: string,
  min: number,
  max: number,
  step: number,
  defaultValue: number,
): ControlDefinition => ({ kind: "range", key, label, min, max, step, defaultValue });

const makeToggle = (key: string, label: string, defaultValue: boolean): ControlDefinition => ({
  kind: "toggle",
  key,
  label,
  defaultValue,
});

const makeColor = (key: string, label: string, defaultValue: string): ControlDefinition => ({
  kind: "color",
  key,
  label,
  defaultValue,
});

const makeText = (key: string, label: string, defaultValue: string): ControlDefinition => ({
  kind: "text",
  key,
  label,
  defaultValue,
});

const labelize = (key: string) =>
  key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

const inferControls = (
  props: Record<string, unknown>,
  stage: NonNullable<PreviewConfig["stage"]>,
): ControlDefinition[] => {
  const inferred: ControlDefinition[] = [];

  for (const [key, value] of Object.entries(props)) {
    if (key === "style" || key === "className" || key === "leftIcon" || key === "rightIcon") continue;

    if (typeof value === "boolean") {
      inferred.push(makeToggle(key, labelize(key), value));
    } else if (typeof value === "number") {
      const max = key.toLowerCase().includes("opacity") ? 1 : Math.max(10, Math.ceil(value * 2 || 10));
      const min = key.toLowerCase().includes("speed") ? 0 : 0;
      const step = Number.isInteger(value) ? 1 : 0.05;
      inferred.push(makeRange(key, labelize(key), min, max, step, value));
    } else if (typeof value === "string") {
      if (/^#[0-9a-f]{6}$/i.test(value)) {
        inferred.push(makeColor(key, labelize(key), value));
      } else if (value.length < 90 && !value.startsWith("http") && !value.startsWith("data:")) {
        inferred.push(makeText(key, labelize(key), value));
      }
    }
  }

  return inferred;
};

const defaultControls: Record<NonNullable<PreviewConfig["stage"]>, ControlDefinition[]> = {
  background: [
    makeRange("previewScale", "Preview scale", 0.75, 1.25, 0.05, 1),
    makeToggle("showOverlay", "Overlay label", true),
  ],
  content: [
    makeRange("previewScale", "Preview scale", 0.75, 1.25, 0.05, 1),
    makeToggle("softBackdrop", "Soft backdrop", true),
  ],
  text: [
    makeRange("previewScale", "Text scale", 0.7, 1.4, 0.05, 1),
    makeColor("textColor", "Text color", "#eef2f7"),
  ],
  wide: [
    makeRange("previewScale", "Preview scale", 0.75, 1.2, 0.05, 1),
    makeToggle("softBackdrop", "Soft backdrop", true),
  ],
  tall: [
    makeRange("previewScale", "Preview scale", 0.75, 1.2, 0.05, 1),
    makeToggle("softBackdrop", "Soft backdrop", true),
  ],
};

const mergePreviewValues = (
  props: Record<string, unknown>,
  values: Record<string, ControlValue>,
) => {
  const next = { ...props };

  for (const [key, value] of Object.entries(values)) {
    if (key.startsWith("preview") || key === "showOverlay" || key === "softBackdrop" || key === "textColor") continue;
    next[key] = value;
  }

  return next;
};

function renderFluidGlass(Component: ComponentType<any>, props: Record<string, unknown>) {
  return (
    <div className="fluid-glass-preview">
      <Component key={JSON.stringify(props)} {...props} />
    </div>
  );
}

function renderGradualBlur(Component: ComponentType<any>, props: Record<string, unknown>) {
  return (
    <div className="gradual-blur-preview">
      <div className="gradual-blur-preview-copy">Scroll Down.</div>
      <div className="gradual-blur-preview-card">
        <strong>Layered content</strong>
        <span>Blurred by the local component</span>
      </div>
      <Component key={JSON.stringify(props)} {...props} />
    </div>
  );
}

function renderScrollTextPreview(Component: ComponentType<any>, props: Record<string, unknown>, children?: ReactNode) {
  return <ScrollTextHarness Component={Component} props={props} children={children} />;
}

function renderClickSparkPreview(Component: ComponentType<any>, props: Record<string, unknown>, children?: ReactNode) {
  return <ClickSparkHarness Component={Component} props={props} children={children} />;
}

function renderImageTrailPreview(Component: ComponentType<any>, props: Record<string, unknown>) {
  return <ImageTrailHarness Component={Component} props={props} />;
}

function renderTargetCursorPreview(Component: ComponentType<any>, props: Record<string, unknown>) {
  return <TargetCursorHarness Component={Component} props={props} />;
}

function renderBubbleMenuPreview(Component: ComponentType<any>, props: Record<string, unknown>) {
  return <BubbleMenuHarness Component={Component} props={props} />;
}

function renderFolderPreview(Component: ComponentType<any>, props: Record<string, unknown>) {
  return <FolderHarness Component={Component} props={props} />;
}

function renderPixelTrailPreview(Component: ComponentType<any>, props: Record<string, unknown>) {
  return (
    <div className="pixel-trail-preview">
      <Component key={JSON.stringify(props)} {...props} />
      <span>Move Cursor.</span>
    </div>
  );
}

function renderHyperspeedPreview(Component: ComponentType<any>, props: Record<string, unknown>) {
  const preset = String(props.preset ?? "one");
  const effectOptions = hyperspeedPresetOptions[preset] ?? hyperspeedPresetOptions.one;

  return <Component key={preset} effectOptions={effectOptions} />;
}

function renderGlassIconsPreview(Component: ComponentType<any>, props: Record<string, unknown>) {
  const rawItems = Array.isArray(props.items) ? props.items : [];
  const iconCount = Math.max(1, Math.min(6, Number(props.iconCount ?? (rawItems.length || 6))));
  const palette = String(props.palette ?? "mixed");
  const colorSequence =
    palette === "cool"
      ? ["blue", "indigo", "purple", "blue", "indigo", "purple"]
      : palette === "warm"
        ? ["orange", "red", "purple", "orange", "red", "purple"]
        : ["blue", "purple", "green", "indigo", "orange", "red"];
  const items = rawItems.slice(0, iconCount).map((item, index) => ({
    ...(item as Record<string, unknown>),
    color: colorSequence[index % colorSequence.length],
  }));

  return <Component key={`${iconCount}-${palette}`} items={items} />;
}

function renderInteractivePointerPreview(Component: ComponentType<any>, props: Record<string, unknown>, children?: ReactNode) {
  return <InteractivePointerHarness Component={Component} props={props} children={children} />;
}

function renderCrosshairPreview(Component: ComponentType<any>, props: Record<string, unknown>) {
  return <CrosshairHarness Component={Component} props={props} />;
}

function renderTextCursorPreview(Component: ComponentType<any>, props: Record<string, unknown>) {
  return <TextCursorHarness Component={Component} props={props} />;
}

function renderCurvedLoopPreview(Component: ComponentType<any>, props: Record<string, unknown>) {
  return (
    <div className="curved-loop-preview">
      <Component key={JSON.stringify(props)} {...props} />
    </div>
  );
}

function renderFallingTextPreview(Component: ComponentType<any>, props: Record<string, unknown>) {
  return (
    <div className="falling-text-preview">
      <Component key={JSON.stringify(props)} {...props} />
    </div>
  );
}

function renderTextPressurePreview(Component: ComponentType<any>, props: Record<string, unknown>) {
  return (
    <div className="text-pressure-preview">
      <Component key={JSON.stringify(props)} {...props} />
    </div>
  );
}

const componentProps: Record<string, Record<string, unknown>> = {
  "animated-content": { children: <button className="sample-button">Animate Me</button>, distance: 120, direction: "vertical" },
  "fade-content": { children: <button className="sample-button">Fade</button> },
  magnet: { children: <button className="sample-button">Hover This</button>, padding: 80 },
  "star-border": { children: "Star Border", as: "button", color: "#8b5cf6" },
  "electric-border": { children: <div className="sample-panel compact">Electric Card</div>, color: "#7df9ff", speed: 1.1, chaos: 0.55 },
  "glare-hover": { children: <div className="sample-panel compact">Hover Me</div>, glareColor: "#ffffff", glareOpacity: 0.22 },
  "pixel-transition": {
    firstContent: <div className="sample-panel compact">First state</div>,
    secondContent: <div className="sample-panel compact alt">Second state</div>,
  },
  "animated-list": {
    items: ["Catalog registry", "Preview controls", "Health checks", "Agent metadata", "Local source"],
    initialSelectedIndex: 1,
    className: "animated-list-preview",
    itemClassName: "animated-list-preview-item",
    displayScrollbar: false,
  },
  "blob-cursor": { fillColor: "#5227FF", trailCount: 3, sizes: [54, 104, 72], innerSizes: [18, 32, 24], useFilter: true },
  "bounce-cards": { images: imageItems.map((item) => item.image) },
  "bubble-menu": {
    logo: <span className="bubble-menu-preview-logo">BUI</span>,
    items: sampleItems.map((item) => ({
      label: item.title,
      href: "#",
      ariaLabel: item.title,
      rotation: item.id % 2 ? -7 : 7,
      hoverStyles: { bgColor: "#8b5cf6", textColor: "#ffffff" },
    })),
    useFixedPosition: false,
    menuBg: "#ffffff",
    menuContentColor: "#111827",
  },
  carousel: {
    items: sampleItems.map((item) => ({ ...item, icon })),
  },
  "chroma-grid": { items: imageItems.slice(0, 6) },
  dock: {
    items: sampleItems.map((item) => ({ icon, label: item.title, onClick: () => undefined })),
  },
  "flowing-menu": {
    items: sampleItems.map((item) => ({ link: "#", text: item.title, image: imageItems[item.id - 1].image })),
  },
  "glass-icons": {
    items: [
      { icon, color: "blue", label: "Design" },
      { icon, color: "purple", label: "Motion" },
      { icon, color: "green", label: "Data" },
      { icon, color: "indigo", label: "Systems" },
      { icon, color: "orange", label: "Charts" },
      { icon, color: "red", label: "Launch" },
    ],
  },
  "gooey-nav": {
    items: sampleItems.map((item) => ({ label: item.title, href: "#" })),
  },
  "infinite-menu": { items: imageItems },
  masonry: { items: imageItems },
  folder: {
    color: "#5227ff",
    size: 1.18,
    items: [
      <span className="folder-paper-preview" key="one">UI</span>,
      <span className="folder-paper-preview" key="two">FX</span>,
      <span className="folder-paper-preview" key="three">3D</span>,
    ],
  },
  stack: {
    randomRotation: false,
    sensitivity: 180,
    sendToBackOnClick: true,
    autoplay: true,
    autoplayDelay: 2600,
    cards: imageItems.slice(0, 4).map((item) => (
      <img className="card-image" src={item.image} alt={item.title} key={item.id} />
    )),
  },
  stepper: {
    children: [
      <div className="sample-panel" key="one">Choose component</div>,
      <div className="sample-panel" key="two">Tune props</div>,
      <div className="sample-panel" key="three">Verify preview</div>,
    ],
  },
  "tilted-card": { imageSrc: imageItems[0].image, altText: "Preview", captionText: "Tilted Card" },
  "profile-card": {
    name: "Javi A. Torres",
    title: "Software Engineer",
    handle: "javicodes",
    status: "Online",
    contactText: "Contact",
    avatarUrl: profileAvatarUrl,
    miniAvatarUrl: profileAvatarUrl,
    enableTilt: false,
    behindGlowEnabled: false,
  },
  "spotlight-card": { children: <div className="sample-panel">Spotlight card</div> },
  "pixel-card": { children: <div className="sample-panel">Pixel card</div> },
  "glass-surface": {
    width: 360,
    height: 118,
    borderRadius: 36,
    backgroundOpacity: 0.18,
    saturation: 1.75,
    brightness: 60,
    blur: 12,
    displace: 0.4,
    children: (
      <span className="glass-surface-preview-copy">
        <strong>Glass Surface</strong>
        <small>Try scrolling.</small>
      </span>
    ),
  },
  "border-glow": {
    animated: true,
    glowRadius: 34,
    borderRadius: 24,
    children: <div className="sample-panel">Border Glow</div>,
  },
  "decay-card": { image: imageItems[0].image, width: 280, height: 360 },
  "magic-bento": {},
  "reflective-card": { useWebcam: false, blurStrength: 10, displacementStrength: 16, glassDistortion: 4 },
  "circular-gallery": { items: imageItems.map((item) => ({ image: item.image, text: item.title })) },
};

const textProps: Record<string, Record<string, unknown>> = {
  "ascii-text": { text: "UI", asciiFontSize: 5 },
  "blur-text": { text },
  "circular-text": { text: "BACKGROUND UI PRO " },
  "count-up": { from: 0, to: 110, duration: 2 },
  "curved-loop": { marqueeText: "REACT BITS + BACKGROUND UI + ", speed: 1.35, curveAmount: 95, direction: "left", interactive: true },
  "decrypted-text": { text: "Verified component preview" },
  "falling-text": {
    text: "React Bits words drop smoothly",
    highlightWords: ["React", "interactive", "smoothly"],
    trigger: "auto",
    gravity: 0.18,
    fontSize: "1.45rem",
  },
  "fuzzy-text": { children: "Fuzzy" },
  "glitch-text": { children: "Glitch Text" },
  "gradient-text": { children: "Gradient Magic", showBorder: true, animationSpeed: 6 },
  "rotating-text": {
    texts: ["Creative", "Reliable", "Reusable"],
    mainClassName: "rotating-text-preview-main",
    rotationInterval: 3200,
    auto: false,
    animatePresenceMode: "sync",
  },
  "scrambled-text": {
    children: "Scramble on hover",
    style: { maxWidth: 560, margin: 0, textAlign: "center" },
  },
  "scroll-float": {
    children: "Scroll Float",
    containerClassName: "scroll-float-preview",
    textClassName: "scroll-float-preview-text",
    scrollStart: "top 88%",
    scrollEnd: "bottom 42%",
  },
  "scroll-reveal": {
    children: "Scroll Reveal brings words into focus",
    containerClassName: "scroll-reveal-preview",
    textClassName: "scroll-reveal-preview-text",
    baseOpacity: 0.2,
    blurStrength: 3,
    rotationEnd: "bottom 55%",
    wordAnimationEnd: "bottom 55%",
  },
  "scroll-velocity": {
    texts: ["React Bits", "Scroll Down"],
    velocity: 48,
    numCopies: 4,
    className: "scroll-velocity-preview-text",
    parallaxClassName: "scroll-velocity-preview",
    scrollerClassName: "scroll-velocity-preview-scroller",
  },
  "shiny-text": { text: "Shiny Text Effect", speed: 3, disabled: false },
  shuffle: { text: "REACT BITS" },
  "split-text": { text: "Hello, you!", delay: 65, duration: 0.8 },
  "text-cursor": { text: "UI", spacing: 30, maxPoints: 10, randomFloat: true, removalInterval: 80, exitDuration: 0.85 },
  "text-pressure": { text: "HELLO!", width: true, weight: true, italic: true, alpha: false, flex: true, stroke: false, scale: false, minFontSize: 36 },
  "text-type": { text: ["Welcome to React Bits!", "Good to see you."], typingSpeed: 48, pauseDuration: 1100 },
  "true-focus": { sentence: "True Focus" },
  "variable-proximity": {
    label: "Variable Proximity",
    fromFontVariationSettings: "'wght' 400, 'opsz' 9",
    toFontVariationSettings: "'wght' 900, 'opsz' 40",
    radius: 140,
  },
};

const backgroundProps: Record<string, Record<string, unknown>> = {
  aurora: { amplitude: 1.15, blend: 0.55, speed: 0.65 },
  balatro: {
    spinRotation: 2,
    spinSpeed: 7,
    color1: "#DE443B",
    color2: "#006BB4",
    color3: "#162325",
    contrast: 3.5,
    lighting: 0.45,
    spinAmount: 0.28,
    pixelFilter: 745,
    spinEase: 1,
    isRotate: true,
    mouseInteraction: true,
  },
  ballpit: { count: 70, gravity: 0.45, friction: 0.997, wallBounce: 0.95, followCursor: true },
  "diamond-pit": { count: 80, gravity: 0.42, friction: 0.997, wallBounce: 0.95, followCursor: true },
  beams: { beamWidth: 2, beamHeight: 15, beamNumber: 12, lightColor: "#ffffff", speed: 2, noiseIntensity: 1.75, scale: 0.2, rotation: 0 },
  "color-bends": {
    rotation: 90,
    speed: 0.25,
    colors: ["#06b6d4", "#8b5cf6", "#14b8a6"],
    transparent: true,
    autoRotate: 0.12,
    scale: 1,
    frequency: 1,
    warpStrength: 1.05,
    mouseInfluence: 1,
    parallax: 0.45,
    noise: 0.15,
    iterations: 2,
    intensity: 1.5,
    bandWidth: 6,
  },
  "dark-veil": { hueShift: 0, noiseIntensity: 0.08, scanlineIntensity: 0.16, speed: 0.55, scanlineFrequency: 1.4, warpAmount: 0.12, resolutionScale: 1 },
  dither: { waveSpeed: 0.05, waveFrequency: 3, waveAmplitude: 0.32, colorNum: 4, pixelSize: 2, disableAnimation: false, enableMouseInteraction: true, mouseRadius: 1 },
  "dot-field": {
    dotRadius: 2,
    dotSpacing: 10,
    cursorRadius: 420,
    cursorForce: 0.16,
    bulgeOnly: true,
    bulgeStrength: 67,
    glowRadius: 220,
    sparkle: true,
    waveAmplitude: 0.24,
    gradientFrom: "rgba(168, 85, 247, 0.65)",
    gradientTo: "rgba(6, 182, 212, 0.42)",
    glowColor: "#a855f7",
  },
  "dot-grid": { dotSize: 5, gap: 16, baseColor: "#2f3948", activeColor: "#06b6d4" },
  "evil-eye": { eyeColor: "#FF6F37", intensity: 1.5, pupilSize: 0.6, irisWidth: 0.25, glowIntensity: 0.35, scale: 0.8, noiseScale: 1, pupilFollow: 1, flameSpeed: 1, backgroundColor: "#000000" },
  "faulty-terminal": { scale: 1.4, gridMul: [2, 1], digitSize: 1.2, timeScale: 0.5 },
  ferrofluid: {
    colors: ["#4F46E5", "#06B6D4", "#E0F2FE"],
    speed: 0.5,
    scale: 1.6,
    turbulence: 1,
    fluidity: 0.1,
    rimWidth: 0.2,
    sharpness: 2.5,
    shimmer: 1.5,
    glow: 2,
    opacity: 1,
    mouseInteraction: true,
    mouseStrength: 1,
    mouseRadius: 0.35,
    mouseDampening: 0.15,
  },
  "floating-lines": { animationSpeed: 1, interactive: true, bendRadius: 5, bendStrength: 0.5, mouseDamping: 0.05, parallax: true, parallaxStrength: 0.2 },
  galaxy: {
    starSpeed: 0.5,
    density: 1,
    hueShift: 140,
    disableAnimation: false,
    speed: 1,
    mouseInteraction: true,
    glowIntensity: 0.3,
    saturation: 0,
    mouseRepulsion: true,
    repulsionStrength: 2,
    twinkleIntensity: 0.3,
    rotationSpeed: 0.1,
    autoCenterRepulsion: 0,
    transparent: true,
  },
  "gradient-blinds": { gradientColors: ["#06b6d4", "#8b5cf6"], angle: 35 },
  grainient: {
    timeSpeed: 0.25,
    colorBalance: 0,
    warpStrength: 1,
    warpFrequency: 5,
    warpSpeed: 2,
    warpAmplitude: 50,
    blendAngle: 0,
    blendSoftness: 0.05,
    rotationAmount: 500,
    noiseScale: 2,
    grainAmount: 0.1,
    grainScale: 2,
    grainAnimated: false,
    contrast: 1.5,
    gamma: 1,
    saturation: 1,
    zoom: 0.9,
    color1: "#FF9FFC",
    color2: "#5227FF",
    color3: "#B497CF",
  },
  "grid-distortion": { imageSrc: imageItems[0].image, grid: 15, mouse: 0.1, strength: 0.15, relaxation: 0.9 },
  "grid-motion": {
    items: Array.from({ length: 28 }, (_, index) => {
      const item = imageItems[index % imageItems.length];
      return (
        <img
          alt={item.title}
          src={item.image}
          style={{ display: "block", width: "100%", aspectRatio: "1", objectFit: "cover", borderRadius: 8 }}
        />
      );
    }),
    gradientColor: "#5227ff",
  },
  "grid-scan": {
    enableWebcam: false,
    showPreview: false,
    sensitivity: 0.55,
    lineThickness: 1,
    linesColor: "#2F293A",
    scanColor: "#FF9FFC",
    scanOpacity: 0.4,
    gridScale: 0.1,
    lineStyle: "solid",
    lineJitter: 0.1,
    scanDirection: "pingpong",
    enablePost: true,
    bloomIntensity: 0,
    chromaticAberration: 0.002,
    noiseIntensity: 0.01,
    scanGlow: 0.5,
    scanSoftness: 2,
    scanDuration: 2,
    scanDelay: 2,
    scanOnClick: false,
  },
  hyperspeed: { preset: "one" },
  iridescence: { speed: 1, amplitude: 0.1, mouseReact: true },
  "letter-glitch": { glitchSpeed: 50, centerVignette: false, outerVignette: true, smooth: true, characters: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789" },
  "light-pillar": { topColor: "#5227FF", bottomColor: "#FF9FFC", intensity: 1, rotationSpeed: 0.3, interactive: true, glowAmount: 0.005, pillarWidth: 3, pillarHeight: 0.4, noiseIntensity: 0.5, pillarRotation: 0 },
  "light-rays": { raysColor: "#06b6d4", raysSpeed: 0.7, lightSpread: 0.8 },
  lightfall: {
    colors: ["#A6C8FF", "#5227FF", "#FF9FFC"],
    backgroundColor: "#0A29FF",
    speed: 0.5,
    streakCount: 2,
    streakWidth: 1,
    streakLength: 1,
    glow: 1,
    density: 0.6,
    twinkle: 1,
    zoom: 3,
    backgroundGlow: 0.5,
    opacity: 1,
    mouseInteraction: true,
    mouseStrength: 0.5,
    mouseRadius: 1,
    mouseDampening: 0.15,
  },
  lightning: { hue: 230, xOffset: 0, speed: 1, intensity: 1, size: 1 },
  "line-waves": { speed: 0.3, innerLineCount: 32, outerLineCount: 36, warpIntensity: 1, rotation: 45, edgeFadeWidth: 0, colorCycleSpeed: 1, brightness: 0.2, color1: "#ffffff", color2: "#ffffff", color3: "#ffffff", enableMouseInteraction: true, mouseInfluence: 2 },
  "liquid-chrome": { speed: 0.2, amplitude: 0.5, frequencyX: 3, frequencyY: 2, interactive: true },
  "liquid-ether": { colors: ["#06b6d4", "#8b5cf6", "#14b8a6"], mouseForce: 20 },
  orb: { hue: 190, hoverIntensity: 0.35, rotateOnHover: true },
  particles: { particleCount: 200, particleSpread: 10, speed: 0.1, moveParticlesOnHover: true, particleHoverFactor: 1, alphaParticles: true, particleBaseSize: 100, sizeRandomness: 1, cameraDistance: 20, disableRotation: false, pixelRatio: 1 },
  "pixel-blast": { variant: "square", pixelSize: 3, color: "#B497CF", antialias: true, patternScale: 2, patternDensity: 1, liquid: false, liquidStrength: 0.1, liquidRadius: 1, pixelSizeJitter: 0, enableRipples: true, rippleIntensityScale: 1, rippleThickness: 0.1, rippleSpeed: 0.3, liquidWobbleSpeed: 4.5, speed: 0.5, transparent: true, edgeFade: 0.5, noiseAmount: 0 },
  "pixel-snow": { color: "#ffffff", flakeSize: 0.01, minFlakeSize: 1.25, pixelResolution: 200, speed: 1.25, depthFade: 8, farPlane: 20, brightness: 1, gamma: 0.4545, density: 0.3, variant: "square", direction: 125 },
  plasma: { color: "#ffffff", speed: 1, direction: "forward", scale: 1, opacity: 1, mouseInteractive: true },
  "plasma-wave": { colors: ["#A855F7", "#06B6D4"], focalLength: 0.8, bend1: 1, bend2: 0.5 },
  prism: { animationType: "rotate", height: 3.5, baseWidth: 5.5 },
  "prismatic-burst": { animationType: "rotate3d", intensity: 1.6, speed: 0.4 },
  radar: { speed: 1, scale: 0.5, ringCount: 10, spokeCount: 10, ringThickness: 0.05, spokeThickness: 0.01, sweepSpeed: 1, sweepWidth: 2, sweepLobes: 1, color: "#9f29ff", backgroundColor: "#000000", falloff: 2, brightness: 1, enableMouseInteraction: true, mouseInfluence: 0.1 },
  "ripple-grid": { enableRainbow: false, gridColor: "#ffffff", rippleIntensity: 0.05, gridSize: 10, gridThickness: 15, fadeDistance: 1.5, vignetteStrength: 2, glowIntensity: 0.1, opacity: 1, gridRotation: 0, mouseInteraction: true, mouseInteractionRadius: 1 },
  ribbons: {
    colors: ["#8b5cf6", "#06b6d4", "#f472b6"],
    baseSpring: 0.04,
    baseFriction: 0.88,
    baseThickness: 42,
    offsetFactor: 0.05,
    maxAge: 1800,
    pointCount: 58,
    speedMultiplier: 0.2,
    enableFade: false,
    enableShaderEffect: true,
    effectAmplitude: 2,
  },
  "shape-grid": { direction: "right", speed: 1, borderColor: "#999999", squareSize: 40, hoverFillColor: "#222222", shape: "square", hoverTrailAmount: 0 },
  "side-rays": { speed: 2.5, rayColor1: "#EAB308", rayColor2: "#96c8ff", intensity: 2, spread: 2, origin: "top-right", tilt: 0, saturation: 1.5, blend: 0.75, falloff: 1.6, opacity: 1 },
  silk: { speed: 5, scale: 1, color: "#7B7481", noiseIntensity: 1.5, rotation: 0 },
  "soft-aurora": { speed: 0.6, scale: 1.5, brightness: 1, color1: "#f7f7f7", color2: "#e100ff", noiseFrequency: 2.5, noiseAmplitude: 1, bandHeight: 0.5, bandSpread: 1, octaveDecay: 0.1, layerOffset: 0, colorSpeed: 1, enableMouseInteraction: true, mouseInfluence: 0.25 },
  threads: { color: [1, 1, 1], amplitude: 1.15, distance: 0.12 },
  waves: {
    lineColor: "rgba(255,255,255,0.72)",
    backgroundColor: "transparent",
    waveAmpX: 30,
    waveAmpY: 18,
    xGap: 8,
    yGap: 20,
  },
};

const textLoaders: Record<string, () => Promise<LoadedModule>> = {
  "ascii-text": () => import("../../library/reactbits/TextAnimations/ASCIIText/ASCIIText"),
  "blur-text": () => import("../../library/reactbits/TextAnimations/BlurText/BlurText"),
  "circular-text": () => import("../../library/reactbits/TextAnimations/CircularText/CircularText"),
  "count-up": () => import("../../library/reactbits/TextAnimations/CountUp/CountUp"),
  "curved-loop": () => import("../../library/reactbits/TextAnimations/CurvedLoop/CurvedLoop"),
  "decrypted-text": () => import("../../library/reactbits/TextAnimations/DecryptedText/DecryptedText"),
  "falling-text": () => import("../../library/reactbits/TextAnimations/FallingText/FallingText"),
  "fuzzy-text": () => import("../../library/reactbits/TextAnimations/FuzzyText/FuzzyText"),
  "glitch-text": () => import("../../library/reactbits/TextAnimations/GlitchText/GlitchText"),
  "gradient-text": () => import("../../library/reactbits/TextAnimations/GradientText/GradientText"),
  "rotating-text": () => import("../../library/reactbits/TextAnimations/RotatingText/RotatingText"),
  "scrambled-text": () => import("../../library/reactbits/TextAnimations/ScrambledText/ScrambledText"),
  "scroll-float": () => import("../../library/reactbits/TextAnimations/ScrollFloat/ScrollFloat"),
  "scroll-reveal": () => import("../../library/reactbits/TextAnimations/ScrollReveal/ScrollReveal"),
  "scroll-velocity": () => import("../../library/reactbits/TextAnimations/ScrollVelocity/ScrollVelocity"),
  "shiny-text": () => import("../../library/reactbits/TextAnimations/ShinyText/ShinyText"),
  shuffle: () => import("../../library/reactbits/TextAnimations/Shuffle/Shuffle"),
  "split-text": () => import("../../library/reactbits/TextAnimations/SplitText/SplitText"),
  "text-cursor": () => import("../../library/reactbits/TextAnimations/TextCursor/TextCursor"),
  "text-pressure": () => import("../../library/reactbits/TextAnimations/TextPressure/TextPressure"),
  "text-type": () => import("../../library/reactbits/TextAnimations/TextType/TextType"),
  "true-focus": () => import("../../library/reactbits/TextAnimations/TrueFocus/TrueFocus"),
  "variable-proximity": () => import("../../library/reactbits/TextAnimations/VariableProximity/VariableProximity"),
};

export const reactBitsConfigs: Record<string, PreviewConfig> = {
  "animated-content": { load: () => import("../../library/reactbits/Animations/AnimatedContent/AnimatedContent"), props: componentProps["animated-content"], stage: "content" },
  antigravity: { load: () => import("../../library/reactbits/Animations/Antigravity/Antigravity"), stage: "content" },
  "blob-cursor": {
    load: () => import("../../library/reactbits/Animations/BlobCursor/BlobCursor"),
    props: componentProps["blob-cursor"],
    stage: "content",
    render: renderInteractivePointerPreview,
    children: <span className="interactive-pointer-copy">Move Cursor.</span>,
  },
  "click-spark": {
    load: () => import("../../library/reactbits/Animations/ClickSpark/ClickSpark"),
    props: { sparkColor: "#ffffff", sparkSize: 12, sparkRadius: 24, children: <button className="sample-button">Click Around!</button> },
    stage: "content",
    render: renderClickSparkPreview,
  },
  crosshair: { load: () => import("../../library/reactbits/Animations/Crosshair/Crosshair"), props: { color: "#ffffff" }, stage: "content", render: renderCrosshairPreview },
  cubes: { load: () => import("../../library/reactbits/Animations/Cubes/Cubes"), stage: "content" },
  "electric-border": { load: () => import("../../library/reactbits/Animations/ElectricBorder/ElectricBorder"), props: componentProps["electric-border"], stage: "content" },
  "fade-content": { load: () => import("../../library/reactbits/Animations/FadeContent/FadeContent"), props: componentProps["fade-content"], stage: "content" },
  "anim-ghost-cursor": {
    load: () => import("../../library/reactbits/Animations/GhostCursor/GhostCursor"),
    props: { trailLength: 52, inertia: 0.42, bloomStrength: 0.3, brightness: 2.2, color: "#b497cf", fadeDelayMs: 2000 },
    stage: "content",
    render: renderInteractivePointerPreview,
    children: <span className="interactive-pointer-copy">Boo!</span>,
  },
  "ghost-cursor": {
    load: () => import("../../library/reactbits/Animations/GhostCursor/GhostCursor"),
    props: { trailLength: 52, inertia: 0.42, bloomStrength: 0.3, brightness: 2.2, color: "#b497cf", fadeDelayMs: 2000 },
    stage: "background",
    render: renderInteractivePointerPreview,
    children: <span className="interactive-pointer-copy">Boo!</span>,
  },
  "glare-hover": { load: () => import("../../library/reactbits/Animations/GlareHover/GlareHover"), props: componentProps["glare-hover"], stage: "content" },
  "gradual-blur": {
    load: () => import("../../library/reactbits/Animations/GradualBlur/GradualBlur"),
    props: { target: "parent", position: "bottom", height: "42%", strength: 3.2, divCount: 8, curve: "bezier" },
    stage: "content",
    render: renderGradualBlur,
  },
  "anim-image-trail": {
    load: () => import("../../library/reactbits/Animations/ImageTrail/ImageTrail"),
    props: { items: imageItems.map((item) => item.image), variant: 1 },
    stage: "content",
    render: renderImageTrailPreview,
  },
  "image-trail": {
    load: () => import("../../library/reactbits/Animations/ImageTrail/ImageTrail"),
    props: { items: imageItems.map((item) => item.image), variant: 1 },
    stage: "background",
    render: renderImageTrailPreview,
  },
  "laser-flow": { load: () => import("../../library/reactbits/Animations/LaserFlow/LaserFlow"), stage: "content" },
  "logo-loop": {
    load: () => import("../../library/reactbits/Animations/LogoLoop/LogoLoop"),
    props: { logos: logoLoopItems, speed: 60, logoHeight: 34, gap: 34, fadeOut: true, fadeOutColor: "#050505", width: "min(100%, 560px)" },
    stage: "content",
  },
  "magic-rings": { load: () => import("../../library/reactbits/Animations/MagicRings/MagicRings"), stage: "content" },
  magnet: { load: () => import("../../library/reactbits/Animations/Magnet/Magnet"), props: componentProps.magnet, stage: "content" },
  "magnet-lines": { load: () => import("../../library/reactbits/Animations/MagnetLines/MagnetLines"), stage: "content" },
  "meta-balls": { load: () => import("../../library/reactbits/Animations/MetaBalls/MetaBalls"), stage: "content" },
  "metallic-paint": {
    load: () => import("../../library/reactbits/Animations/MetallicPaint/MetallicPaint"),
    props: { imageSrc: metallicShapeUrl, speed: 0.35, brightness: 2.1, contrast: 0.55, tintColor: "#feb3ff" },
    stage: "content",
  },
  noise: { load: () => import("../../library/reactbits/Animations/Noise/Noise"), stage: "content" },
  "orbit-images": {
    load: () => import("../../library/reactbits/Animations/OrbitImages/OrbitImages"),
    props: {
      images: imageItems.map((item) => item.image),
      centerContent: <div className="orbit-images-center">Orbit</div>,
      width: 360,
      height: 360,
      baseWidth: 360,
      radius: 118,
      radiusX: 140,
      radiusY: 42,
      itemSize: 46,
      showPath: true,
      pathColor: "rgba(255,255,255,0.22)",
      pathWidth: 1.5,
    },
    stage: "content",
  },
  "pixel-trail": {
    load: () => import("../../library/reactbits/Animations/PixelTrail/PixelTrail"),
    props: { color: "#7c3aed", gridSize: 42, trailSize: 0.16, maxAge: 520 },
    stage: "content",
    render: renderPixelTrailPreview,
  },
  "pixel-transition": { load: () => import("../../library/reactbits/Animations/PixelTransition/PixelTransition"), props: componentProps["pixel-transition"], stage: "content" },
  "anim-ribbons": {
    load: () => import("../../library/reactbits/Animations/Ribbons/Ribbons"),
    props: backgroundProps.ribbons,
    stage: "content",
    render: renderInteractivePointerPreview,
    children: <span className="interactive-pointer-copy">Hover Me.</span>,
  },
  ribbons: {
    load: () => import("../../library/reactbits/Animations/Ribbons/Ribbons"),
    props: backgroundProps.ribbons,
    stage: "background",
    render: renderInteractivePointerPreview,
    children: <span className="interactive-pointer-copy">Hover Me.</span>,
  },
  "shape-blur": { load: () => import("../../library/reactbits/Animations/ShapeBlur/ShapeBlur"), stage: "content" },
  "anim-splash-cursor": {
    load: () => import("../../library/reactbits/Animations/SplashCursor/SplashCursor"),
    props: { SPLAT_RADIUS: 0.28, SPLAT_FORCE: 7200, CURL: 4, COLOR: "#8b5cf6", RAINBOW_MODE: false, TRANSPARENT: true },
    stage: "content",
    render: renderInteractivePointerPreview,
    children: <span className="interactive-pointer-copy">Move Your Cursor</span>,
  },
  "splash-cursor": {
    load: () => import("../../library/reactbits/Animations/SplashCursor/SplashCursor"),
    props: { SPLAT_RADIUS: 0.28, SPLAT_FORCE: 7200, CURL: 4, COLOR: "#8b5cf6", RAINBOW_MODE: false, TRANSPARENT: true },
    stage: "background",
    render: renderInteractivePointerPreview,
    children: <span className="interactive-pointer-copy">Move Your Cursor</span>,
  },
  "star-border": { load: () => import("../../library/reactbits/Animations/StarBorder/StarBorder"), props: componentProps["star-border"], stage: "content" },
  "sticker-peel": { load: () => import("../../library/reactbits/Animations/StickerPeel/StickerPeel"), props: { imageSrc: imageItems[0].image, width: 220, rotate: 8 }, stage: "content" },
  strands: { load: () => import("../../library/reactbits/Animations/Strands/Strands"), stage: "content" },
  "target-cursor": {
    load: () => import("../../library/reactbits/Animations/TargetCursor/TargetCursor"),
    props: { targetSelector: ".cursor-target", cursorColor: "#ffffff", hideDefaultCursor: false },
    stage: "content",
    render: renderTargetCursorPreview,
  },
  aurora: { load: () => import("../../library/reactbits/Backgrounds/Aurora/Aurora"), props: backgroundProps.aurora, stage: "background" },
  balatro: { load: () => import("../../library/reactbits/Backgrounds/Balatro/Balatro"), props: backgroundProps.balatro, stage: "background" },
  ballpit: {
    load: () => import("../../library/reactbits/Backgrounds/Ballpit/Ballpit"),
    props: backgroundProps.ballpit,
    stage: "background",
    controls: [
      makeRange("count", "Ball count", 20, 160, 10, 70),
      makeRange("gravity", "Gravity", 0, 1.2, 0.05, 0.45),
      makeRange("wallBounce", "Wall bounce", 0.2, 1, 0.05, 0.95),
      makeToggle("followCursor", "Follow cursor", true),
      ...defaultControls.background,
    ],
  },
  "diamond-pit": {
    load: () => import("../../library/reactbits/Backgrounds/DiamondPit/DiamondPit"),
    props: backgroundProps["diamond-pit"],
    stage: "background",
    controls: [
      makeRange("count", "Diamond count", 20, 180, 10, 80),
      makeRange("gravity", "Gravity", 0, 1.2, 0.05, 0.42),
      makeRange("wallBounce", "Wall bounce", 0.2, 1, 0.05, 0.95),
      makeToggle("followCursor", "Follow cursor", true),
      ...defaultControls.background,
    ],
  },
  beams: { load: () => import("../../library/reactbits/Backgrounds/Beams/Beams"), props: backgroundProps.beams, stage: "background" },
  "color-bends": { load: () => import("../../library/reactbits/Backgrounds/ColorBends/ColorBends"), props: backgroundProps["color-bends"], stage: "background" },
  "dark-veil": { load: () => import("../../library/reactbits/Backgrounds/DarkVeil/DarkVeil"), props: backgroundProps["dark-veil"], stage: "background" },
  dither: { load: () => import("../../library/reactbits/Backgrounds/Dither/Dither"), props: backgroundProps.dither, stage: "background" },
  "dot-field": { load: () => import("../../library/reactbits/Backgrounds/DotField/DotField"), props: backgroundProps["dot-field"], stage: "background" },
  "dot-grid": {
    load: () => import("../../library/reactbits/Backgrounds/DotGrid/DotGrid"),
    props: backgroundProps["dot-grid"],
    stage: "background",
    controls: [
      makeRange("dotSize", "Dot size", 2, 18, 1, 5),
      makeRange("gap", "Gap", 8, 40, 1, 16),
      makeColor("baseColor", "Base color", "#2f3948"),
      makeColor("activeColor", "Active color", "#06b6d4"),
      ...defaultControls.background,
    ],
  },
  "evil-eye": { load: () => import("../../library/reactbits/Backgrounds/EvilEye/EvilEye"), props: backgroundProps["evil-eye"], stage: "background" },
  "faulty-terminal": { load: () => import("../../library/reactbits/Backgrounds/FaultyTerminal/FaultyTerminal"), props: backgroundProps["faulty-terminal"], stage: "background" },
  ferrofluid: { load: () => import("../../library/reactbits/Backgrounds/Ferrofluid/Ferrofluid"), props: backgroundProps.ferrofluid, stage: "background" },
  "floating-lines": { load: () => import("../../library/reactbits/Backgrounds/FloatingLines/FloatingLines"), props: backgroundProps["floating-lines"], stage: "background" },
  galaxy: { load: () => import("../../library/reactbits/Backgrounds/Galaxy/Galaxy"), props: backgroundProps.galaxy, stage: "background" },
  "gradient-blinds": { load: () => import("../../library/reactbits/Backgrounds/GradientBlinds/GradientBlinds"), props: backgroundProps["gradient-blinds"], stage: "background" },
  grainient: { load: () => import("../../library/reactbits/Backgrounds/Grainient/Grainient"), props: backgroundProps.grainient, stage: "background" },
  "grid-distortion": { load: () => import("../../library/reactbits/Backgrounds/GridDistortion/GridDistortion"), props: backgroundProps["grid-distortion"], stage: "background" },
  "grid-motion": { load: () => import("../../library/reactbits/Backgrounds/GridMotion/GridMotion"), props: backgroundProps["grid-motion"], stage: "background" },
  "grid-scan": { load: () => import("../../library/reactbits/Backgrounds/GridScan/GridScan").then((mod) => ({ default: mod.GridScan })), props: backgroundProps["grid-scan"], stage: "background" },
  hyperspeed: { load: () => import("../../library/reactbits/Backgrounds/Hyperspeed/Hyperspeed"), props: backgroundProps.hyperspeed, stage: "background", render: renderHyperspeedPreview },
  iridescence: { load: () => import("../../library/reactbits/Backgrounds/Iridescence/Iridescence"), props: backgroundProps.iridescence, stage: "background" },
  "letter-glitch": { load: () => import("../../library/reactbits/Backgrounds/LetterGlitch/LetterGlitch"), props: backgroundProps["letter-glitch"], stage: "background" },
  "light-pillar": { load: () => import("../../library/reactbits/Backgrounds/LightPillar/LightPillar"), props: backgroundProps["light-pillar"], stage: "background" },
  "light-rays": { load: () => import("../../library/reactbits/Backgrounds/LightRays/LightRays"), props: backgroundProps["light-rays"], stage: "background" },
  lightfall: { load: () => import("../../library/reactbits/Backgrounds/Lightfall/Lightfall"), props: backgroundProps.lightfall, stage: "background" },
  lightning: { load: () => import("../../library/reactbits/Backgrounds/Lightning/Lightning"), props: backgroundProps.lightning, stage: "background" },
  "line-waves": { load: () => import("../../library/reactbits/Backgrounds/LineWaves/LineWaves"), props: backgroundProps["line-waves"], stage: "background" },
  "liquid-chrome": { load: () => import("../../library/reactbits/Backgrounds/LiquidChrome/LiquidChrome"), props: backgroundProps["liquid-chrome"], stage: "background" },
  "liquid-ether": { load: () => import("../../library/reactbits/Backgrounds/LiquidEther/LiquidEther"), props: backgroundProps["liquid-ether"], stage: "background" },
  orb: { load: () => import("../../library/reactbits/Backgrounds/Orb/Orb"), props: backgroundProps.orb, stage: "background" },
  particles: { load: () => import("../../library/reactbits/Backgrounds/Particles/Particles"), props: backgroundProps.particles, stage: "background" },
  "pixel-blast": { load: () => import("../../library/reactbits/Backgrounds/PixelBlast/PixelBlast"), props: backgroundProps["pixel-blast"], stage: "background" },
  "pixel-snow": { load: () => import("../../library/reactbits/Backgrounds/PixelSnow/PixelSnow"), props: backgroundProps["pixel-snow"], stage: "background" },
  plasma: { load: () => import("../../library/reactbits/Backgrounds/Plasma/Plasma"), props: backgroundProps.plasma, stage: "background" },
  "plasma-wave": { load: () => import("../../library/reactbits/Backgrounds/PlasmaWave/PlasmaWave"), props: backgroundProps["plasma-wave"], stage: "background" },
  prism: { load: () => import("../../library/reactbits/Backgrounds/Prism/Prism"), props: backgroundProps.prism, stage: "background" },
  "prismatic-burst": { load: () => import("../../library/reactbits/Backgrounds/PrismaticBurst/PrismaticBurst"), props: backgroundProps["prismatic-burst"], stage: "background" },
  radar: { load: () => import("../../library/reactbits/Backgrounds/Radar/Radar"), props: backgroundProps.radar, stage: "background" },
  "ripple-grid": { load: () => import("../../library/reactbits/Backgrounds/RippleGrid/RippleGrid"), props: backgroundProps["ripple-grid"], stage: "background" },
  "shape-grid": { load: () => import("../../library/reactbits/Backgrounds/ShapeGrid/ShapeGrid"), props: backgroundProps["shape-grid"], stage: "background" },
  "side-rays": { load: () => import("../../library/reactbits/Backgrounds/SideRays/SideRays"), props: backgroundProps["side-rays"], stage: "background" },
  silk: { load: () => import("../../library/reactbits/Backgrounds/Silk/Silk"), props: backgroundProps.silk, stage: "background" },
  "soft-aurora": { load: () => import("../../library/reactbits/Backgrounds/SoftAurora/SoftAurora"), props: backgroundProps["soft-aurora"], stage: "background" },
  threads: { load: () => import("../../library/reactbits/Backgrounds/Threads/Threads"), props: backgroundProps.threads, stage: "background" },
  waves: { load: () => import("../../library/reactbits/Backgrounds/Waves/Waves"), props: backgroundProps.waves, stage: "background" },
  ...Object.fromEntries(Object.keys(textProps).map((id) => [
    id,
    {
      load: textLoaders[id],
      props: textProps[id],
      stage: "text",
      ...(id === "variable-proximity" ? { render: renderVariableProximity } : {}),
      ...(id === "scroll-float" || id === "scroll-reveal" ? { render: renderScrollTextPreview } : {}),
      ...(id === "text-cursor" ? { render: renderTextCursorPreview } : {}),
      ...(id === "curved-loop" ? { render: renderCurvedLoopPreview } : {}),
      ...(id === "falling-text" ? { render: renderFallingTextPreview } : {}),
      ...(id === "text-pressure" ? { render: renderTextPressurePreview } : {}),
    },
  ])) as Record<string, PreviewConfig>,
  "animated-list": { load: () => import("../../library/reactbits/Components/AnimatedList/AnimatedList"), props: componentProps["animated-list"], stage: "content" },
  "bounce-cards": { load: () => import("../../library/reactbits/Components/BounceCards/BounceCards"), props: componentProps["bounce-cards"], stage: "content" },
  "bubble-menu": {
    load: () => import("../../library/reactbits/Components/BubbleMenu/BubbleMenu"),
    props: componentProps["bubble-menu"],
    stage: "content",
    render: renderBubbleMenuPreview,
  },
  "card-nav": {
    load: () => import("../../library/reactbits/Components/CardNav/CardNav"),
    props: {
      logo: inlineDarkLogoUrl,
      items: [
        {
          label: "About",
          bgColor: "#120F17",
          textColor: "#fff",
          links: [
            { label: "Company", href: "#company", ariaLabel: "Company" },
            { label: "Careers", href: "#careers", ariaLabel: "Careers" },
          ],
        },
        {
          label: "Projects",
          bgColor: "#1f2937",
          textColor: "#fff",
          links: [
            { label: "Featured", href: "#featured", ariaLabel: "Featured projects" },
            { label: "Case Studies", href: "#case-studies", ariaLabel: "Case studies" },
          ],
        },
        {
          label: "Contact",
          bgColor: "#0f172a",
          textColor: "#fff",
          links: [
            { label: "Email", href: "#email", ariaLabel: "Email" },
            { label: "LinkedIn", href: "#linkedin", ariaLabel: "LinkedIn" },
          ],
        },
      ],
    },
    stage: "wide",
  },
  "chroma-grid": { load: () => import("../../library/reactbits/Components/ChromaGrid/ChromaGrid"), props: componentProps["chroma-grid"], stage: "content" },
  counter: { load: () => import("../../library/reactbits/Components/Counter/Counter"), props: { value: 110 }, stage: "text" },
  dock: { load: () => import("../../library/reactbits/Components/Dock/Dock"), props: componentProps.dock, stage: "content" },
  "elastic-slider": {
    load: () => import("../../library/reactbits/Components/ElasticSlider/ElasticSlider"),
    props: { defaultValue: 52, startingValue: 0, maxValue: 100, leftIcon: <span className="sample-icon">-</span>, rightIcon: <span className="sample-icon">+</span> },
    stage: "content",
    controls: [
      makeRange("defaultValue", "Default value", 0, 100, 1, 52),
      makeToggle("isStepped", "Stepped", false),
      makeRange("stepSize", "Step size", 1, 20, 1, 1),
      ...defaultControls.content,
    ],
  },
  "flowing-menu": { load: () => import("../../library/reactbits/Components/FlowingMenu/FlowingMenu"), props: componentProps["flowing-menu"], stage: "wide" },
  "fluid-glass": {
    load: () => import("../../library/reactbits/Components/FluidGlass/FluidGlass"),
    props: { mode: "lens" },
    stage: "wide",
    render: renderFluidGlass,
  },
  folder: {
    load: () => import("../../library/reactbits/Components/Folder/Folder"),
    props: componentProps.folder,
    stage: "content",
    render: renderFolderPreview,
  },
  "glass-icons": { load: () => import("../../library/reactbits/Components/GlassIcons/GlassIcons"), props: componentProps["glass-icons"], stage: "content", render: renderGlassIconsPreview },
  "glass-surface": { load: () => import("../../library/reactbits/Components/GlassSurface/GlassSurface"), props: componentProps["glass-surface"], stage: "content" },
  "gooey-nav": { load: () => import("../../library/reactbits/Components/GooeyNav/GooeyNav"), props: componentProps["gooey-nav"], stage: "content" },
  "infinite-menu": { load: () => import("../../library/reactbits/Components/InfiniteMenu/InfiniteMenu"), props: componentProps["infinite-menu"], stage: "content" },
  lanyard: { load: () => import("../../library/reactbits/Components/Lanyard/Lanyard"), props: { position: [0, 0, 30], gravity: [0, -8, 0], fov: 20 }, stage: "content" },
  "magic-bento": { load: () => import("../../library/reactbits/Components/MagicBento/MagicBento"), props: componentProps["magic-bento"], stage: "wide" },
  masonry: { load: () => import("../../library/reactbits/Components/Masonry/Masonry"), props: componentProps.masonry, stage: "wide" },
  "model-viewer": {
    load: () => import("../../library/reactbits/Components/ModelViewer/ModelViewer"),
    props: {
      url: "/assets/3d/toy-car.glb",
      width: "100%",
      height: 420,
      autoFrame: true,
      defaultRotationX: -22,
      defaultRotationY: 4,
      defaultZoom: 1.15,
      enableManualRotation: false,
      enableHoverRotation: false,
      enableMouseParallax: false,
      showScreenshotButton: false,
      environmentPreset: "studio",
    },
    stage: "content",
  },
  "pill-nav": { load: () => import("../../library/reactbits/Components/PillNav/PillNav"), props: { logo: inlineLogoUrl, items: sampleItems.map((item) => ({ label: item.title, href: `#${item.title.toLowerCase().replace(/\s+/g, "-")}` })) }, stage: "wide" },
  "pixel-card": { load: () => import("../../library/reactbits/Components/PixelCard/PixelCard"), props: componentProps["pixel-card"], stage: "content" },
  "profile-card": { load: () => import("../../library/reactbits/Components/ProfileCard/ProfileCard"), props: componentProps["profile-card"], stage: "content" },
  "scroll-stack": {
    load: () => import("../../library/reactbits/Components/ScrollStack/ScrollStack"),
    props: {
      children: sampleItems.map((item) => (
        <div className="scroll-stack-card" key={item.id}>
          <strong>{item.title}</strong>
          <span>{item.description}</span>
        </div>
      )),
    },
    stage: "tall",
  },
  "spotlight-card": { load: () => import("../../library/reactbits/Components/SpotlightCard/SpotlightCard"), props: componentProps["spotlight-card"], stage: "content" },
  stepper: { load: () => import("../../library/reactbits/Components/Stepper/Stepper"), props: componentProps.stepper, stage: "content" },
  "staggered-menu": {
    load: () => import("../../library/reactbits/Components/StaggeredMenu/StaggeredMenu"),
    props: {
      logoUrl: inlineLogoUrl,
      items: [
        { label: "Design", ariaLabel: "Design", link: "#design" },
        { label: "Motion", ariaLabel: "Motion", link: "#motion" },
        { label: "Data", ariaLabel: "Data", link: "#data" },
      ],
      socialItems: [],
      displaySocials: false,
      isFixed: false,
    },
    stage: "wide",
  },
  "tilted-card": { load: () => import("../../library/reactbits/Components/TiltedCard/TiltedCard"), props: componentProps["tilted-card"], stage: "content" },
  carousel: { load: () => import("../../library/reactbits/Components/Carousel/Carousel"), props: componentProps.carousel, stage: "content" },
  "circular-gallery": { load: () => import("../../library/reactbits/Components/CircularGallery/CircularGallery"), props: componentProps["circular-gallery"], stage: "wide" },
  "dome-gallery": { load: () => import("../../library/reactbits/Components/DomeGallery/DomeGallery"), props: { images: imageItems.map((item) => item.image) }, stage: "wide" },
  "flying-posters": {
    load: () => import("../../library/reactbits/Components/FlyingPosters/FlyingPosters"),
    props: { items: imageItems.map((item) => item.image), planeWidth: 320, planeHeight: 320, distortion: 3, scrollEase: 0.04 },
    stage: "wide",
    controls: [
      makeRange("planeWidth", "Poster width", 180, 520, 20, 320),
      makeRange("planeHeight", "Poster height", 180, 520, 20, 320),
      makeRange("distortion", "Distortion", 0, 8, 0.5, 3),
      makeRange("scrollEase", "Scroll ease", 0.01, 0.16, 0.01, 0.04),
      ...defaultControls.wide,
    ],
  },
  stack: { load: () => import("../../library/reactbits/Components/Stack/Stack"), props: componentProps.stack, stage: "content" },
  "border-glow": { load: () => import("../../library/reactbits/Components/BorderGlow/BorderGlow"), props: componentProps["border-glow"], stage: "content" },
  "card-swap": {
    load: () => import("../../library/reactbits/Components/CardSwap/CardSwap"),
    props: {
      width: 340,
      height: 240,
      cardDistance: 48,
      verticalDistance: 52,
      delay: 3600,
      children: sampleItems.map((item) => (
        <div className="card card-swap-preview-card" key={item.id}>
          <strong>{item.title}</strong>
          <span>{item.description}</span>
        </div>
      )),
    },
    stage: "content",
  },
  "decay-card": { load: () => import("../../library/reactbits/Components/DecayCard/DecayCard"), props: componentProps["decay-card"], stage: "content" },
  "reflective-card": { load: () => import("../../library/reactbits/Components/ReflectiveCard/ReflectiveCard"), props: componentProps["reflective-card"], stage: "content" },
};

export function makeReactBitsPreview(id: string) {
  const config = reactBitsConfigs[id];
  if (!config) return undefined;

  const LazyComponent = lazy(config.load);

  return function ReactBitsPreview() {
    const stage = config.stage ?? "content";
    const controls = premiumControlSpecs[id] ?? config.controls ?? inferControls(config.props ?? {}, stage);
    const initialValues = useMemo(
      () => Object.fromEntries(controls.map((control) => [control.key, control.defaultValue])),
      [controls],
    );
    const [values, setValues] = useState<Record<string, ControlValue>>(initialValues);
    const props = mergePreviewValues(config.props ?? {}, values);
    const { children: propChildren, ...componentProps } = props;
    const children = config.children ?? (propChildren as ReactNode | undefined);
    const previewScale = Number(values.previewScale ?? 1);
    const style = {
      "--preview-scale": String(previewScale),
      "--text-preview-color": String(values.textColor ?? "#eef2f7"),
    } as CSSProperties;

    return (
      <div className="preview-stack">
        <div
          className={`stage stage-large reactbits-stage stage-${stage} ${values.softBackdrop === false ? "no-soft-backdrop" : ""}`}
          data-preview-container="true"
          style={style}
        >
          <div className="reactbits-scaled">
            <Suspense fallback={<div className="preview-loading">Loading preview...</div>}>
              {config.render ? (
                config.render(LazyComponent, componentProps, children)
              ) : (
                <LazyComponent key={JSON.stringify(componentProps)} {...componentProps}>{children}</LazyComponent>
              )}
            </Suspense>
          </div>
          {stage === "background" && values.showOverlay !== false && (
            <div className="preview-overlay-copy">
              <span>ReactBits</span>
              <strong>{id}</strong>
            </div>
          )}
        </div>
        <ControlPanel
          controls={controls}
          values={values}
          onChange={(key, value) => setValues((current) => ({ ...current, [key]: value }))}
        />
      </div>
    );
  };
}

function renderVariableProximity(Component: ComponentType<any>, props: Record<string, unknown>) {
  return <VariableProximityHarness Component={Component} props={props} />;
}

function VariableProximityHarness({
  Component,
  props,
}: {
  Component: ComponentType<any>;
  props: Record<string, unknown>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="variable-proximity-stage">
      <Component key={JSON.stringify(props)} {...props} containerRef={containerRef} />
    </div>
  );
}

function ScrollTextHarness({
  Component,
  props,
  children,
}: {
  Component: ComponentType<any>;
  props: Record<string, unknown>;
  children?: ReactNode;
}) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const frame = requestAnimationFrame(() => {
      container.scrollTop = Math.round(container.scrollHeight * 0.36);
      container.dispatchEvent(new Event("scroll", { bubbles: true }));
      window.dispatchEvent(new Event("resize"));
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div ref={scrollContainerRef} className="scroll-text-preview-scroll">
      <div className="scroll-text-preview-spacer" />
      <div className="scroll-text-preview-target">
        <Component key={JSON.stringify(props)} {...props} scrollContainerRef={scrollContainerRef}>
          {children}
        </Component>
      </div>
      <div className="scroll-text-preview-spacer" />
    </div>
  );
}

function ClickSparkHarness({
  Component,
  props,
  children,
}: {
  Component: ComponentType<any>;
  props: Record<string, unknown>;
  children?: ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const frame = requestAnimationFrame(() => {
      container.querySelector<HTMLDivElement>("div")?.dispatchEvent(
        new MouseEvent("click", {
          bubbles: true,
          clientX: rect.left + rect.width / 2,
          clientY: rect.top + rect.height / 2,
        }),
      );
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div ref={containerRef} className="click-spark-preview">
      <Component key={JSON.stringify(props)} {...props}>
        {children}
      </Component>
    </div>
  );
}

function ImageTrailHarness({
  Component,
  props,
}: {
  Component: ComponentType<any>;
  props: Record<string, unknown>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const points = [
      [0.12, 0.24],
      [0.84, 0.32],
      [0.26, 0.76],
      [0.78, 0.68],
      [0.18, 0.48],
      [0.9, 0.52],
    ];
    let index = 0;
    const emitMove = () => {
      const [x, y] = points[index % points.length];
      index += 1;
      const target = container.querySelector<HTMLElement>(".content") ?? container;
      const rect = target.getBoundingClientRect();
      target.dispatchEvent(
        new MouseEvent("mousemove", {
          bubbles: true,
          clientX: rect.left + rect.width * x,
          clientY: rect.top + rect.height * y,
        }),
      );
    };
    const timeout = window.setTimeout(() => {
      emitMove();
      const interval = window.setInterval(emitMove, 220);
      container.dataset.imageTrailInterval = String(interval);
    }, 250);

    return () => {
      window.clearTimeout(timeout);
      const interval = Number(container.dataset.imageTrailInterval);
      if (interval) window.clearInterval(interval);
    };
  }, []);

  return (
    <div ref={containerRef} className="image-trail-preview">
      <span>Hover Me.</span>
      <Component key={JSON.stringify(props)} {...props} />
    </div>
  );
}

function InteractivePointerHarness({
  Component,
  props,
  children,
}: {
  Component: ComponentType<any>;
  props: Record<string, unknown>;
  children?: ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const points = [
      [0.12, 0.18],
      [0.34, 0.44],
      [0.62, 0.3],
      [0.88, 0.62],
      [0.56, 0.78],
      [0.24, 0.58],
      [0.76, 0.2],
      [0.44, 0.36],
    ];
    let index = 0;
    const emitMove = () => {
      const [x, y] = points[index % points.length];
      index += 1;
      const rect = container.getBoundingClientRect();
      const eventInit = {
        bubbles: true,
        clientX: rect.left + rect.width * x,
        clientY: rect.top + rect.height * y,
      };
      const localTarget = container.querySelector<HTMLElement>(".ribbons-container, .text-cursor-container") ?? container;
      localTarget.dispatchEvent(new MouseEvent("mousemove", eventInit));
      container.dispatchEvent(new MouseEvent("mousemove", eventInit));
      window.dispatchEvent(new MouseEvent("mousemove", eventInit));
    };
    const timeout = window.setTimeout(() => {
      emitMove();
      const interval = window.setInterval(emitMove, 70);
      container.dataset.pointerInterval = String(interval);
    }, 120);

    return () => {
      window.clearTimeout(timeout);
      const interval = Number(container.dataset.pointerInterval);
      if (interval) window.clearInterval(interval);
    };
  }, []);

  return (
    <div ref={containerRef} className="interactive-pointer-preview">
      <Component key={JSON.stringify(props)} {...props} />
      {children}
    </div>
  );
}

function CrosshairHarness({
  Component,
  props,
}: {
  Component: ComponentType<any>;
  props: Record<string, unknown>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const frame = requestAnimationFrame(() => {
      const eventInit = {
        bubbles: true,
        clientX: rect.left + rect.width * 0.52,
        clientY: rect.top + rect.height * 0.5,
      };
      container.dispatchEvent(new MouseEvent("mousemove", eventInit));
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div ref={containerRef} className="crosshair-preview">
      <Component key={JSON.stringify(props)} {...props} containerRef={containerRef} />
      <strong>Target</strong>
    </div>
  );
}

function TextCursorHarness({
  Component,
  props,
}: {
  Component: ComponentType<any>;
  props: Record<string, unknown>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const points = [
      [0.12, 0.24],
      [0.34, 0.38],
      [0.58, 0.32],
      [0.82, 0.52],
      [0.62, 0.72],
      [0.28, 0.64],
    ];
    let index = 0;
    const emitMove = () => {
      const [x, y] = points[index % points.length];
      index += 1;
      const rect = container.getBoundingClientRect();
      const eventInit = {
        bubbles: true,
        clientX: rect.left + rect.width * x,
        clientY: rect.top + rect.height * y,
      };
      const localTarget = container.querySelector<HTMLElement>(".text-cursor-container") ?? container;
      localTarget.dispatchEvent(new MouseEvent("mousemove", eventInit));
      container.dispatchEvent(new MouseEvent("mousemove", eventInit));
      window.dispatchEvent(new MouseEvent("mousemove", eventInit));
    };
    const interval = window.setInterval(emitMove, 90);
    emitMove();
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div ref={containerRef} className="text-cursor-preview">
      <span>Hover Around!</span>
      <Component key={JSON.stringify(props)} {...props} />
    </div>
  );
}

function TargetCursorHarness({
  Component,
  props,
}: {
  Component: ComponentType<any>;
  props: Record<string, unknown>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const target = container.querySelector<HTMLElement>(".cursor-target");
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const frame = requestAnimationFrame(() => {
      window.dispatchEvent(
        new MouseEvent("mousemove", {
          bubbles: true,
          clientX: rect.left + rect.width / 2,
          clientY: rect.top + rect.height / 2,
        }),
      );
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div ref={containerRef} className="target-cursor-preview">
      <Component key={JSON.stringify(props)} {...props} />
      <div className="target-cursor-preview-copy">Hover Below.</div>
      <div className="target-cursor-preview-grid">
        {["THIS", "FEELS", "QUITE", "SNAPPY"].map((label) => (
          <button className="sample-button cursor-target" key={label} type="button">
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function BubbleMenuHarness({
  Component,
  props,
}: {
  Component: ComponentType<any>;
  props: Record<string, unknown>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const button = containerRef.current?.querySelector<HTMLButtonElement>(".menu-btn");
    if (!button) return;
    const timeout = window.setTimeout(() => button.click(), 250);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <div ref={containerRef} className="bubble-menu-preview">
      <Component key={JSON.stringify(props)} {...props} />
    </div>
  );
}

function FolderHarness({
  Component,
  props,
}: {
  Component: ComponentType<any>;
  props: Record<string, unknown>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const button = containerRef.current?.querySelector<HTMLElement>(".folder");
    if (!button) return;
    const timeout = window.setTimeout(() => button.click(), 250);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <div ref={containerRef} className="folder-preview">
      <Component key={JSON.stringify(props)} {...props} />
    </div>
  );
}
