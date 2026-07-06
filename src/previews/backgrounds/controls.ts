import type { ControlDefinition } from "../../catalog/types";

export const datalinesControls: ControlDefinition[] = [
  { kind: "color", key: "lineColor", label: "Line color", defaultValue: "#00f3ff" },
  { kind: "color", key: "bgColor", label: "Background", defaultValue: "#050505" },
  { kind: "color", key: "bgGridColor", label: "Grid color", defaultValue: "#19353a" },
  { kind: "range", key: "cellSize", label: "Cell size", min: 28, max: 90, step: 2, defaultValue: 50 },
  { kind: "range", key: "maxLines", label: "Max lines", min: 1, max: 30, step: 1, defaultValue: 12 },
  { kind: "range", key: "baseSpeed", label: "Speed", min: 0.5, max: 6, step: 0.5, defaultValue: 2 },
  { kind: "range", key: "lineLength", label: "Line length", min: 50, max: 260, step: 10, defaultValue: 150 },
  { kind: "range", key: "spawnProbability", label: "Spawn", min: 0.01, max: 0.35, step: 0.01, defaultValue: 0.1 },
  { kind: "toggle", key: "overlay", label: "Overlay", defaultValue: false },
];

export const hexagonsControls: ControlDefinition[] = [
  { kind: "color", key: "bgColor", label: "Background", defaultValue: "#050505" },
  { kind: "color", key: "hexBorderColor", label: "Border", defaultValue: "#1a7c86" },
  { kind: "range", key: "hexSize", label: "Hex size", min: 24, max: 80, step: 2, defaultValue: 40 },
  { kind: "range", key: "borderWidth", label: "Border width", min: 0.5, max: 3, step: 0.5, defaultValue: 1 },
  { kind: "toggle", key: "hoverEffect", label: "Hover", defaultValue: true },
  { kind: "toggle", key: "borderGlowEffect", label: "Glow", defaultValue: false },
  { kind: "toggle", key: "beamEffect", label: "Beams", defaultValue: true },
  { kind: "range", key: "beamSpeed", label: "Beam speed", min: 0.5, max: 6, step: 0.5, defaultValue: 2 },
  { kind: "range", key: "beamSpawnProbability", label: "Beam spawn", min: 0.01, max: 0.4, step: 0.01, defaultValue: 0.08 },
  { kind: "toggle", key: "overlay", label: "Overlay", defaultValue: false },
];

export const holographicControls: ControlDefinition[] = [
  { kind: "color", key: "lineColor", label: "Line color", defaultValue: "#00ffff" },
  { kind: "color", key: "bgColor", label: "Background", defaultValue: "#020a0a" },
  { kind: "range", key: "waveAmplitude", label: "Amplitude", min: 0.1, max: 2.5, step: 0.1, defaultValue: 0.8 },
  { kind: "range", key: "waveFrequency", label: "Frequency", min: 0.5, max: 4, step: 0.1, defaultValue: 1.5 },
  { kind: "range", key: "waveSpeed", label: "Speed", min: 0.1, max: 3, step: 0.1, defaultValue: 1 },
  { kind: "range", key: "bumpStrength", label: "Cursor bump", min: 0, max: 6, step: 0.5, defaultValue: 2.5 },
  { kind: "range", key: "gridSegments", label: "Segments", min: 16, max: 120, step: 4, defaultValue: 60 },
  { kind: "range", key: "opacity", label: "Opacity", min: 20, max: 100, step: 5, defaultValue: 100 },
  { kind: "toggle", key: "fog", label: "Fog", defaultValue: true },
];
