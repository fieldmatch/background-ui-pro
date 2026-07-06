export type PremiumReviewMetadata = {
  runtimeStatus: string;
  integrationStatus: string;
  browserReviewStatus: string;
  sourceFidelityStatus: string;
  integrationNotes?: string;
  reviewNotes?: string;
};

export const premiumReviewMetadata: Record<string, PremiumReviewMetadata> = {
  "ballpit": {
    "runtimeStatus": "passes",
    "integrationStatus": "working-local",
    "browserReviewStatus": "passes",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Local integration now passes automated browser review after WebGL lifecycle and shader compatibility fixes. Source fidelity still needs manual comparison against ReactBits before approval.",
    "reviewNotes": "Automated review passes. Do not curate until source fidelity, mobile behavior, and reduced-motion expectations are manually approved."
  },
  "ghost-cursor-studio": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "visual-mismatch-local",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "major-difference",
    "integrationNotes": "Custom local Ghost Cursor variant renders mostly black/empty.",
    "reviewNotes": "Track B priority. Custom variant needs manual review."
  },
  "faulty-terminal": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "gradient-blinds": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "dot-grid": {
    "runtimeStatus": "passes",
    "integrationStatus": "working-local",
    "browserReviewStatus": "passes",
    "sourceFidelityStatus": "matches-source",
    "integrationNotes": "Human approval confirmed source/demo fidelity, local integration stability, desktop/mobile/reduced-motion behavior, metadata, and presets.",
    "reviewNotes": "Human approved after Playwright visual review and manual source-fidelity checklist completion."
  },
  "ghost-cursor": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "visual-mismatch-local",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "major-difference",
    "integrationNotes": "Local preview renders mostly black/empty. Verify wrapper size, contrast, props, z-index, and pointer interaction.",
    "reviewNotes": "Track B priority. Needs manual source-fidelity review."
  },
  "grid-motion": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "hyperspeed": {
    "runtimeStatus": "console-error",
    "integrationStatus": "console-error-local",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Visual effect appears locally, but console reports TypeError in pass initialization.",
    "reviewNotes": "Track B priority. Renders visually but unsafe due captured console error in pass initialization."
  },
  "image-trail": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "light-rays": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "warnings",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "liquid-ether": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "orb": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "prism": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "prismatic-burst": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "ribbons": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "splash-cursor": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "animated-list": {
    "runtimeStatus": "passes",
    "integrationStatus": "working-local",
    "browserReviewStatus": "passes",
    "sourceFidelityStatus": "matches-source",
    "integrationNotes": "Human approval confirmed source/demo fidelity, local integration stability, desktop/mobile/reduced-motion behavior, metadata, and presets.",
    "reviewNotes": "Human approved after Playwright visual review and manual source-fidelity checklist completion."
  },
  "scroll-stack": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "bubble-menu": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "magic-bento": {
    "runtimeStatus": "passes",
    "integrationStatus": "working-local",
    "browserReviewStatus": "passes",
    "sourceFidelityStatus": "matches-source",
    "integrationNotes": "Human approval confirmed source/demo fidelity, local integration stability, desktop/mobile/reduced-motion behavior, metadata, and presets.",
    "reviewNotes": "Human approved after Playwright visual review and manual source-fidelity checklist completion."
  },
  "circular-gallery": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "reflective-card": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "card-nav": {
    "runtimeStatus": "passes",
    "integrationStatus": "working-local",
    "browserReviewStatus": "passes",
    "sourceFidelityStatus": "matches-source",
    "integrationNotes": "Human approval confirmed source/demo fidelity, local integration stability, desktop/mobile/reduced-motion behavior, metadata, and presets.",
    "reviewNotes": "Human approved after Playwright visual review and manual source-fidelity checklist completion."
  },
  "stack": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "fluid-glass": {
    "runtimeStatus": "console-error",
    "integrationStatus": "console-error-local",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "major-difference",
    "integrationNotes": "Local preview renders with visual/layout mismatch and duplicate React root warning.",
    "reviewNotes": "Track B priority. Do not curate until duplicate createRoot/container ownership issue is fixed."
  },
  "pill-nav": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "passes",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "tilted-card": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "masonry": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "glass-surface": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "console-errors",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "dome-gallery": {
    "runtimeStatus": "passes",
    "integrationStatus": "working-local",
    "browserReviewStatus": "passes",
    "sourceFidelityStatus": "minor-difference",
    "integrationNotes": "Human approval confirmed source/demo fidelity, local integration stability, desktop/mobile/reduced-motion behavior, metadata, and presets.",
    "reviewNotes": "Human approved after Playwright visual review and manual source-fidelity checklist completion."
  },
  "chroma-grid": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "folder": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "staggered-menu": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "model-viewer": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "lanyard": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "profile-card": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "dock": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "gooey-nav": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "pixel-card": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "carousel": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "spotlight-card": {
    "runtimeStatus": "passes",
    "integrationStatus": "working-local",
    "browserReviewStatus": "passes",
    "sourceFidelityStatus": "matches-source",
    "integrationNotes": "Human approval confirmed source/demo fidelity, local integration stability, desktop/mobile/reduced-motion behavior, metadata, and presets.",
    "reviewNotes": "Human approved after Playwright visual review and manual source-fidelity checklist completion."
  },
  "border-glow": {
    "runtimeStatus": "passes",
    "integrationStatus": "working-local",
    "browserReviewStatus": "passes",
    "sourceFidelityStatus": "matches-source",
    "integrationNotes": "Human approval confirmed source/demo fidelity, local integration stability, desktop/mobile/reduced-motion behavior, metadata, and presets.",
    "reviewNotes": "Human approved after Playwright visual review and manual source-fidelity checklist completion."
  },
  "border-glow-new": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "flying-posters": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "card-swap": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "glass-icons": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "decay-card": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "flowing-menu": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "elastic-slider": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "counter": {
    "runtimeStatus": "passes",
    "integrationStatus": "working-local",
    "browserReviewStatus": "passes",
    "sourceFidelityStatus": "matches-source",
    "integrationNotes": "Human approval confirmed source/demo fidelity, local integration stability, desktop/mobile/reduced-motion behavior, metadata, and presets.",
    "reviewNotes": "Human approved after Playwright visual review and manual source-fidelity checklist completion."
  },
  "infinite-menu": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "stepper": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "bounce-cards": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "animated-content": {
    "runtimeStatus": "passes",
    "integrationStatus": "working-local",
    "browserReviewStatus": "passes",
    "sourceFidelityStatus": "matches-source",
    "integrationNotes": "Human approval confirmed source/demo fidelity, local integration stability, desktop/mobile/reduced-motion behavior, metadata, and presets.",
    "reviewNotes": "Human approved after Playwright visual review and manual source-fidelity checklist completion."
  },
  "fade-content": {
    "runtimeStatus": "passes",
    "integrationStatus": "working-local",
    "browserReviewStatus": "passes",
    "sourceFidelityStatus": "matches-source",
    "integrationNotes": "Human approval confirmed source/demo fidelity, local integration stability, desktop/mobile/reduced-motion behavior, metadata, and presets.",
    "reviewNotes": "Human approved after Playwright visual review and manual source-fidelity checklist completion."
  },
  "electric-border": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "orbit-images": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "pixel-transition": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "glare-hover": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "antigravity": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "logo-loop": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "target-cursor": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "magic-rings": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "laser-flow": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "magnet-lines": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "anim-ghost-cursor": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "gradual-blur": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "click-spark": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "magnet": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "strands": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "strands-new": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "sticker-peel": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "pixel-trail": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "cubes": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "metallic-paint": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "noise": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "shape-blur": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "crosshair": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "anim-image-trail": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "anim-ribbons": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "anim-splash-cursor": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "meta-balls": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "blob-cursor": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "star-border": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "split-text": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "passes",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "blur-text": {
    "runtimeStatus": "passes",
    "integrationStatus": "working-local",
    "browserReviewStatus": "passes",
    "sourceFidelityStatus": "matches-source",
    "integrationNotes": "Human approval confirmed source/demo fidelity, local integration stability, desktop/mobile/reduced-motion behavior, metadata, and presets.",
    "reviewNotes": "Human approved after Playwright visual review and manual source-fidelity checklist completion."
  },
  "circular-text": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "text-type": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "shuffle": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "shiny-text": {
    "runtimeStatus": "passes",
    "integrationStatus": "working-local",
    "browserReviewStatus": "passes",
    "sourceFidelityStatus": "matches-source",
    "integrationNotes": "Human approval confirmed source/demo fidelity, local integration stability, desktop/mobile/reduced-motion behavior, metadata, and presets.",
    "reviewNotes": "Human approved after Playwright visual review and manual source-fidelity checklist completion."
  },
  "text-pressure": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "curved-loop": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "fuzzy-text": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "gradient-text": {
    "runtimeStatus": "passes",
    "integrationStatus": "working-local",
    "browserReviewStatus": "passes",
    "sourceFidelityStatus": "matches-source",
    "integrationNotes": "Human approval confirmed source/demo fidelity, local integration stability, desktop/mobile/reduced-motion behavior, metadata, and presets.",
    "reviewNotes": "Human approved after Playwright visual review and manual source-fidelity checklist completion."
  },
  "falling-text": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "text-cursor": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "decrypted-text": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "true-focus": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "scroll-float": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "scroll-reveal": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "passes",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "ascii-text": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "scrambled-text": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "rotating-text": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "glitch-text": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "scroll-velocity": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "variable-proximity": {
    "runtimeStatus": "needs-manual-review",
    "integrationStatus": "not-checked",
    "browserReviewStatus": "not-checked",
    "sourceFidelityStatus": "not-checked",
    "integrationNotes": "Source Integration Debug workflow has not been run for this element.",
    "reviewNotes": "No manual review has been completed yet. Keep as draft until browser review and source fidelity are checked."
  },
  "count-up": {
    "runtimeStatus": "passes",
    "integrationStatus": "working-local",
    "browserReviewStatus": "passes",
    "sourceFidelityStatus": "matches-source",
    "integrationNotes": "Human approval confirmed source/demo fidelity, local integration stability, desktop/mobile/reduced-motion behavior, metadata, and presets.",
    "reviewNotes": "Human approved after Playwright visual review and manual source-fidelity checklist completion."
  }
};
