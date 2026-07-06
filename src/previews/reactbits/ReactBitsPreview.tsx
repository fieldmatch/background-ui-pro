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
    items: sampleItems.map((item) => ({ icon, color: "#06b6d4", label: item.title })),
  },
  "gooey-nav": {
    items: sampleItems.map((item) => ({ label: item.title, href: "#" })),
  },
  "infinite-menu": { items: imageItems },
  masonry: { items: imageItems },
  stack: { randomRotation: true, sensitivity: 180, sendToBackOnClick: true, cardDimensions: { width: 220, height: 280 }, cardsData: imageItems },
  stepper: {
    children: [
      <div className="sample-panel" key="one">Choose component</div>,
      <div className="sample-panel" key="two">Tune props</div>,
      <div className="sample-panel" key="three">Verify preview</div>,
    ],
  },
  "tilted-card": { imageSrc: imageItems[0].image, altText: "Preview", captionText: "Tilted Card" },
  "profile-card": {
    name: "UI Agent",
    title: "Component Selector",
    handle: "catalog",
    status: "Online",
    contactText: "Inspect",
    avatarUrl: imageItems[0].image,
  },
  "spotlight-card": { children: <div className="sample-panel">Spotlight card</div> },
  "pixel-card": { children: <div className="sample-panel">Pixel card</div> },
  "glass-surface": { children: <div className="sample-panel">Glass surface</div> },
  "border-glow": { children: <div className="sample-panel">Border glow</div> },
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
  "gradient-text": { children: text },
  "rotating-text": { texts: ["Backgrounds", "Cards", "Galleries", "Buttons"] },
  "scrambled-text": { children: text },
  "scroll-float": { children: text },
  "scroll-reveal": { children: text },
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
  ballpit: { count: 70, gravity: 0.45, friction: 0.997, wallBounce: 0.95, followCursor: true },
  "dot-grid": { dotSize: 5, gap: 16, baseColor: "#2f3948", activeColor: "#06b6d4" },
  "faulty-terminal": { scale: 1.4, gridMul: [2, 1], digitSize: 1.2, timeScale: 0.5 },
  "gradient-blinds": { gradientColors: ["#06b6d4", "#8b5cf6"], angle: 35 },
  "grid-motion": { items: imageItems.map((item) => item.title) },
  hyperspeed: {},
  "light-rays": { raysColor: "#06b6d4", raysSpeed: 0.7, lightSpread: 0.8 },
  "liquid-ether": { colors: ["#06b6d4", "#8b5cf6", "#14b8a6"], mouseForce: 20 },
  orb: { hue: 190, hoverIntensity: 0.35, rotateOnHover: true },
  prism: { animationType: "rotate", height: 3.5, baseWidth: 5.5 },
  "prismatic-burst": { animationType: "rotate3d", intensity: 1.6, speed: 0.4 },
  ribbons: { colors: ["#06b6d4", "#8b5cf6", "#14b8a6"], baseThickness: 18 },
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
  "faulty-terminal": { load: () => import("../../library/reactbits/Backgrounds/FaultyTerminal/FaultyTerminal"), props: backgroundProps["faulty-terminal"], stage: "background" },
  "gradient-blinds": { load: () => import("../../library/reactbits/Backgrounds/GradientBlinds/GradientBlinds"), props: backgroundProps["gradient-blinds"], stage: "background" },
  "grid-motion": { load: () => import("../../library/reactbits/Backgrounds/GridMotion/GridMotion"), props: backgroundProps["grid-motion"], stage: "background" },
  hyperspeed: { load: () => import("../../library/reactbits/Backgrounds/Hyperspeed/Hyperspeed"), props: backgroundProps.hyperspeed, stage: "background" },
  "light-rays": { load: () => import("../../library/reactbits/Backgrounds/LightRays/LightRays"), props: backgroundProps["light-rays"], stage: "background" },
  "liquid-ether": { load: () => import("../../library/reactbits/Backgrounds/LiquidEther/LiquidEther"), props: backgroundProps["liquid-ether"], stage: "background" },
  orb: { load: () => import("../../library/reactbits/Backgrounds/Orb/Orb"), props: backgroundProps.orb, stage: "background" },
  prism: { load: () => import("../../library/reactbits/Backgrounds/Prism/Prism"), props: backgroundProps.prism, stage: "background" },
  "prismatic-burst": { load: () => import("../../library/reactbits/Backgrounds/PrismaticBurst/PrismaticBurst"), props: backgroundProps["prismatic-burst"], stage: "background" },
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
  "card-nav": { load: () => import("../../library/reactbits/Components/CardNav/CardNav"), props: { logo: "Background UI", items: sampleItems.map((item) => ({ label: item.title, href: "#", ariaLabel: item.title })) }, stage: "wide" },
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
  lanyard: { load: () => import("../../library/reactbits/Components/Lanyard/Lanyard"), props: { position: [0, 0, 24], gravity: [0, -25, 0], frontImage: imageItems[0].image }, stage: "content" },
  "magic-bento": { load: () => import("../../library/reactbits/Components/MagicBento/MagicBento"), props: componentProps["magic-bento"], stage: "wide" },
  masonry: { load: () => import("../../library/reactbits/Components/Masonry/Masonry"), props: componentProps.masonry, stage: "wide" },
  "model-viewer": { load: () => import("../../library/reactbits/Components/ModelViewer/ModelViewer"), props: { url: cardModelUrl, width: "100%", height: 420, autoRotate: true, environmentPreset: "studio" }, stage: "content" },
  "pill-nav": { load: () => import("../../library/reactbits/Components/PillNav/PillNav"), props: { items: sampleItems.map((item) => ({ label: item.title, href: "#" })) }, stage: "wide" },
  "pixel-card": { load: () => import("../../library/reactbits/Components/PixelCard/PixelCard"), props: componentProps["pixel-card"], stage: "content" },
  "profile-card": { load: () => import("../../library/reactbits/Components/ProfileCard/ProfileCard"), props: componentProps["profile-card"], stage: "content" },
  "scroll-stack": { load: () => import("../../library/reactbits/Components/ScrollStack/ScrollStack"), props: { children: sampleItems.map((item) => <div className="sample-panel" key={item.id}>{item.title}</div>) }, stage: "tall" },
  "spotlight-card": { load: () => import("../../library/reactbits/Components/SpotlightCard/SpotlightCard"), props: componentProps["spotlight-card"], stage: "content" },
  stepper: { load: () => import("../../library/reactbits/Components/Stepper/Stepper"), props: componentProps.stepper, stage: "content" },
  "staggered-menu": { load: () => import("../../library/reactbits/Components/StaggeredMenu/StaggeredMenu"), props: { items: sampleItems.map((item) => ({ label: item.title, ariaLabel: item.title, link: "#" })), socialItems: [], isFixed: false }, stage: "wide" },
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
  "card-swap": { load: () => import("../../library/reactbits/Components/CardSwap/CardSwap"), props: { children: sampleItems.map((item) => <div className="sample-panel" key={item.id}>{item.title}</div>) }, stage: "content" },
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
                config.render(LazyComponent, props, config.children)
              ) : (
                <LazyComponent key={JSON.stringify(props)} {...props}>{config.children}</LazyComponent>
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
