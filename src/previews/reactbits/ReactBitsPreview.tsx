import {
  lazy,
  Suspense,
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
import cardModelUrl from "../../library/reactbits/Components/Lanyard/card.glb";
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

const imageItems = Array.from({ length: 8 }, (_, index) => ({
  id: String(index + 1),
  img: `https://picsum.photos/seed/background-ui-${index + 1}/480/360`,
  image: `https://picsum.photos/seed/background-ui-${index + 1}/480/360`,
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

const componentProps: Record<string, Record<string, unknown>> = {
  "animated-content": { children: <div className="sample-panel">Animated content block</div> },
  "fade-content": { children: <div className="sample-panel">Fade content block</div> },
  magnet: { children: <button className="sample-button">Magnet target</button> },
  "star-border": { children: "Star border", as: "button" },
  "electric-border": { children: <div className="sample-panel">Electric border</div> },
  "glare-hover": { children: <div className="sample-panel">Glare hover</div> },
  "pixel-transition": {
    firstContent: <div className="sample-panel">First state</div>,
    secondContent: <div className="sample-panel alt">Second state</div>,
  },
  "animated-list": {
    items: ["Catalog registry", "Preview controls", "Health checks", "Agent metadata"],
  },
  "bounce-cards": { images: imageItems.map((item) => item.image) },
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
  stack: {
    randomRotation: true,
    sensitivity: 180,
    sendToBackOnClick: true,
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
    width: 320,
    height: 140,
    borderRadius: 28,
    backgroundOpacity: 0.14,
    saturation: 1.5,
    children: <strong>Glass Surface</strong>,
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
  "curved-loop": { marqueeText: "Reusable components for agent-built websites" },
  "decrypted-text": { text: "Verified component preview" },
  "falling-text": { text: "Buttons Sidebars Cards Backgrounds Galleries" },
  "fuzzy-text": { children: "Fuzzy" },
  "glitch-text": { children: "Glitch Text" },
  "gradient-text": { children: "Gradient Magic", showBorder: true, animationSpeed: 6 },
  "rotating-text": { texts: ["Backgrounds", "Cards", "Galleries", "Buttons"] },
  "scrambled-text": {
    children: "Scramble on hover",
    style: { maxWidth: 560, margin: 0, textAlign: "center" },
  },
  "scroll-float": {
    children: "Scroll Float",
    containerClassName: "scroll-float-preview",
    textClassName: "scroll-float-preview-text",
    scrollStart: "top bottom",
    scrollEnd: "bottom center",
  },
  "scroll-reveal": { children: "Scroll Reveal brings words into focus", baseOpacity: 0.28 },
  "scroll-velocity": { texts: ["Component catalog", "Agent ready"] },
  "shiny-text": { text },
  shuffle: { text: "Shuffle Text" },
  "split-text": { text },
  "text-cursor": { text: "Text Cursor" },
  "text-pressure": { text: "Pressure" },
  "text-type": { text: ["Reusable", "Verified", "Extensible"] },
  "true-focus": { sentence: "True Focus" },
  "variable-proximity": {
    label: "Variable Proximity",
    fromFontVariationSettings: "'wght' 400, 'opsz' 9",
    toFontVariationSettings: "'wght' 900, 'opsz' 40",
    radius: 140,
  },
};

const backgroundProps: Record<string, Record<string, unknown>> = {
  aurora: {},
  balatro: {},
  ballpit: { count: 70, gravity: 0.45, friction: 0.997, wallBounce: 0.95, followCursor: true },
  beams: {},
  "color-bends": {},
  "dark-veil": {},
  dither: {},
  "dot-field": {},
  "dot-grid": { dotSize: 5, gap: 16, baseColor: "#2f3948", activeColor: "#06b6d4" },
  "evil-eye": {},
  "faulty-terminal": { scale: 1.4, gridMul: [2, 1], digitSize: 1.2, timeScale: 0.5 },
  ferrofluid: {},
  "floating-lines": {},
  galaxy: {},
  "gradient-blinds": { gradientColors: ["#06b6d4", "#8b5cf6"], angle: 35 },
  grainient: {},
  "grid-distortion": { imageSrc: imageItems[0].image },
  "grid-motion": { items: imageItems.map((item) => item.title) },
  "grid-scan": {},
  hyperspeed: {},
  iridescence: {},
  "letter-glitch": {},
  "light-pillar": {},
  "light-rays": { raysColor: "#06b6d4", raysSpeed: 0.7, lightSpread: 0.8 },
  lightfall: {},
  lightning: {},
  "line-waves": {},
  "liquid-chrome": {},
  "liquid-ether": { colors: ["#06b6d4", "#8b5cf6", "#14b8a6"], mouseForce: 20 },
  orb: { hue: 190, hoverIntensity: 0.35, rotateOnHover: true },
  particles: {},
  "pixel-blast": {},
  "pixel-snow": {},
  plasma: {},
  "plasma-wave": {},
  prism: { animationType: "rotate", height: 3.5, baseWidth: 5.5 },
  "prismatic-burst": { animationType: "rotate3d", intensity: 1.6, speed: 0.4 },
  radar: {},
  "ripple-grid": {},
  ribbons: { colors: ["#06b6d4", "#8b5cf6", "#14b8a6"], baseThickness: 18 },
  "shape-grid": {},
  "side-rays": {},
  silk: {},
  "soft-aurora": {},
  threads: {},
  waves: {},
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
  "blob-cursor": { load: () => import("../../library/reactbits/Animations/BlobCursor/BlobCursor"), stage: "content" },
  "click-spark": { load: () => import("../../library/reactbits/Animations/ClickSpark/ClickSpark"), props: { children: <button className="sample-button">Click spark</button> }, stage: "content" },
  crosshair: { load: () => import("../../library/reactbits/Animations/Crosshair/Crosshair"), stage: "content" },
  cubes: { load: () => import("../../library/reactbits/Animations/Cubes/Cubes"), stage: "content" },
  "electric-border": { load: () => import("../../library/reactbits/Animations/ElectricBorder/ElectricBorder"), props: componentProps["electric-border"], stage: "content" },
  "fade-content": { load: () => import("../../library/reactbits/Animations/FadeContent/FadeContent"), props: componentProps["fade-content"], stage: "content" },
  "anim-ghost-cursor": { load: () => import("../../library/reactbits/Animations/GhostCursor/GhostCursor"), stage: "content" },
  "ghost-cursor": { load: () => import("../../library/reactbits/Animations/GhostCursor/GhostCursor"), stage: "background" },
  "glare-hover": { load: () => import("../../library/reactbits/Animations/GlareHover/GlareHover"), props: componentProps["glare-hover"], stage: "content" },
  "gradual-blur": { load: () => import("../../library/reactbits/Animations/GradualBlur/GradualBlur"), stage: "content" },
  "anim-image-trail": { load: () => import("../../library/reactbits/Animations/ImageTrail/ImageTrail"), props: { items: imageItems.map((item) => item.image) }, stage: "content" },
  "image-trail": { load: () => import("../../library/reactbits/Animations/ImageTrail/ImageTrail"), props: { items: imageItems.map((item) => item.image) }, stage: "background" },
  "laser-flow": { load: () => import("../../library/reactbits/Animations/LaserFlow/LaserFlow"), stage: "content" },
  "logo-loop": { load: () => import("../../library/reactbits/Animations/LogoLoop/LogoLoop"), props: { logos: sampleItems.map((item) => ({ node: icon, title: item.title })) }, stage: "content" },
  "magic-rings": { load: () => import("../../library/reactbits/Animations/MagicRings/MagicRings"), stage: "content" },
  magnet: { load: () => import("../../library/reactbits/Animations/Magnet/Magnet"), props: componentProps.magnet, stage: "content" },
  "magnet-lines": { load: () => import("../../library/reactbits/Animations/MagnetLines/MagnetLines"), stage: "content" },
  "meta-balls": { load: () => import("../../library/reactbits/Animations/MetaBalls/MetaBalls"), stage: "content" },
  "metallic-paint": { load: () => import("../../library/reactbits/Animations/MetallicPaint/MetallicPaint"), props: { imageData: imageItems[0].image }, stage: "content" },
  noise: { load: () => import("../../library/reactbits/Animations/Noise/Noise"), stage: "content" },
  "orbit-images": { load: () => import("../../library/reactbits/Animations/OrbitImages/OrbitImages"), props: { images: imageItems.map((item) => item.image), centerContent: <div className="sample-panel">Orbit</div>, itemSize: 72 }, stage: "content" },
  "pixel-trail": { load: () => import("../../library/reactbits/Animations/PixelTrail/PixelTrail"), props: { color: "#06b6d4", gridSize: 42 }, stage: "content" },
  "pixel-transition": { load: () => import("../../library/reactbits/Animations/PixelTransition/PixelTransition"), props: componentProps["pixel-transition"], stage: "content" },
  "anim-ribbons": { load: () => import("../../library/reactbits/Animations/Ribbons/Ribbons"), props: backgroundProps.ribbons, stage: "content" },
  ribbons: { load: () => import("../../library/reactbits/Animations/Ribbons/Ribbons"), props: backgroundProps.ribbons, stage: "background" },
  "shape-blur": { load: () => import("../../library/reactbits/Animations/ShapeBlur/ShapeBlur"), stage: "content" },
  "anim-splash-cursor": { load: () => import("../../library/reactbits/Animations/SplashCursor/SplashCursor"), stage: "content" },
  "splash-cursor": { load: () => import("../../library/reactbits/Animations/SplashCursor/SplashCursor"), stage: "background" },
  "star-border": { load: () => import("../../library/reactbits/Animations/StarBorder/StarBorder"), props: componentProps["star-border"], stage: "content" },
  "sticker-peel": { load: () => import("../../library/reactbits/Animations/StickerPeel/StickerPeel"), props: { imageSrc: imageItems[0].image, width: 220, rotate: 8 }, stage: "content" },
  strands: { load: () => import("../../library/reactbits/Animations/Strands/Strands"), stage: "content" },
  "target-cursor": { load: () => import("../../library/reactbits/Animations/TargetCursor/TargetCursor"), stage: "content" },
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
  hyperspeed: { load: () => import("../../library/reactbits/Backgrounds/Hyperspeed/Hyperspeed"), props: backgroundProps.hyperspeed, stage: "background" },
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
    },
  ])) as Record<string, PreviewConfig>,
  "animated-list": { load: () => import("../../library/reactbits/Components/AnimatedList/AnimatedList"), props: componentProps["animated-list"], stage: "content" },
  "bounce-cards": { load: () => import("../../library/reactbits/Components/BounceCards/BounceCards"), props: componentProps["bounce-cards"], stage: "content" },
  "bubble-menu": { load: () => import("../../library/reactbits/Components/BubbleMenu/BubbleMenu"), stage: "content" },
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
  folder: { load: () => import("../../library/reactbits/Components/Folder/Folder"), stage: "content" },
  "glass-icons": { load: () => import("../../library/reactbits/Components/GlassIcons/GlassIcons"), props: componentProps["glass-icons"], stage: "content" },
  "glass-surface": { load: () => import("../../library/reactbits/Components/GlassSurface/GlassSurface"), props: componentProps["glass-surface"], stage: "content" },
  "gooey-nav": { load: () => import("../../library/reactbits/Components/GooeyNav/GooeyNav"), props: componentProps["gooey-nav"], stage: "content" },
  "infinite-menu": { load: () => import("../../library/reactbits/Components/InfiniteMenu/InfiniteMenu"), props: componentProps["infinite-menu"], stage: "content" },
  lanyard: { load: () => import("../../library/reactbits/Components/Lanyard/Lanyard"), props: { position: [0, 0, 30], gravity: [0, -8, 0], fov: 20 }, stage: "content" },
  "magic-bento": { load: () => import("../../library/reactbits/Components/MagicBento/MagicBento"), props: componentProps["magic-bento"], stage: "wide" },
  masonry: { load: () => import("../../library/reactbits/Components/Masonry/Masonry"), props: componentProps.masonry, stage: "wide" },
  "model-viewer": {
    load: () => import("../../library/reactbits/Components/ModelViewer/ModelViewer"),
    props: {
      url: cardModelUrl,
      width: "100%",
      height: 420,
      autoFrame: true,
      defaultRotationX: 90,
      defaultRotationY: 0,
      defaultZoom: 1.2,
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
