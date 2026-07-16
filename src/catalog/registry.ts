import type { CatalogCategory, CatalogItem, CatalogStatus } from "./types";
import { DatalinesPreview } from "../previews/backgrounds/DatalinesPreview";
import { HexagonsPreview } from "../previews/backgrounds/HexagonsPreview";
import { HolographicTerrainPreview } from "../previews/backgrounds/HolographicTerrainPreview";
import {
  datalinesControls,
  hexagonsControls,
  holographicControls,
} from "../previews/backgrounds/controls";
import { makeReactBitsPreview, reactBitsConfigs } from "../previews/reactbits/ReactBitsPreview";
import { premiumReviewMetadata } from "./premiumReviewMetadata";

type SourceRow = {
  name: string;
  id: string;
  category: CatalogCategory;
  path: string;
};

type SourceTuple = [string, string, CatalogCategory, string];

const localItems: CatalogItem[] = [
  {
    id: "datalines",
    name: "Datalines",
    category: "backgrounds",
    source: {
      label: "Local custom background",
      localPath: "local-backgrounds/DatalinesWithGrid.tsx",
    },
    tags: ["background", "grid", "data", "canvas", "hero", "dark"],
    useCases: ["Tech hero sections", "Data dashboards", "Cyber visual sections"],
    dependencies: ["react"],
    status: "ready",
    Preview: DatalinesPreview,
    controls: datalinesControls,
  },
  {
    id: "hexagons",
    name: "Hexagons",
    category: "backgrounds",
    source: {
      label: "Local custom background",
      localPath: "local-backgrounds/Hexagons.tsx",
    },
    tags: ["background", "hexagon", "canvas", "interactive", "grid", "dark"],
    useCases: ["SaaS hero backgrounds", "Security pages", "Network visuals"],
    dependencies: ["react"],
    status: "ready",
    Preview: HexagonsPreview,
    controls: hexagonsControls,
  },
  {
    id: "holographic",
    name: "Holographic",
    category: "backgrounds",
    source: {
      label: "Local custom background",
      localPath: "local-backgrounds/HolographicTerrain.tsx",
    },
    tags: ["background", "three", "webgl", "terrain", "interactive", "hero"],
    useCases: ["Immersive hero sections", "AI product pages", "3D data scenes"],
    dependencies: ["react", "three"],
    status: "ready",
    Preview: HolographicTerrainPreview,
    controls: holographicControls,
  },
  {
    id: "diamond-pit",
    name: "Diamond Pit",
    category: "backgrounds",
    source: {
      label: "Local Ballpit variant",
      localPath: "src/library/reactbits/Backgrounds/DiamondPit/DiamondPit.tsx",
    },
    tags: ["background", "three", "webgl", "interactive", "diamonds", "hero"],
    useCases: ["Luxury hero sections", "Jewelry visuals", "Premium interactive backgrounds"],
    dependencies: ["react", "three", "gsap"],
    status: "ready",
    Preview: makeReactBitsPreview("diamond-pit"),
    notes: "Uses the local Ballpit physics and interaction model with a diamond-shaped instanced mesh.",
  },
];

const sourceRows: SourceRow[] = ([
  ["Aurora", "aurora", "backgrounds", "backgrounds/aurora"],
  ["Balatro", "balatro", "backgrounds", "backgrounds/balatro"],
  ["Ballpit", "ballpit", "backgrounds", "backgrounds/ballpit"],
  ["Beams", "beams", "backgrounds", "backgrounds/beams"],
  ["Color Bends", "color-bends", "backgrounds", "backgrounds/color-bends"],
  ["Dark Veil", "dark-veil", "backgrounds", "backgrounds/dark-veil"],
  ["Dither", "dither", "backgrounds", "backgrounds/dither"],
  ["Dot Field", "dot-field", "backgrounds", "backgrounds/dot-field"],
  ["Dot Grid", "dot-grid", "backgrounds", "backgrounds/dot-grid"],
  ["Evil Eye", "evil-eye", "backgrounds", "backgrounds/evil-eye"],
  ["Faulty Terminal", "faulty-terminal", "backgrounds", "backgrounds/faulty-terminal"],
  ["Ferrofluid", "ferrofluid", "backgrounds", "backgrounds/ferrofluid"],
  ["Floating Lines", "floating-lines", "backgrounds", "backgrounds/floating-lines"],
  ["Galaxy", "galaxy", "backgrounds", "backgrounds/galaxy"],
  ["Ghost Cursor", "ghost-cursor", "backgrounds", "animations/ghost-cursor"],
  ["Gradient Blinds", "gradient-blinds", "backgrounds", "backgrounds/gradient-blinds"],
  ["Grainient", "grainient", "backgrounds", "backgrounds/grainient"],
  ["Grid Distortion", "grid-distortion", "backgrounds", "backgrounds/grid-distortion"],
  ["Grid Motion", "grid-motion", "backgrounds", "backgrounds/grid-motion"],
  ["Grid Scan", "grid-scan", "backgrounds", "backgrounds/grid-scan"],
  ["Hyperspeed", "hyperspeed", "backgrounds", "backgrounds/hyperspeed"],
  ["Iridescence", "iridescence", "backgrounds", "backgrounds/iridescence"],
  ["Letter Glitch", "letter-glitch", "backgrounds", "backgrounds/letter-glitch"],
  ["Light Pillar", "light-pillar", "backgrounds", "backgrounds/light-pillar"],
  ["Image Trail", "image-trail", "backgrounds", "animations/image-trail"],
  ["Light Rays", "light-rays", "backgrounds", "backgrounds/light-rays"],
  ["Lightfall", "lightfall", "backgrounds", "backgrounds/lightfall"],
  ["Lightning", "lightning", "backgrounds", "backgrounds/lightning"],
  ["Line Waves", "line-waves", "backgrounds", "backgrounds/line-waves"],
  ["Liquid Chrome", "liquid-chrome", "backgrounds", "backgrounds/liquid-chrome"],
  ["Liquid Ether", "liquid-ether", "backgrounds", "backgrounds/liquid-ether"],
  ["Orb", "orb", "backgrounds", "backgrounds/orb"],
  ["Particles", "particles", "backgrounds", "backgrounds/particles"],
  ["Pixel Blast", "pixel-blast", "backgrounds", "backgrounds/pixel-blast"],
  ["Pixel Snow", "pixel-snow", "backgrounds", "backgrounds/pixel-snow"],
  ["Plasma", "plasma", "backgrounds", "backgrounds/plasma"],
  ["Plasma Wave", "plasma-wave", "backgrounds", "backgrounds/plasma-wave"],
  ["Prism", "prism", "backgrounds", "backgrounds/prism"],
  ["Prismatic Burst", "prismatic-burst", "backgrounds", "backgrounds/prismatic-burst"],
  ["Radar", "radar", "backgrounds", "backgrounds/radar"],
  ["Ribbons", "ribbons", "backgrounds", "animations/ribbons"],
  ["Ripple Grid", "ripple-grid", "backgrounds", "backgrounds/ripple-grid"],
  ["Shape Grid", "shape-grid", "backgrounds", "backgrounds/shape-grid"],
  ["Side Rays", "side-rays", "backgrounds", "backgrounds/side-rays"],
  ["Silk", "silk", "backgrounds", "backgrounds/silk"],
  ["Soft Aurora", "soft-aurora", "backgrounds", "backgrounds/soft-aurora"],
  ["Splash Cursor", "splash-cursor", "backgrounds", "animations/splash-cursor"],
  ["Threads", "threads", "backgrounds", "backgrounds/threads"],
  ["Waves", "waves", "backgrounds", "backgrounds/waves"],
  ["Animated Content", "animated-content", "animations", "animations/animated-content"],
  ["Antigravity", "antigravity", "animations", "animations/antigravity"],
  ["Blob Cursor", "blob-cursor", "animations", "animations/blob-cursor"],
  ["Click Spark", "click-spark", "animations", "animations/click-spark"],
  ["Crosshair", "crosshair", "animations", "animations/crosshair"],
  ["Cubes", "cubes", "animations", "animations/cubes"],
  ["Electric Border", "electric-border", "animations", "animations/electric-border"],
  ["Fade Content", "fade-content", "animations", "animations/fade-content"],
  ["Ghost Cursor", "anim-ghost-cursor", "animations", "animations/ghost-cursor"],
  ["Glare Hover", "glare-hover", "animations", "animations/glare-hover"],
  ["Gradual Blur", "gradual-blur", "animations", "animations/gradual-blur"],
  ["Image Trail", "anim-image-trail", "animations", "animations/image-trail"],
  ["Laser Flow", "laser-flow", "animations", "animations/laser-flow"],
  ["Logo Loop", "logo-loop", "animations", "animations/logo-loop"],
  ["Magic Rings", "magic-rings", "animations", "animations/magic-rings"],
  ["Magnet", "magnet", "animations", "animations/magnet"],
  ["Magnet Lines", "magnet-lines", "animations", "animations/magnet-lines"],
  ["Meta Balls", "meta-balls", "animations", "animations/meta-balls"],
  ["Metallic Paint", "metallic-paint", "animations", "animations/metallic-paint"],
  ["Noise", "noise", "animations", "animations/noise"],
  ["Orbit Images", "orbit-images", "animations", "animations/orbit-images"],
  ["Pixel Trail", "pixel-trail", "animations", "animations/pixel-trail"],
  ["Pixel Transition", "pixel-transition", "animations", "animations/pixel-transition"],
  ["Ribbons", "anim-ribbons", "animations", "animations/ribbons"],
  ["Shape Blur", "shape-blur", "animations", "animations/shape-blur"],
  ["Splash Cursor", "anim-splash-cursor", "animations", "animations/splash-cursor"],
  ["Star Border", "star-border", "animations", "animations/star-border"],
  ["Sticker Peel", "sticker-peel", "animations", "animations/sticker-peel"],
  ["Strands", "strands", "animations", "animations/strands"],
  ["Target Cursor", "target-cursor", "animations", "animations/target-cursor"],
  ["ASCII Text", "ascii-text", "text-animations", "text-animations/ascii-text"],
  ["Blur Text", "blur-text", "text-animations", "text-animations/blur-text"],
  ["Circular Text", "circular-text", "text-animations", "text-animations/circular-text"],
  ["Count Up", "count-up", "text-animations", "text-animations/count-up"],
  ["Curved Loop", "curved-loop", "text-animations", "text-animations/curved-loop"],
  ["Decrypted Text", "decrypted-text", "text-animations", "text-animations/decrypted-text"],
  ["Falling Text", "falling-text", "text-animations", "text-animations/falling-text"],
  ["Fuzzy Text", "fuzzy-text", "text-animations", "text-animations/fuzzy-text"],
  ["Glitch Text", "glitch-text", "text-animations", "text-animations/glitch-text"],
  ["Gradient Text", "gradient-text", "text-animations", "text-animations/gradient-text"],
  ["Rotating Text", "rotating-text", "text-animations", "text-animations/rotating-text"],
  ["Scrambled Text", "scrambled-text", "text-animations", "text-animations/scrambled-text"],
  ["Scroll Float", "scroll-float", "text-animations", "text-animations/scroll-float"],
  ["Scroll Reveal", "scroll-reveal", "text-animations", "text-animations/scroll-reveal"],
  ["Scroll Velocity", "scroll-velocity", "text-animations", "text-animations/scroll-velocity"],
  ["Shiny Text", "shiny-text", "text-animations", "text-animations/shiny-text"],
  ["Shuffle", "shuffle", "text-animations", "text-animations/shuffle"],
  ["Split Text", "split-text", "text-animations", "text-animations/split-text"],
  ["Text Cursor", "text-cursor", "text-animations", "text-animations/text-cursor"],
  ["Text Pressure", "text-pressure", "text-animations", "text-animations/text-pressure"],
  ["Text Type", "text-type", "text-animations", "text-animations/text-type"],
  ["True Focus", "true-focus", "text-animations", "text-animations/true-focus"],
  ["Variable Proximity", "variable-proximity", "text-animations", "text-animations/variable-proximity"],
  ["Animated List", "animated-list", "components", "components/animated-list"],
  ["Bounce Cards", "bounce-cards", "components", "components/bounce-cards"],
  ["Bubble Menu", "bubble-menu", "components", "components/bubble-menu"],
  ["Card Nav", "card-nav", "components", "components/card-nav"],
  ["Chroma Grid", "chroma-grid", "components", "components/chroma-grid"],
  ["Counter", "counter", "components", "components/counter"],
  ["Dock", "dock", "components", "components/dock"],
  ["Elastic Slider", "elastic-slider", "components", "components/elastic-slider"],
  ["Flowing Menu", "flowing-menu", "components", "components/flowing-menu"],
  ["Fluid Glass", "fluid-glass", "components", "components/fluid-glass"],
  ["Folder", "folder", "components", "components/folder"],
  ["Glass Icons", "glass-icons", "components", "components/glass-icons"],
  ["Gooey Nav", "gooey-nav", "components", "components/gooey-nav"],
  ["Infinite Menu", "infinite-menu", "components", "components/infinite-menu"],
  ["Lanyard", "lanyard", "components", "components/lanyard"],
  ["Model Viewer", "model-viewer", "components", "components/model-viewer"],
  ["Pill Nav", "pill-nav", "components", "components/pill-nav"],
  ["Scroll Stack", "scroll-stack", "components", "components/scroll-stack"],
  ["Staggered Menu", "staggered-menu", "components", "components/staggered-menu"],
  ["Stepper", "stepper", "components", "components/stepper"],
  ["Border Glow", "border-glow", "cards", "components/border-glow"],
  ["Card Swap", "card-swap", "cards", "components/card-swap"],
  ["Decay Card", "decay-card", "cards", "components/decay-card"],
  ["Glass Surface", "glass-surface", "cards", "components/glass-surface"],
  ["Magic Bento", "magic-bento", "cards", "components/magic-bento"],
  ["Pixel Card", "pixel-card", "cards", "components/pixel-card"],
  ["Profile Card", "profile-card", "cards", "components/profile-card"],
  ["Reflective Card", "reflective-card", "cards", "components/reflective-card"],
  ["Spotlight Card", "spotlight-card", "cards", "components/spotlight-card"],
  ["Tilted Card", "tilted-card", "cards", "components/tilted-card"],
  ["Carousel", "carousel", "galleries", "components/carousel"],
  ["Circular Gallery", "circular-gallery", "galleries", "components/circular-gallery"],
  ["Dome Gallery", "dome-gallery", "galleries", "components/dome-gallery"],
  ["Flying Posters", "flying-posters", "galleries", "components/flying-posters"],
  ["Masonry", "masonry", "galleries", "components/masonry"],
  ["Stack", "stack", "galleries", "components/stack"],
] satisfies SourceTuple[]).map(([name, id, category, path]) => ({
  name,
  id,
  category,
  path,
}));

const importedIds = new Set(localItems.map((item) => item.id));

function getImportedStatus(id: string, isImported: boolean, hasPath: boolean): CatalogStatus {
  if (!isImported) return hasPath ? "needs-review" : "missing-demo";

  return "ready";
}

function getImportedNotes(id: string, isImported: boolean, hasPath: boolean) {
  if (!isImported) {
    return hasPath
      ? "Registered from animation-sources.md. Code preview has not been imported yet."
      : "Registered from animation-sources.md, but the source link was unavailable.";
  }

  const review = premiumReviewMetadata[id];
  const base = "Uses local source copied from ReactBits src/ts-default and rendered through the catalog preview harness.";
  if (!review) return `${base} No review metadata was found; keep this item in review.`;
  const localFix =
    id === "fluid-glass"
      ? "Local fix: copied required /assets/demo/*.webp assets and adjusted the preview wrapper; targeted browser check now renders without preview, console, or page errors."
      : undefined;
  return [
    base,
    `Review status: runtime=${review.runtimeStatus}, integration=${review.integrationStatus}, browser=${review.browserReviewStatus}, source fidelity=${review.sourceFidelityStatus}.`,
    localFix,
    review.integrationNotes,
    review.reviewNotes,
  ]
    .filter(Boolean)
    .join(" ");
}

const externalItems: CatalogItem[] = sourceRows
  .filter((row) => !importedIds.has(row.id))
  .map((row) => {
    const Preview = makeReactBitsPreview(row.id);
    const isImported = Boolean(reactBitsConfigs[row.id]);
    const status = getImportedStatus(row.id, isImported, Boolean(row.path));

    return {
      id: row.id,
      name: row.name,
      category: row.category,
      source: {
        label: isImported ? "Imported ReactBits source" : "ReactBits",
        localPath: isImported ? "src/library/reactbits" : undefined,
        url: !isImported && row.path ? `https://reactbits.dev/${row.path}` : undefined,
      },
      tags: [row.category, row.id, isImported ? "imported" : "queued"],
      useCases: isImported
        ? ["Reusable ReactBits component with local preview harness"]
        : ["Pending import from source documentation"],
      dependencies: isImported ? ["react"] : [],
      status,
      Preview,
      notes: getImportedNotes(row.id, isImported, Boolean(row.path)),
    } satisfies CatalogItem;
  });

export const catalogItems: CatalogItem[] = [...localItems, ...externalItems];

export function getCatalogItem(id: string) {
  return catalogItems.find((item) => item.id === id);
}
