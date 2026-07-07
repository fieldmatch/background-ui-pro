import type { ControlDefinition } from "../../catalog/types";

export const premiumControlSpecs: Record<string, ControlDefinition[]> = {
  "datalines": [
    {
      "kind": "color",
      "key": "bgColor",
      "label": "Background color",
      "defaultValue": "#050505"
    },
    {
      "kind": "color",
      "key": "lineColor",
      "label": "Line color",
      "defaultValue": "#00f3ff"
    },
    {
      "kind": "color",
      "key": "gridColor",
      "label": "Grid color",
      "defaultValue": "#0b3a3d"
    },
    {
      "kind": "range",
      "key": "cellSize",
      "label": "Cell size",
      "min": 24,
      "max": 100,
      "step": 1,
      "defaultValue": 50
    },
    {
      "kind": "range",
      "key": "maxLines",
      "label": "Max lines",
      "min": 1,
      "max": 40,
      "step": 1,
      "defaultValue": 10
    },
    {
      "kind": "range",
      "key": "baseSpeed",
      "label": "Speed",
      "min": 0.5,
      "max": 8,
      "step": 0.1,
      "defaultValue": 2
    },
    {
      "kind": "range",
      "key": "lineLength",
      "label": "Line length",
      "min": 40,
      "max": 400,
      "step": 1,
      "defaultValue": 150
    },
    {
      "kind": "range",
      "key": "spawnProbability",
      "label": "Spawn rate",
      "min": 0,
      "max": 0.5,
      "step": 0.01,
      "defaultValue": 0.1
    },
    {
      "kind": "toggle",
      "key": "overlay",
      "label": "Overlay",
      "defaultValue": true
    }
  ],
  "hexagons": [
    {
      "kind": "color",
      "key": "bgColor",
      "label": "Background color",
      "defaultValue": "#050505"
    },
    {
      "kind": "color",
      "key": "hexColor",
      "label": "Hex fill",
      "defaultValue": "#050505"
    },
    {
      "kind": "color",
      "key": "hexBorderColor",
      "label": "Border color",
      "defaultValue": "#00f3ff"
    },
    {
      "kind": "range",
      "key": "hexSize",
      "label": "Hex size",
      "min": 18,
      "max": 90,
      "step": 1,
      "defaultValue": 40
    },
    {
      "kind": "range",
      "key": "borderWidth",
      "label": "Border width",
      "min": 0.5,
      "max": 4,
      "step": 0.1,
      "defaultValue": 1
    },
    {
      "kind": "toggle",
      "key": "hoverEffect",
      "label": "Hover",
      "defaultValue": true
    },
    {
      "kind": "toggle",
      "key": "beamEffect",
      "label": "Beams",
      "defaultValue": true
    },
    {
      "kind": "range",
      "key": "maxBeams",
      "label": "Max beams",
      "min": 0,
      "max": 60,
      "step": 1,
      "defaultValue": 20
    },
    {
      "kind": "range",
      "key": "beamSpeed",
      "label": "Beam speed",
      "min": 0.5,
      "max": 8,
      "step": 0.1,
      "defaultValue": 2
    },
    {
      "kind": "toggle",
      "key": "overlay",
      "label": "Overlay",
      "defaultValue": true
    }
  ],
  "holographic": [
    {
      "kind": "color",
      "key": "bgColor",
      "label": "Background color",
      "defaultValue": "#020a0a"
    },
    {
      "kind": "color",
      "key": "lineColor",
      "label": "Line color",
      "defaultValue": "#00ffff"
    },
    {
      "kind": "range",
      "key": "waveAmplitude",
      "label": "Wave amplitude",
      "min": 0,
      "max": 4,
      "step": 0.1,
      "defaultValue": 0.8
    },
    {
      "kind": "range",
      "key": "waveFrequency",
      "label": "Wave frequency",
      "min": 0.1,
      "max": 4,
      "step": 0.1,
      "defaultValue": 0.5
    },
    {
      "kind": "range",
      "key": "waveSpeed",
      "label": "Wave speed",
      "min": 0,
      "max": 4,
      "step": 0.1,
      "defaultValue": 1
    },
    {
      "kind": "range",
      "key": "bumpStrength",
      "label": "Bump strength",
      "min": 0,
      "max": 8,
      "step": 0.1,
      "defaultValue": 2
    },
    {
      "kind": "range",
      "key": "planeWidth",
      "label": "Plane width",
      "min": 16,
      "max": 140,
      "step": 1,
      "defaultValue": 96
    },
    {
      "kind": "range",
      "key": "planeDepth",
      "label": "Plane depth",
      "min": 16,
      "max": 140,
      "step": 1,
      "defaultValue": 72
    },
    {
      "kind": "range",
      "key": "cameraHeight",
      "label": "Camera height",
      "min": 3,
      "max": 24,
      "step": 0.5,
      "defaultValue": 12
    },
    {
      "kind": "range",
      "key": "opacity",
      "label": "Opacity",
      "min": 5,
      "max": 100,
      "step": 1,
      "defaultValue": 100
    },
    {
      "kind": "toggle",
      "key": "fog",
      "label": "Fog",
      "defaultValue": true
    }
  ],
  "ballpit": [
    {
      "kind": "range",
      "key": "count",
      "label": "Ball count",
      "min": 10,
      "max": 500,
      "step": 10,
      "defaultValue": 100
    },
    {
      "kind": "range",
      "key": "gravity",
      "label": "Gravity",
      "min": 0,
      "max": 2,
      "step": 0.1,
      "defaultValue": 0.5
    },
    {
      "kind": "range",
      "key": "friction",
      "label": "Friction",
      "min": 0.9,
      "max": 1,
      "step": 0.001,
      "defaultValue": 0.9975
    },
    {
      "kind": "range",
      "key": "wallBounce",
      "label": "Wall bounce",
      "min": 0.5,
      "max": 1,
      "step": 0.01,
      "defaultValue": 0.95
    },
    {
      "kind": "toggle",
      "key": "followCursor",
      "label": "Follow cursor",
      "defaultValue": true
    },
    {
      "kind": "colorArray",
      "key": "colors",
      "label": "Colors",
      "defaultValue": [
        "#5227ff",
        "#7cff67",
        "#ff6b6b"
      ],
      "minItems": 1,
      "maxItems": 6
    }
  ],
  "ghost-cursor-studio": [
    {
      "kind": "range",
      "key": "trailLength",
      "label": "Trail length",
      "min": 10,
      "max": 100,
      "step": 5,
      "defaultValue": 65
    },
    {
      "kind": "range",
      "key": "inertia",
      "label": "Inertia",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0.9
    },
    {
      "kind": "range",
      "key": "grainIntensity",
      "label": "Grain intensity",
      "min": 0,
      "max": 0.3,
      "step": 0.01,
      "defaultValue": 0.03
    },
    {
      "kind": "range",
      "key": "bloomStrength",
      "label": "Bloom strength",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0
    },
    {
      "kind": "range",
      "key": "bloomRadius",
      "label": "Bloom radius",
      "min": 0,
      "max": 3,
      "step": 0.1,
      "defaultValue": 1
    },
    {
      "kind": "range",
      "key": "brightness",
      "label": "Brightness",
      "min": 0.1,
      "max": 5,
      "step": 0.1,
      "defaultValue": 2
    },
    {
      "kind": "color",
      "key": "color",
      "label": "Color",
      "defaultValue": "#b497cf"
    },
    {
      "kind": "range",
      "key": "edgeIntensity",
      "label": "Edge intensity",
      "min": 0,
      "max": 1,
      "step": 0.1,
      "defaultValue": 0
    }
  ],
  "faulty-terminal": [
    {
      "kind": "range",
      "key": "scale",
      "label": "Scale",
      "min": 0.5,
      "max": 3,
      "step": 0.1,
      "defaultValue": 1
    },
    {
      "kind": "range",
      "key": "digitSize",
      "label": "Digit size",
      "min": 0.5,
      "max": 5,
      "step": 0.1,
      "defaultValue": 1.5
    },
    {
      "kind": "range",
      "key": "scanlineIntensity",
      "label": "Scanline intensity",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0.3
    },
    {
      "kind": "range",
      "key": "glitchAmount",
      "label": "Glitch amount",
      "min": 0,
      "max": 3,
      "step": 0.1,
      "defaultValue": 1
    },
    {
      "kind": "range",
      "key": "flickerAmount",
      "label": "Flicker amount",
      "min": 0,
      "max": 3,
      "step": 0.1,
      "defaultValue": 1
    },
    {
      "kind": "range",
      "key": "noiseAmp",
      "label": "Noise amp",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0
    },
    {
      "kind": "range",
      "key": "chromaticAberration",
      "label": "Chromatic aberration",
      "min": 0,
      "max": 0.1,
      "step": 0.005,
      "defaultValue": 0
    },
    {
      "kind": "range",
      "key": "dither",
      "label": "Dither",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0
    },
    {
      "kind": "range",
      "key": "curvature",
      "label": "Curvature",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0.2
    },
    {
      "kind": "color",
      "key": "tint",
      "label": "Tint",
      "defaultValue": "#ffffff"
    },
    {
      "kind": "toggle",
      "key": "mouseReact",
      "label": "Mouse react",
      "defaultValue": true
    },
    {
      "kind": "range",
      "key": "mouseStrength",
      "label": "Mouse strength",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0.2
    },
    {
      "kind": "range",
      "key": "brightness",
      "label": "Brightness",
      "min": 0.2,
      "max": 2,
      "step": 0.1,
      "defaultValue": 1
    }
  ],
  "gradient-blinds": [
    {
      "kind": "colorArray",
      "key": "gradientColors",
      "label": "Gradient colors",
      "defaultValue": [
        "#ff9ffc",
        "#5227ff"
      ],
      "minItems": 2,
      "maxItems": 8
    },
    {
      "kind": "range",
      "key": "angle",
      "label": "Angle",
      "min": -180,
      "max": 180,
      "step": 5,
      "defaultValue": 0
    },
    {
      "kind": "range",
      "key": "noise",
      "label": "Noise",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0.3
    },
    {
      "kind": "range",
      "key": "blindCount",
      "label": "Blind count",
      "min": 4,
      "max": 50,
      "step": 1,
      "defaultValue": 50
    },
    {
      "kind": "range",
      "key": "blindMinWidth",
      "label": "Blind min width",
      "min": 10,
      "max": 200,
      "step": 10,
      "defaultValue": 10
    },
    {
      "kind": "range",
      "key": "mouseDampening",
      "label": "Mouse dampening",
      "min": 0,
      "max": 0.5,
      "step": 0.05,
      "defaultValue": 0.45
    },
    {
      "kind": "toggle",
      "key": "mirrorGradient",
      "label": "Mirror gradient",
      "defaultValue": false
    },
    {
      "kind": "range",
      "key": "spotlightRadius",
      "label": "Spotlight radius",
      "min": 0,
      "max": 2,
      "step": 0.1,
      "defaultValue": 0.2
    },
    {
      "kind": "range",
      "key": "spotlightSoftness",
      "label": "Spotlight softness",
      "min": 0,
      "max": 3,
      "step": 0.1,
      "defaultValue": 0.2
    },
    {
      "kind": "range",
      "key": "spotlightOpacity",
      "label": "Spotlight opacity",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 1
    },
    {
      "kind": "range",
      "key": "distortAmount",
      "label": "Distort amount",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0
    },
    {
      "kind": "select",
      "key": "shineDirection",
      "label": "Shine direction",
      "defaultValue": "left",
      "options": [
        "left",
        "right"
      ]
    }
  ],
  "dot-grid": [
    {
      "kind": "range",
      "key": "dotSize",
      "label": "Dot size",
      "min": 4,
      "max": 40,
      "step": 2,
      "defaultValue": 16
    },
    {
      "kind": "range",
      "key": "gap",
      "label": "Gap",
      "min": 10,
      "max": 80,
      "step": 4,
      "defaultValue": 32
    },
    {
      "kind": "color",
      "key": "baseColor",
      "label": "Base color",
      "defaultValue": "#5227ff"
    },
    {
      "kind": "color",
      "key": "activeColor",
      "label": "Active color",
      "defaultValue": "#5227ff"
    },
    {
      "kind": "range",
      "key": "proximity",
      "label": "Proximity",
      "min": 50,
      "max": 400,
      "step": 10,
      "defaultValue": 150
    },
    {
      "kind": "range",
      "key": "speedTrigger",
      "label": "Speed trigger",
      "min": 10,
      "max": 500,
      "step": 10,
      "defaultValue": 100
    },
    {
      "kind": "range",
      "key": "shockRadius",
      "label": "Shock radius",
      "min": 50,
      "max": 500,
      "step": 10,
      "defaultValue": 250
    },
    {
      "kind": "range",
      "key": "shockStrength",
      "label": "Shock strength",
      "min": 1,
      "max": 20,
      "step": 0.5,
      "defaultValue": 5
    },
    {
      "kind": "range",
      "key": "maxSpeed",
      "label": "Max speed",
      "min": 1000,
      "max": 10000,
      "step": 500,
      "defaultValue": 5000
    },
    {
      "kind": "range",
      "key": "resistance",
      "label": "Resistance",
      "min": 100,
      "max": 2000,
      "step": 50,
      "defaultValue": 750
    },
    {
      "kind": "range",
      "key": "returnDuration",
      "label": "Return duration",
      "min": 0.3,
      "max": 5,
      "step": 0.1,
      "defaultValue": 1.5
    }
  ],
  "ghost-cursor": [
    {
      "kind": "range",
      "key": "trailLength",
      "label": "Trail length",
      "min": 10,
      "max": 100,
      "step": 5,
      "defaultValue": 50
    },
    {
      "kind": "range",
      "key": "inertia",
      "label": "Inertia",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0.5
    },
    {
      "kind": "range",
      "key": "grainIntensity",
      "label": "Grain intensity",
      "min": 0,
      "max": 0.3,
      "step": 0.01,
      "defaultValue": 0.05
    },
    {
      "kind": "range",
      "key": "bloomStrength",
      "label": "Bloom strength",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0.1
    },
    {
      "kind": "color",
      "key": "color",
      "label": "Color",
      "defaultValue": "#b497cf"
    },
    {
      "kind": "range",
      "key": "brightness",
      "label": "Brightness",
      "min": 0.1,
      "max": 5,
      "step": 0.1,
      "defaultValue": 2
    }
  ],
  "grid-motion": [
    {
      "kind": "color",
      "key": "gradientColor",
      "label": "Gradient color",
      "defaultValue": "#5227ff"
    }
  ],
  "hyperspeed": [
    {
      "kind": "select",
      "key": "preset",
      "label": "Preset",
      "defaultValue": "one",
      "options": [
        {
          "value": "one",
          "label": "Cyberpunk"
        },
        {
          "value": "two",
          "label": "Akira"
        },
        {
          "value": "three",
          "label": "Golden"
        },
        {
          "value": "four",
          "label": "Split"
        },
        {
          "value": "five",
          "label": "Highway"
        },
        {
          "value": "six",
          "label": "Neon Waves"
        }
      ]
    }
  ],
  "image-trail": [
    {
      "kind": "select",
      "key": "variant",
      "label": "Variant",
      "defaultValue": "1",
      "options": [
        {
          "value": "1",
          "label": "Variant 1"
        },
        {
          "value": "2",
          "label": "Variant 2"
        },
        {
          "value": "3",
          "label": "Variant 3"
        },
        {
          "value": "4",
          "label": "Variant 4"
        },
        {
          "value": "5",
          "label": "Variant 5"
        },
        {
          "value": "6",
          "label": "Variant 6"
        },
        {
          "value": "7",
          "label": "Variant 7"
        },
        {
          "value": "8",
          "label": "Variant 8"
        }
      ]
    }
  ],
  "light-rays": [
    {
      "kind": "select",
      "key": "raysOrigin",
      "label": "Rays origin",
      "defaultValue": "top-center",
      "options": [
        "top-left",
        "top-center",
        "top-right",
        "left",
        "right",
        "bottom-left",
        "bottom-center",
        "bottom-right"
      ]
    },
    {
      "kind": "color",
      "key": "raysColor",
      "label": "Rays color",
      "defaultValue": "#ffffff"
    },
    {
      "kind": "range",
      "key": "raysSpeed",
      "label": "Speed",
      "min": 0,
      "max": 5,
      "step": 0.1,
      "defaultValue": 1
    },
    {
      "kind": "range",
      "key": "lightSpread",
      "label": "Light spread",
      "min": 0.1,
      "max": 3,
      "step": 0.1,
      "defaultValue": 1
    },
    {
      "kind": "range",
      "key": "rayLength",
      "label": "Ray length",
      "min": 0.5,
      "max": 5,
      "step": 0.1,
      "defaultValue": 2
    },
    {
      "kind": "toggle",
      "key": "pulsating",
      "label": "Pulsating",
      "defaultValue": false
    },
    {
      "kind": "range",
      "key": "fadeDistance",
      "label": "Fade distance",
      "min": 0,
      "max": 3,
      "step": 0.1,
      "defaultValue": 1
    },
    {
      "kind": "range",
      "key": "saturation",
      "label": "Saturation",
      "min": 0,
      "max": 2,
      "step": 0.1,
      "defaultValue": 1
    },
    {
      "kind": "toggle",
      "key": "followMouse",
      "label": "Follow mouse",
      "defaultValue": true
    },
    {
      "kind": "range",
      "key": "mouseInfluence",
      "label": "Mouse influence",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0.1
    },
    {
      "kind": "range",
      "key": "noiseAmount",
      "label": "Noise amount",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0
    },
    {
      "kind": "range",
      "key": "distortion",
      "label": "Distortion",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0
    }
  ],
  "liquid-ether": [
    {
      "kind": "range",
      "key": "mouseForce",
      "label": "Mouse force",
      "min": 1,
      "max": 50,
      "step": 1,
      "defaultValue": 20
    },
    {
      "kind": "range",
      "key": "cursorSize",
      "label": "Cursor size",
      "min": 20,
      "max": 300,
      "step": 10,
      "defaultValue": 100
    },
    {
      "kind": "toggle",
      "key": "isViscous",
      "label": "Viscous",
      "defaultValue": false
    },
    {
      "kind": "range",
      "key": "viscous",
      "label": "Viscosity",
      "min": 5,
      "max": 100,
      "step": 5,
      "defaultValue": 30
    },
    {
      "kind": "colorArray",
      "key": "colors",
      "label": "Colors",
      "defaultValue": [
        "#5227ff",
        "#ff9ffc",
        "#b497cf"
      ],
      "minItems": 2,
      "maxItems": 5
    },
    {
      "kind": "toggle",
      "key": "autoDemo",
      "label": "Auto demo",
      "defaultValue": true
    },
    {
      "kind": "range",
      "key": "autoSpeed",
      "label": "Auto speed",
      "min": 0.1,
      "max": 2,
      "step": 0.1,
      "defaultValue": 0.5
    },
    {
      "kind": "range",
      "key": "autoIntensity",
      "label": "Auto intensity",
      "min": 0.5,
      "max": 5,
      "step": 0.2,
      "defaultValue": 2.2
    },
    {
      "kind": "toggle",
      "key": "isBounce",
      "label": "Bounce",
      "defaultValue": false
    },
    {
      "kind": "range",
      "key": "resolution",
      "label": "Resolution",
      "min": 0.25,
      "max": 1,
      "step": 0.25,
      "defaultValue": 0.5
    }
  ],
  "orb": [
    {
      "kind": "range",
      "key": "hue",
      "label": "Hue",
      "min": 0,
      "max": 360,
      "step": 1,
      "defaultValue": 0
    },
    {
      "kind": "range",
      "key": "hoverIntensity",
      "label": "Hover intensity",
      "min": 0,
      "max": 2,
      "step": 0.1,
      "defaultValue": 0.5
    },
    {
      "kind": "toggle",
      "key": "rotateOnHover",
      "label": "Rotate on hover",
      "defaultValue": true
    },
    {
      "kind": "toggle",
      "key": "forceHoverState",
      "label": "Force hover state",
      "defaultValue": false
    }
  ],
  "prism": [
    {
      "kind": "range",
      "key": "height",
      "label": "Height",
      "min": 1,
      "max": 10,
      "step": 0.5,
      "defaultValue": 3.5
    },
    {
      "kind": "range",
      "key": "baseWidth",
      "label": "Base width",
      "min": 1,
      "max": 15,
      "step": 0.5,
      "defaultValue": 2.5
    },
    {
      "kind": "select",
      "key": "animationType",
      "label": "Animation type",
      "defaultValue": "hover",
      "options": [
        "rotate",
        "rotate3d",
        "hover"
      ]
    },
    {
      "kind": "range",
      "key": "glow",
      "label": "Glow",
      "min": 0,
      "max": 3,
      "step": 0.1,
      "defaultValue": 1
    },
    {
      "kind": "range",
      "key": "noise",
      "label": "Noise",
      "min": 0,
      "max": 2,
      "step": 0.1,
      "defaultValue": 0
    },
    {
      "kind": "toggle",
      "key": "transparent",
      "label": "Transparent",
      "defaultValue": true
    },
    {
      "kind": "range",
      "key": "scale",
      "label": "Scale",
      "min": 0.5,
      "max": 10,
      "step": 0.2,
      "defaultValue": 4.7
    },
    {
      "kind": "range",
      "key": "hueShift",
      "label": "Hue shift",
      "min": 0,
      "max": 360,
      "step": 5,
      "defaultValue": 0
    },
    {
      "kind": "range",
      "key": "hoverStrength",
      "label": "Hover strength",
      "min": 0,
      "max": 5,
      "step": 0.5,
      "defaultValue": 2
    },
    {
      "kind": "range",
      "key": "bloom",
      "label": "Bloom",
      "min": 0,
      "max": 3,
      "step": 0.1,
      "defaultValue": 1
    },
    {
      "kind": "range",
      "key": "timeScale",
      "label": "Time scale",
      "min": 0.1,
      "max": 3,
      "step": 0.1,
      "defaultValue": 0.5
    }
  ],
  "prismatic-burst": [
    {
      "kind": "range",
      "key": "intensity",
      "label": "Intensity",
      "min": 0.5,
      "max": 5,
      "step": 0.5,
      "defaultValue": 2
    },
    {
      "kind": "range",
      "key": "speed",
      "label": "Speed",
      "min": 0,
      "max": 2,
      "step": 0.1,
      "defaultValue": 0.5
    },
    {
      "kind": "select",
      "key": "animationType",
      "label": "Animation type",
      "defaultValue": "rotate3d",
      "options": [
        "rotate",
        "rotate3d",
        "hover"
      ]
    },
    {
      "kind": "colorArray",
      "key": "colors",
      "label": "Colors",
      "defaultValue": [
        "#5227ff",
        "#ff9ffc",
        "#7cff67"
      ],
      "minItems": 2,
      "maxItems": 8
    },
    {
      "kind": "range",
      "key": "distort",
      "label": "Distort",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0
    },
    {
      "kind": "range",
      "key": "hoverDampness",
      "label": "Hover dampness",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0
    },
    {
      "kind": "range",
      "key": "rayCount",
      "label": "Ray count",
      "min": 0,
      "max": 20,
      "step": 1,
      "defaultValue": 0
    }
  ],
  "ribbons": [
    {
      "kind": "colorArray",
      "key": "colors",
      "label": "Colors",
      "defaultValue": [
        "#8b5cf6",
        "#06b6d4",
        "#f472b6"
      ],
      "minItems": 1,
      "maxItems": 5
    },
    {
      "kind": "range",
      "key": "baseSpring",
      "label": "Spring",
      "min": 0.01,
      "max": 0.1,
      "step": 0.01,
      "defaultValue": 0.03
    },
    {
      "kind": "range",
      "key": "baseFriction",
      "label": "Friction",
      "min": 0.5,
      "max": 0.99,
      "step": 0.01,
      "defaultValue": 0.9
    },
    {
      "kind": "range",
      "key": "baseThickness",
      "label": "Thickness",
      "min": 5,
      "max": 100,
      "step": 5,
      "defaultValue": 42
    },
    {
      "kind": "range",
      "key": "offsetFactor",
      "label": "Offset factor",
      "min": 0,
      "max": 0.2,
      "step": 0.01,
      "defaultValue": 0.05
    },
    {
      "kind": "range",
      "key": "maxAge",
      "label": "Max age",
      "min": 100,
      "max": 2000,
      "step": 50,
      "defaultValue": 1800
    },
    {
      "kind": "range",
      "key": "pointCount",
      "label": "Point count",
      "min": 10,
      "max": 150,
      "step": 5,
      "defaultValue": 50
    },
    {
      "kind": "range",
      "key": "speedMultiplier",
      "label": "Speed",
      "min": 0.1,
      "max": 2,
      "step": 0.1,
      "defaultValue": 0.2
    },
    {
      "kind": "toggle",
      "key": "enableFade",
      "label": "Enable fade",
      "defaultValue": false
    },
    {
      "kind": "toggle",
      "key": "enableShaderEffect",
      "label": "Shader effect",
      "defaultValue": true
    },
    {
      "kind": "range",
      "key": "effectAmplitude",
      "label": "Effect amplitude",
      "min": 0,
      "max": 10,
      "step": 0.5,
      "defaultValue": 2
    }
  ],
  "splash-cursor": [
    {
      "kind": "range",
      "key": "SIM_RESOLUTION",
      "label": "Simulation resolution",
      "min": 32,
      "max": 256,
      "step": 32,
      "defaultValue": 128
    },
    {
      "kind": "range",
      "key": "DYE_RESOLUTION",
      "label": "Dye resolution",
      "min": 512,
      "max": 2048,
      "step": 128,
      "defaultValue": 1440
    },
    {
      "kind": "range",
      "key": "DENSITY_DISSIPATION",
      "label": "Density dissipation",
      "min": 0.5,
      "max": 10,
      "step": 0.5,
      "defaultValue": 3.5
    },
    {
      "kind": "range",
      "key": "VELOCITY_DISSIPATION",
      "label": "Velocity dissipation",
      "min": 0.5,
      "max": 5,
      "step": 0.5,
      "defaultValue": 2
    },
    {
      "kind": "range",
      "key": "PRESSURE",
      "label": "Pressure",
      "min": 0,
      "max": 1,
      "step": 0.1,
      "defaultValue": 0.1
    },
    {
      "kind": "range",
      "key": "CURL",
      "label": "Curl",
      "min": 0,
      "max": 30,
      "step": 1,
      "defaultValue": 3
    },
    {
      "kind": "range",
      "key": "SPLAT_RADIUS",
      "label": "Splat radius",
      "min": 0.05,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0.2
    },
    {
      "kind": "range",
      "key": "SPLAT_FORCE",
      "label": "Splat force",
      "min": 1000,
      "max": 20000,
      "step": 500,
      "defaultValue": 6000
    },
    {
      "kind": "range",
      "key": "COLOR_UPDATE_SPEED",
      "label": "Color update speed",
      "min": 1,
      "max": 50,
      "step": 1,
      "defaultValue": 10
    },
    {
      "kind": "toggle",
      "key": "RAINBOW_MODE",
      "label": "Rainbow mode",
      "defaultValue": true
    },
    {
      "kind": "color",
      "key": "COLOR",
      "label": "Color",
      "defaultValue": "#ff0000"
    }
  ],
  "animated-list": [
    {
      "kind": "toggle",
      "key": "showGradients",
      "label": "Show gradients",
      "defaultValue": true
    },
    {
      "kind": "toggle",
      "key": "displayScrollbar",
      "label": "Scrollbar",
      "defaultValue": true
    }
  ],
  "scroll-stack": [
    {
      "kind": "range",
      "key": "itemDistance",
      "label": "Item distance",
      "min": 40,
      "max": 160,
      "step": 10,
      "defaultValue": 80
    },
    {
      "kind": "range",
      "key": "rotationAmount",
      "label": "Rotation",
      "min": 0,
      "max": 8,
      "step": 1,
      "defaultValue": 0
    },
    {
      "kind": "range",
      "key": "blurAmount",
      "label": "Blur",
      "min": 0,
      "max": 6,
      "step": 1,
      "defaultValue": 0
    }
  ],
  "bubble-menu": [
    {
      "kind": "color",
      "key": "menuBg",
      "label": "Menu background",
      "defaultValue": "#ffffff"
    },
    {
      "kind": "color",
      "key": "menuContentColor",
      "label": "Text color",
      "defaultValue": "#111827"
    },
    {
      "kind": "range",
      "key": "animationDuration",
      "label": "Duration",
      "min": 0.1,
      "max": 2,
      "step": 0.1,
      "defaultValue": 0.5
    }
  ],
  "magic-bento": [
    {
      "kind": "toggle",
      "key": "enableStars",
      "label": "Stars",
      "defaultValue": true
    },
    {
      "kind": "toggle",
      "key": "enableSpotlight",
      "label": "Spotlight",
      "defaultValue": true
    },
    {
      "kind": "toggle",
      "key": "enableTilt",
      "label": "Tilt",
      "defaultValue": true
    },
    {
      "kind": "range",
      "key": "particleCount",
      "label": "Particles",
      "min": 0,
      "max": 40,
      "step": 1,
      "defaultValue": 12
    }
  ],
  "circular-gallery": [
    {
      "kind": "range",
      "key": "bend",
      "label": "Bend",
      "min": 0,
      "max": 8,
      "step": 0.5,
      "defaultValue": 3
    },
    {
      "kind": "color",
      "key": "textColor",
      "label": "Text color",
      "defaultValue": "#ffffff"
    },
    {
      "kind": "range",
      "key": "scrollSpeed",
      "label": "Scroll speed",
      "min": 0.5,
      "max": 6,
      "step": 0.5,
      "defaultValue": 2
    }
  ],
  "reflective-card": [
    {
      "kind": "color",
      "key": "color",
      "label": "Color",
      "defaultValue": "#ffffff"
    },
    {
      "kind": "range",
      "key": "blurStrength",
      "label": "Blur",
      "min": 0,
      "max": 30,
      "step": 1,
      "defaultValue": 12
    },
    {
      "kind": "range",
      "key": "metalness",
      "label": "Metalness",
      "min": 0,
      "max": 2,
      "step": 0.1,
      "defaultValue": 1
    }
  ],
  "card-nav": [
    {
      "kind": "color",
      "key": "baseColor",
      "label": "Base color",
      "defaultValue": "#ffffff"
    },
    {
      "kind": "color",
      "key": "buttonBgColor",
      "label": "Button bg",
      "defaultValue": "#111827"
    },
    {
      "kind": "color",
      "key": "buttonTextColor",
      "label": "Button text",
      "defaultValue": "#ffffff"
    }
  ],
  "stack": [
    {
      "kind": "toggle",
      "key": "randomRotation",
      "label": "Random rotation",
      "defaultValue": true
    },
    {
      "kind": "toggle",
      "key": "autoplay",
      "label": "Autoplay",
      "defaultValue": true
    },
    {
      "kind": "range",
      "key": "sensitivity",
      "label": "Sensitivity",
      "min": 80,
      "max": 400,
      "step": 10,
      "defaultValue": 180
    }
  ],
  "fluid-glass": [
    {
      "kind": "select",
      "key": "mode",
      "label": "Mode",
      "defaultValue": "lens",
      "options": [
        "lens",
        "bar",
        "cube"
      ]
    }
  ],
  "pill-nav": [
    {
      "kind": "color",
      "key": "baseColor",
      "label": "Base color",
      "defaultValue": "#ffffff"
    },
    {
      "kind": "color",
      "key": "pillColor",
      "label": "Pill color",
      "defaultValue": "#120f17"
    },
    {
      "kind": "color",
      "key": "pillTextColor",
      "label": "Pill text",
      "defaultValue": "#ffffff"
    }
  ],
  "tilted-card": [
    {
      "kind": "range",
      "key": "rotateAmplitude",
      "label": "Rotate amplitude",
      "min": 0,
      "max": 30,
      "step": 1,
      "defaultValue": 12
    },
    {
      "kind": "range",
      "key": "scaleOnHover",
      "label": "Hover scale",
      "min": 1,
      "max": 1.3,
      "step": 0.01,
      "defaultValue": 1.08
    },
    {
      "kind": "toggle",
      "key": "showTooltip",
      "label": "Tooltip",
      "defaultValue": true
    }
  ],
  "masonry": [
    {
      "kind": "select",
      "key": "animateFrom",
      "label": "Animate from",
      "defaultValue": "bottom",
      "options": [
        "bottom",
        "top",
        "left",
        "right",
        "center",
        "random"
      ]
    },
    {
      "kind": "toggle",
      "key": "scaleOnHover",
      "label": "Scale on hover",
      "defaultValue": true
    },
    {
      "kind": "range",
      "key": "hoverScale",
      "label": "Hover scale",
      "min": 0.8,
      "max": 1.2,
      "step": 0.01,
      "defaultValue": 0.95
    }
  ],
  "glass-surface": [
    {
      "kind": "range",
      "key": "brightness",
      "label": "Brightness",
      "min": 0,
      "max": 100,
      "step": 1,
      "defaultValue": 50
    },
    {
      "kind": "range",
      "key": "opacity",
      "label": "Opacity",
      "min": 0,
      "max": 1,
      "step": 0.01,
      "defaultValue": 0.93
    },
    {
      "kind": "range",
      "key": "blur",
      "label": "Blur",
      "min": 0,
      "max": 30,
      "step": 1,
      "defaultValue": 11
    }
  ],
  "dome-gallery": [
    {
      "kind": "range",
      "key": "segments",
      "label": "Segments",
      "min": 12,
      "max": 80,
      "step": 1,
      "defaultValue": 35
    },
    {
      "kind": "toggle",
      "key": "grayscale",
      "label": "Grayscale",
      "defaultValue": false
    },
    {
      "kind": "range",
      "key": "dragSensitivity",
      "label": "Drag sensitivity",
      "min": 5,
      "max": 80,
      "step": 5,
      "defaultValue": 20
    }
  ],
  "chroma-grid": [
    {
      "kind": "range",
      "key": "radius",
      "label": "Radius",
      "min": 80,
      "max": 600,
      "step": 10,
      "defaultValue": 300
    },
    {
      "kind": "range",
      "key": "damping",
      "label": "Damping",
      "min": 0.1,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0.45
    },
    {
      "kind": "range",
      "key": "fadeOut",
      "label": "Fade out",
      "min": 0.1,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0.6
    }
  ],
  "folder": [
    {
      "kind": "color",
      "key": "color",
      "label": "Color",
      "defaultValue": "#5227ff"
    },
    {
      "kind": "range",
      "key": "size",
      "label": "Size",
      "min": 0.5,
      "max": 2,
      "step": 0.1,
      "defaultValue": 1.2
    }
  ],
  "staggered-menu": [
    {
      "kind": "select",
      "key": "position",
      "label": "Position",
      "defaultValue": "right",
      "options": [
        "left",
        "right"
      ]
    },
    {
      "kind": "color",
      "key": "accentColor",
      "label": "Accent",
      "defaultValue": "#5227ff"
    },
    {
      "kind": "toggle",
      "key": "displayItemNumbering",
      "label": "Numbering",
      "defaultValue": true
    }
  ],
  "model-viewer": [
    {
      "kind": "toggle",
      "key": "autoRotate",
      "label": "Auto rotate",
      "defaultValue": true
    },
    {
      "kind": "range",
      "key": "defaultZoom",
      "label": "Zoom",
      "min": 0.5,
      "max": 3,
      "step": 0.1,
      "defaultValue": 1
    },
    {
      "kind": "select",
      "key": "environmentPreset",
      "label": "Environment",
      "defaultValue": "studio",
      "options": [
        "studio",
        "city",
        "sunset",
        "night",
        "dawn",
        "forest",
        "park",
        "none"
      ]
    }
  ],
  "lanyard": [
    {
      "kind": "range",
      "key": "fov",
      "label": "FOV",
      "min": 10,
      "max": 45,
      "step": 1,
      "defaultValue": 20
    },
    {
      "kind": "toggle",
      "key": "transparent",
      "label": "Transparent",
      "defaultValue": true
    },
    {
      "kind": "range",
      "key": "lanyardWidth",
      "label": "Width",
      "min": 0.4,
      "max": 2,
      "step": 0.1,
      "defaultValue": 1
    }
  ],
  "profile-card": [
    {
      "kind": "toggle",
      "key": "enableTilt",
      "label": "Tilt",
      "defaultValue": true
    },
    {
      "kind": "toggle",
      "key": "showUserInfo",
      "label": "User info",
      "defaultValue": true
    },
    {
      "kind": "color",
      "key": "behindGlowColor",
      "label": "Glow",
      "defaultValue": "#5227ff"
    }
  ],
  "dock": [
    {
      "kind": "range",
      "key": "magnification",
      "label": "Magnification",
      "min": 40,
      "max": 120,
      "step": 5,
      "defaultValue": 70
    },
    {
      "kind": "range",
      "key": "baseItemSize",
      "label": "Item size",
      "min": 32,
      "max": 90,
      "step": 2,
      "defaultValue": 50
    }
  ],
  "gooey-nav": [
    {
      "kind": "range",
      "key": "particleCount",
      "label": "Particles",
      "min": 4,
      "max": 40,
      "step": 1,
      "defaultValue": 15
    },
    {
      "kind": "range",
      "key": "animationTime",
      "label": "Animation time",
      "min": 200,
      "max": 1400,
      "step": 50,
      "defaultValue": 600
    }
  ],
  "pixel-card": [
    {
      "kind": "select",
      "key": "variant",
      "label": "Variant",
      "defaultValue": "default",
      "options": [
        "default",
        "blue",
        "yellow",
        "pink"
      ]
    }
  ],
  "carousel": [
    {
      "kind": "range",
      "key": "baseWidth",
      "label": "Base width",
      "min": 220,
      "max": 520,
      "step": 10,
      "defaultValue": 300
    },
    {
      "kind": "toggle",
      "key": "autoplay",
      "label": "Autoplay",
      "defaultValue": true
    },
    {
      "kind": "toggle",
      "key": "loop",
      "label": "Loop",
      "defaultValue": true
    }
  ],
  "spotlight-card": [
    {
      "kind": "color",
      "key": "spotlightColor",
      "label": "Spotlight",
      "defaultValue": "#22d3ee"
    }
  ],
  "border-glow": [
    {
      "kind": "color",
      "key": "glowColor",
      "label": "Glow",
      "defaultValue": "hsl(190 100% 60%)"
    },
    {
      "kind": "range",
      "key": "glowRadius",
      "label": "Radius",
      "min": 4,
      "max": 60,
      "step": 2,
      "defaultValue": 18
    },
    {
      "kind": "toggle",
      "key": "animated",
      "label": "Animated",
      "defaultValue": true
    }
  ],
  "border-glow-new": [
    {
      "kind": "range",
      "key": "glowRadius",
      "label": "Radius",
      "min": 4,
      "max": 60,
      "step": 2,
      "defaultValue": 28
    },
    {
      "kind": "toggle",
      "key": "animated",
      "label": "Animated",
      "defaultValue": true
    }
  ],
  "flying-posters": [
    {
      "kind": "range",
      "key": "distortion",
      "label": "Distortion",
      "min": 0,
      "max": 8,
      "step": 0.5,
      "defaultValue": 3
    },
    {
      "kind": "range",
      "key": "planeWidth",
      "label": "Plane width",
      "min": 160,
      "max": 520,
      "step": 20,
      "defaultValue": 320
    },
    {
      "kind": "range",
      "key": "planeHeight",
      "label": "Plane height",
      "min": 160,
      "max": 520,
      "step": 20,
      "defaultValue": 320
    }
  ],
  "card-swap": [
    {
      "kind": "range",
      "key": "cardDistance",
      "label": "Card distance",
      "min": 20,
      "max": 160,
      "step": 5,
      "defaultValue": 60
    },
    {
      "kind": "toggle",
      "key": "pauseOnHover",
      "label": "Pause on hover",
      "defaultValue": false
    },
    {
      "kind": "range",
      "key": "skewAmount",
      "label": "Skew",
      "min": 0,
      "max": 20,
      "step": 1,
      "defaultValue": 6
    }
  ],
  "glass-icons": [
    {
      "kind": "range",
      "key": "iconCount",
      "label": "Icon count",
      "min": 1,
      "max": 6,
      "step": 1,
      "defaultValue": 6
    },
    {
      "kind": "select",
      "key": "palette",
      "label": "Palette",
      "defaultValue": "mixed",
      "options": [
        {
          "value": "mixed",
          "label": "Mixed"
        },
        {
          "value": "cool",
          "label": "Cool"
        },
        {
          "value": "warm",
          "label": "Warm"
        }
      ]
    }
  ],
  "decay-card": [
    {
      "kind": "range",
      "key": "baseFrequency",
      "label": "Frequency",
      "min": 0.005,
      "max": 0.08,
      "step": 0.005,
      "defaultValue": 0.015
    },
    {
      "kind": "range",
      "key": "maxDisplacement",
      "label": "Displacement",
      "min": 0,
      "max": 40,
      "step": 1,
      "defaultValue": 8
    }
  ],
  "flowing-menu": [
    {
      "kind": "range",
      "key": "speed",
      "label": "Speed",
      "min": 0.1,
      "max": 2,
      "step": 0.1,
      "defaultValue": 0.5
    },
    {
      "kind": "color",
      "key": "textColor",
      "label": "Text",
      "defaultValue": "#ffffff"
    },
    {
      "kind": "color",
      "key": "marqueeBgColor",
      "label": "Marquee bg",
      "defaultValue": "#5227ff"
    }
  ],
  "elastic-slider": [
    {
      "kind": "range",
      "key": "defaultValue",
      "label": "Default value",
      "min": 0,
      "max": 100,
      "step": 1,
      "defaultValue": 50
    },
    {
      "kind": "toggle",
      "key": "isStepped",
      "label": "Stepped",
      "defaultValue": false
    },
    {
      "kind": "range",
      "key": "stepSize",
      "label": "Step size",
      "min": 1,
      "max": 25,
      "step": 1,
      "defaultValue": 10
    }
  ],
  "counter": [
    {
      "kind": "range",
      "key": "value",
      "label": "Value",
      "min": 0,
      "max": 9999,
      "step": 1,
      "defaultValue": 1280
    }
  ],
  "infinite-menu": [
    {
      "kind": "range",
      "key": "scale",
      "label": "Scale",
      "min": 0.5,
      "max": 2,
      "step": 0.1,
      "defaultValue": 1
    }
  ],
  "stepper": [
    {
      "kind": "range",
      "key": "initialStep",
      "label": "Initial step",
      "min": 1,
      "max": 3,
      "step": 1,
      "defaultValue": 1
    },
    {
      "kind": "toggle",
      "key": "disableStepIndicators",
      "label": "Hide indicators",
      "defaultValue": false
    }
  ],
  "bounce-cards": [
    {
      "kind": "toggle",
      "key": "enableHover",
      "label": "Hover",
      "defaultValue": true
    },
    {
      "kind": "range",
      "key": "animationDelay",
      "label": "Delay",
      "min": 0,
      "max": 3,
      "step": 0.1,
      "defaultValue": 0.5
    },
    {
      "kind": "range",
      "key": "animationStagger",
      "label": "Stagger",
      "min": 0,
      "max": 0.3,
      "step": 0.01,
      "defaultValue": 0.06
    }
  ],
  "animated-content": [
    {
      "kind": "range",
      "key": "distance",
      "label": "Distance",
      "min": 0,
      "max": 300,
      "step": 10,
      "defaultValue": 100
    },
    {
      "kind": "select",
      "key": "direction",
      "label": "Direction",
      "defaultValue": "vertical",
      "options": [
        "vertical",
        "horizontal"
      ]
    },
    {
      "kind": "range",
      "key": "duration",
      "label": "Duration",
      "min": 0.1,
      "max": 3,
      "step": 0.1,
      "defaultValue": 0.8
    },
    {
      "kind": "toggle",
      "key": "animateOpacity",
      "label": "Opacity",
      "defaultValue": true
    }
  ],
  "fade-content": [
    {
      "kind": "toggle",
      "key": "blur",
      "label": "Blur",
      "defaultValue": true
    },
    {
      "kind": "range",
      "key": "duration",
      "label": "Duration",
      "min": 100,
      "max": 3000,
      "step": 100,
      "defaultValue": 1000
    },
    {
      "kind": "range",
      "key": "initialOpacity",
      "label": "Initial opacity",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0
    }
  ],
  "electric-border": [
    {
      "kind": "color",
      "key": "color",
      "label": "Color",
      "defaultValue": "#5227ff"
    },
    {
      "kind": "range",
      "key": "speed",
      "label": "Speed",
      "min": 0,
      "max": 4,
      "step": 0.1,
      "defaultValue": 1
    },
    {
      "kind": "range",
      "key": "chaos",
      "label": "Chaos",
      "min": 0,
      "max": 1,
      "step": 0.01,
      "defaultValue": 0.12
    },
    {
      "kind": "range",
      "key": "borderRadius",
      "label": "Radius",
      "min": 0,
      "max": 60,
      "step": 1,
      "defaultValue": 24
    }
  ],
  "orbit-images": [
    {
      "kind": "select",
      "key": "shape",
      "label": "Shape",
      "defaultValue": "circle",
      "options": [
        "circle",
        "ellipse",
        "rectangle",
        "square",
        "triangle",
        "star",
        "heart",
        "infinity",
        "wave"
      ]
    },
    {
      "kind": "range",
      "key": "duration",
      "label": "Duration",
      "min": 4,
      "max": 60,
      "step": 1,
      "defaultValue": 20
    },
    {
      "kind": "range",
      "key": "itemSize",
      "label": "Item size",
      "min": 36,
      "max": 160,
      "step": 4,
      "defaultValue": 80
    },
    {
      "kind": "toggle",
      "key": "showPath",
      "label": "Show path",
      "defaultValue": true
    }
  ],
  "pixel-transition": [
    {
      "kind": "range",
      "key": "gridSize",
      "label": "Grid size",
      "min": 4,
      "max": 20,
      "step": 1,
      "defaultValue": 7
    },
    {
      "kind": "color",
      "key": "pixelColor",
      "label": "Pixel color",
      "defaultValue": "#5227ff"
    },
    {
      "kind": "range",
      "key": "animationStepDuration",
      "label": "Step duration",
      "min": 0.05,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0.3
    }
  ],
  "glare-hover": [
    {
      "kind": "color",
      "key": "glareColor",
      "label": "Glare",
      "defaultValue": "#ffffff"
    },
    {
      "kind": "range",
      "key": "glareOpacity",
      "label": "Opacity",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0.5
    },
    {
      "kind": "range",
      "key": "glareAngle",
      "label": "Angle",
      "min": -90,
      "max": 90,
      "step": 5,
      "defaultValue": -45
    },
    {
      "kind": "toggle",
      "key": "playOnce",
      "label": "Play once",
      "defaultValue": false
    }
  ],
  "antigravity": [
    {
      "kind": "range",
      "key": "count",
      "label": "Count",
      "min": 50,
      "max": 700,
      "step": 10,
      "defaultValue": 220
    },
    {
      "kind": "color",
      "key": "color",
      "label": "Color",
      "defaultValue": "#ffffff"
    },
    {
      "kind": "range",
      "key": "particleSize",
      "label": "Particle size",
      "min": 0.5,
      "max": 8,
      "step": 0.5,
      "defaultValue": 2
    },
    {
      "kind": "toggle",
      "key": "autoAnimate",
      "label": "Auto animate",
      "defaultValue": true
    }
  ],
  "logo-loop": [
    {
      "kind": "range",
      "key": "speed",
      "label": "Speed",
      "min": 20,
      "max": 200,
      "step": 10,
      "defaultValue": 80
    },
    {
      "kind": "select",
      "key": "direction",
      "label": "Direction",
      "defaultValue": "left",
      "options": [
        "left",
        "right",
        "up",
        "down"
      ]
    },
    {
      "kind": "range",
      "key": "logoHeight",
      "label": "Logo height",
      "min": 24,
      "max": 100,
      "step": 2,
      "defaultValue": 44
    },
    {
      "kind": "toggle",
      "key": "scaleOnHover",
      "label": "Scale on hover",
      "defaultValue": true
    }
  ],
  "target-cursor": [
    {
      "kind": "color",
      "key": "cursorColor",
      "label": "Cursor",
      "defaultValue": "#ffffff"
    },
    {
      "kind": "range",
      "key": "spinDuration",
      "label": "Spin duration",
      "min": 0.5,
      "max": 6,
      "step": 0.1,
      "defaultValue": 2
    },
    {
      "kind": "toggle",
      "key": "hideDefaultCursor",
      "label": "Hide cursor",
      "defaultValue": true
    }
  ],
  "magic-rings": [
    {
      "kind": "color",
      "key": "color",
      "label": "Color 1",
      "defaultValue": "#fc42ff"
    },
    {
      "kind": "color",
      "key": "colorTwo",
      "label": "Color 2",
      "defaultValue": "#42fcff"
    },
    {
      "kind": "range",
      "key": "speed",
      "label": "Speed",
      "min": 0,
      "max": 4,
      "step": 0.1,
      "defaultValue": 1
    },
    {
      "kind": "range",
      "key": "ringCount",
      "label": "Ring count",
      "min": 1,
      "max": 14,
      "step": 1,
      "defaultValue": 6
    },
    {
      "kind": "toggle",
      "key": "followMouse",
      "label": "Follow mouse",
      "defaultValue": false
    }
  ],
  "laser-flow": [
    {
      "kind": "color",
      "key": "color",
      "label": "Color",
      "defaultValue": "#ff79c6"
    },
    {
      "kind": "range",
      "key": "flowSpeed",
      "label": "Flow speed",
      "min": 0,
      "max": 2,
      "step": 0.05,
      "defaultValue": 0.35
    },
    {
      "kind": "range",
      "key": "wispDensity",
      "label": "Wisp density",
      "min": 0,
      "max": 2,
      "step": 0.1,
      "defaultValue": 1
    },
    {
      "kind": "range",
      "key": "fogIntensity",
      "label": "Fog",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0.45
    }
  ],
  "magnet-lines": [
    {
      "kind": "range",
      "key": "rows",
      "label": "Rows",
      "min": 3,
      "max": 20,
      "step": 1,
      "defaultValue": 9
    },
    {
      "kind": "range",
      "key": "columns",
      "label": "Columns",
      "min": 3,
      "max": 20,
      "step": 1,
      "defaultValue": 9
    },
    {
      "kind": "color",
      "key": "lineColor",
      "label": "Line color",
      "defaultValue": "#efefef"
    },
    {
      "kind": "range",
      "key": "baseAngle",
      "label": "Base angle",
      "min": -90,
      "max": 90,
      "step": 5,
      "defaultValue": -10
    }
  ],
  "anim-ghost-cursor": [
    {
      "kind": "range",
      "key": "trailLength",
      "label": "Trail length",
      "min": 10,
      "max": 100,
      "step": 5,
      "defaultValue": 50
    },
    {
      "kind": "range",
      "key": "inertia",
      "label": "Inertia",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0.5
    },
    {
      "kind": "color",
      "key": "color",
      "label": "Color",
      "defaultValue": "#b497cf"
    },
    {
      "kind": "range",
      "key": "brightness",
      "label": "Brightness",
      "min": 0.1,
      "max": 5,
      "step": 0.1,
      "defaultValue": 2
    }
  ],
  "gradual-blur": [
    {
      "kind": "select",
      "key": "position",
      "label": "Position",
      "defaultValue": "bottom",
      "options": [
        "top",
        "bottom",
        "left",
        "right"
      ]
    },
    {
      "kind": "range",
      "key": "strength",
      "label": "Strength",
      "min": 0.5,
      "max": 6,
      "step": 0.5,
      "defaultValue": 2
    },
    {
      "kind": "range",
      "key": "divCount",
      "label": "Div count",
      "min": 2,
      "max": 12,
      "step": 1,
      "defaultValue": 5
    },
    {
      "kind": "toggle",
      "key": "animated",
      "label": "Animated",
      "defaultValue": false
    }
  ],
  "click-spark": [
    {
      "kind": "color",
      "key": "sparkColor",
      "label": "Spark color",
      "defaultValue": "#ffffff"
    },
    {
      "kind": "range",
      "key": "sparkSize",
      "label": "Spark size",
      "min": 2,
      "max": 50,
      "step": 1,
      "defaultValue": 10
    },
    {
      "kind": "range",
      "key": "sparkCount",
      "label": "Spark count",
      "min": 3,
      "max": 20,
      "step": 1,
      "defaultValue": 8
    }
  ],
  "magnet": [
    {
      "kind": "range",
      "key": "padding",
      "label": "Padding",
      "min": 20,
      "max": 240,
      "step": 10,
      "defaultValue": 100
    },
    {
      "kind": "range",
      "key": "magnetStrength",
      "label": "Strength",
      "min": 0,
      "max": 8,
      "step": 0.5,
      "defaultValue": 2
    },
    {
      "kind": "toggle",
      "key": "disabled",
      "label": "Disabled",
      "defaultValue": false
    }
  ],
  "strands": [
    {
      "kind": "colorArray",
      "key": "colors",
      "label": "Colors",
      "defaultValue": [
        "#ff4242",
        "#7c3aed",
        "#06b6d4",
        "#eab308"
      ],
      "minItems": 2,
      "maxItems": 6
    },
    {
      "kind": "range",
      "key": "count",
      "label": "Count",
      "min": 1,
      "max": 10,
      "step": 1,
      "defaultValue": 3
    },
    {
      "kind": "range",
      "key": "speed",
      "label": "Speed",
      "min": 0,
      "max": 3,
      "step": 0.1,
      "defaultValue": 0.5
    },
    {
      "kind": "toggle",
      "key": "glass",
      "label": "Glass",
      "defaultValue": false
    }
  ],
  "strands-new": [
    {
      "kind": "colorArray",
      "key": "colors",
      "label": "Colors",
      "defaultValue": [
        "#22d3ee",
        "#a855f7",
        "#f97316"
      ],
      "minItems": 2,
      "maxItems": 6
    },
    {
      "kind": "range",
      "key": "count",
      "label": "Count",
      "min": 1,
      "max": 10,
      "step": 1,
      "defaultValue": 5
    },
    {
      "kind": "toggle",
      "key": "glass",
      "label": "Glass",
      "defaultValue": true
    },
    {
      "kind": "range",
      "key": "speed",
      "label": "Speed",
      "min": 0,
      "max": 3,
      "step": 0.1,
      "defaultValue": 0.8
    }
  ],
  "sticker-peel": [
    {
      "kind": "range",
      "key": "rotate",
      "label": "Rotate",
      "min": -40,
      "max": 40,
      "step": 1,
      "defaultValue": 0
    },
    {
      "kind": "range",
      "key": "peelBackHoverPct",
      "label": "Hover peel",
      "min": 0,
      "max": 100,
      "step": 5,
      "defaultValue": 30
    },
    {
      "kind": "range",
      "key": "width",
      "label": "Width",
      "min": 100,
      "max": 420,
      "step": 10,
      "defaultValue": 220
    }
  ],
  "pixel-trail": [
    {
      "kind": "range",
      "key": "gridSize",
      "label": "Grid size",
      "min": 10,
      "max": 100,
      "step": 5,
      "defaultValue": 40
    },
    {
      "kind": "range",
      "key": "trailSize",
      "label": "Trail size",
      "min": 0.02,
      "max": 0.5,
      "step": 0.02,
      "defaultValue": 0.1
    },
    {
      "kind": "color",
      "key": "color",
      "label": "Color",
      "defaultValue": "#7c3aed"
    }
  ],
  "cubes": [
    {
      "kind": "range",
      "key": "gridSize",
      "label": "Grid size",
      "min": 4,
      "max": 20,
      "step": 1,
      "defaultValue": 10
    },
    {
      "kind": "range",
      "key": "maxAngle",
      "label": "Max angle",
      "min": 0,
      "max": 90,
      "step": 5,
      "defaultValue": 45
    },
    {
      "kind": "color",
      "key": "faceColor",
      "label": "Face color",
      "defaultValue": "#120f17"
    },
    {
      "kind": "toggle",
      "key": "autoAnimate",
      "label": "Auto animate",
      "defaultValue": true
    }
  ],
  "metallic-paint": [
    {
      "kind": "range",
      "key": "scale",
      "label": "Scale",
      "min": 1,
      "max": 10,
      "step": 0.5,
      "defaultValue": 4
    },
    {
      "kind": "range",
      "key": "speed",
      "label": "Speed",
      "min": 0,
      "max": 2,
      "step": 0.1,
      "defaultValue": 0.3
    },
    {
      "kind": "color",
      "key": "lightColor",
      "label": "Light",
      "defaultValue": "#ffffff"
    },
    {
      "kind": "color",
      "key": "tintColor",
      "label": "Tint",
      "defaultValue": "#feb3ff"
    }
  ],
  "noise": [
    {
      "kind": "range",
      "key": "patternSize",
      "label": "Pattern size",
      "min": 50,
      "max": 500,
      "step": 10,
      "defaultValue": 250
    },
    {
      "kind": "range",
      "key": "patternAlpha",
      "label": "Alpha",
      "min": 5,
      "max": 100,
      "step": 5,
      "defaultValue": 15
    }
  ],
  "shape-blur": [
    {
      "kind": "range",
      "key": "shapeSize",
      "label": "Shape size",
      "min": 0.2,
      "max": 4,
      "step": 0.1,
      "defaultValue": 1.2
    },
    {
      "kind": "range",
      "key": "roundness",
      "label": "Roundness",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0.4
    },
    {
      "kind": "range",
      "key": "borderSize",
      "label": "Border",
      "min": 0,
      "max": 0.3,
      "step": 0.01,
      "defaultValue": 0.05
    }
  ],
  "crosshair": [
    {
      "kind": "color",
      "key": "color",
      "label": "Color",
      "defaultValue": "#ffffff"
    }
  ],
  "anim-image-trail": [
    {
      "kind": "select",
      "key": "variant",
      "label": "Variant",
      "defaultValue": "1",
      "options": [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8"
      ]
    }
  ],
  "anim-ribbons": [
    {
      "kind": "colorArray",
      "key": "colors",
      "label": "Colors",
      "defaultValue": [
        "#8b5cf6",
        "#06b6d4",
        "#f472b6"
      ],
      "minItems": 1,
      "maxItems": 5
    },
    {
      "kind": "range",
      "key": "baseThickness",
      "label": "Thickness",
      "min": 5,
      "max": 100,
      "step": 5,
      "defaultValue": 42
    },
    {
      "kind": "range",
      "key": "speedMultiplier",
      "label": "Speed",
      "min": 0.1,
      "max": 2,
      "step": 0.1,
      "defaultValue": 0.2
    }
  ],
  "anim-splash-cursor": [
    {
      "kind": "range",
      "key": "DENSITY_DISSIPATION",
      "label": "Density",
      "min": 0.5,
      "max": 10,
      "step": 0.5,
      "defaultValue": 3.5
    },
    {
      "kind": "range",
      "key": "SPLAT_RADIUS",
      "label": "Splat radius",
      "min": 0.05,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0.2
    },
    {
      "kind": "toggle",
      "key": "RAINBOW_MODE",
      "label": "Rainbow",
      "defaultValue": true
    },
    {
      "kind": "color",
      "key": "COLOR",
      "label": "Color",
      "defaultValue": "#ff0000"
    }
  ],
  "meta-balls": [
    {
      "kind": "color",
      "key": "color",
      "label": "Color",
      "defaultValue": "#5227ff"
    },
    {
      "kind": "range",
      "key": "speed",
      "label": "Speed",
      "min": 0,
      "max": 2,
      "step": 0.1,
      "defaultValue": 0.3
    },
    {
      "kind": "range",
      "key": "ballCount",
      "label": "Ball count",
      "min": 3,
      "max": 40,
      "step": 1,
      "defaultValue": 15
    },
    {
      "kind": "toggle",
      "key": "enableMouseInteraction",
      "label": "Mouse",
      "defaultValue": true
    }
  ],
  "blob-cursor": [
    {
      "kind": "color",
      "key": "fillColor",
      "label": "Fill",
      "defaultValue": "#5227ff"
    },
    {
      "kind": "range",
      "key": "trailCount",
      "label": "Trail count",
      "min": 1,
      "max": 6,
      "step": 1,
      "defaultValue": 3
    },
    {
      "kind": "toggle",
      "key": "useFilter",
      "label": "Gooey filter",
      "defaultValue": true
    }
  ],
  "star-border": [
    {
      "kind": "color",
      "key": "color",
      "label": "Color",
      "defaultValue": "#ffffff"
    },
    {
      "kind": "range",
      "key": "thickness",
      "label": "Thickness",
      "min": 1,
      "max": 8,
      "step": 1,
      "defaultValue": 1
    }
  ],
  "split-text": [
    {
      "kind": "text",
      "key": "text",
      "label": "Text",
      "defaultValue": "React Bits"
    },
    {
      "kind": "range",
      "key": "delay",
      "label": "Delay",
      "min": 0,
      "max": 200,
      "step": 10,
      "defaultValue": 50
    },
    {
      "kind": "range",
      "key": "duration",
      "label": "Duration",
      "min": 0.1,
      "max": 4,
      "step": 0.05,
      "defaultValue": 1.25
    },
    {
      "kind": "select",
      "key": "splitType",
      "label": "Split type",
      "defaultValue": "chars",
      "options": [
        "chars",
        "words",
        "lines",
        "words, chars"
      ]
    }
  ],
  "blur-text": [
    {
      "kind": "range",
      "key": "delay",
      "label": "Delay",
      "min": 0,
      "max": 500,
      "step": 10,
      "defaultValue": 120
    },
    {
      "kind": "select",
      "key": "animateBy",
      "label": "Animate by",
      "defaultValue": "words",
      "options": [
        "words",
        "letters"
      ]
    },
    {
      "kind": "select",
      "key": "direction",
      "label": "Direction",
      "defaultValue": "top",
      "options": [
        "top",
        "bottom"
      ]
    }
  ],
  "circular-text": [
    {
      "kind": "range",
      "key": "spinDuration",
      "label": "Spin duration",
      "min": 2,
      "max": 60,
      "step": 1,
      "defaultValue": 20
    },
    {
      "kind": "select",
      "key": "onHover",
      "label": "Hover",
      "defaultValue": "speedUp",
      "options": [
        "slowDown",
        "speedUp",
        "pause",
        "goBonkers"
      ]
    }
  ],
  "text-type": [
    {
      "kind": "range",
      "key": "typingSpeed",
      "label": "Typing speed",
      "min": 10,
      "max": 200,
      "step": 10,
      "defaultValue": 50
    },
    {
      "kind": "range",
      "key": "deletingSpeed",
      "label": "Deleting speed",
      "min": 10,
      "max": 200,
      "step": 10,
      "defaultValue": 30
    },
    {
      "kind": "toggle",
      "key": "showCursor",
      "label": "Cursor",
      "defaultValue": true
    },
    {
      "kind": "toggle",
      "key": "loop",
      "label": "Loop",
      "defaultValue": true
    }
  ],
  "shuffle": [
    {
      "kind": "select",
      "key": "shuffleDirection",
      "label": "Direction",
      "defaultValue": "right",
      "options": [
        "left",
        "right",
        "up",
        "down"
      ]
    },
    {
      "kind": "range",
      "key": "duration",
      "label": "Duration",
      "min": 0.05,
      "max": 2,
      "step": 0.05,
      "defaultValue": 0.35
    },
    {
      "kind": "toggle",
      "key": "loop",
      "label": "Loop",
      "defaultValue": false
    }
  ],
  "shiny-text": [
    {
      "kind": "range",
      "key": "speed",
      "label": "Speed",
      "min": 0.5,
      "max": 8,
      "step": 0.5,
      "defaultValue": 2
    },
    {
      "kind": "color",
      "key": "color",
      "label": "Base",
      "defaultValue": "#b5b5b5"
    },
    {
      "kind": "color",
      "key": "shineColor",
      "label": "Shine",
      "defaultValue": "#ffffff"
    }
  ],
  "text-pressure": [
    {
      "kind": "color",
      "key": "textColor",
      "label": "Text",
      "defaultValue": "#ffffff"
    },
    {
      "kind": "toggle",
      "key": "stroke",
      "label": "Stroke",
      "defaultValue": false
    },
    {
      "kind": "toggle",
      "key": "scale",
      "label": "Scale",
      "defaultValue": false
    },
    {
      "kind": "range",
      "key": "minFontSize",
      "label": "Min size",
      "min": 16,
      "max": 96,
      "step": 2,
      "defaultValue": 36
    }
  ],
  "curved-loop": [
    {
      "kind": "range",
      "key": "speed",
      "label": "Speed",
      "min": 0.2,
      "max": 8,
      "step": 0.2,
      "defaultValue": 2
    },
    {
      "kind": "range",
      "key": "curveAmount",
      "label": "Curve",
      "min": 80,
      "max": 800,
      "step": 20,
      "defaultValue": 400
    },
    {
      "kind": "select",
      "key": "direction",
      "label": "Direction",
      "defaultValue": "left",
      "options": [
        "left",
        "right"
      ]
    }
  ],
  "fuzzy-text": [
    {
      "kind": "color",
      "key": "color",
      "label": "Color",
      "defaultValue": "#ffffff"
    },
    {
      "kind": "range",
      "key": "baseIntensity",
      "label": "Base intensity",
      "min": 0,
      "max": 1,
      "step": 0.02,
      "defaultValue": 0.18
    },
    {
      "kind": "range",
      "key": "hoverIntensity",
      "label": "Hover intensity",
      "min": 0,
      "max": 2,
      "step": 0.05,
      "defaultValue": 0.5
    },
    {
      "kind": "toggle",
      "key": "enableHover",
      "label": "Hover",
      "defaultValue": true
    }
  ],
  "gradient-text": [
    {
      "kind": "colorArray",
      "key": "colors",
      "label": "Colors",
      "defaultValue": [
        "#5227ff",
        "#ff9ffc",
        "#b497cf"
      ],
      "minItems": 2,
      "maxItems": 6
    },
    {
      "kind": "range",
      "key": "animationSpeed",
      "label": "Speed",
      "min": 1,
      "max": 20,
      "step": 1,
      "defaultValue": 8
    },
    {
      "kind": "toggle",
      "key": "showBorder",
      "label": "Border",
      "defaultValue": false
    }
  ],
  "falling-text": [
    {
      "kind": "select",
      "key": "trigger",
      "label": "Trigger",
      "defaultValue": "auto",
      "options": [
        "auto",
        "scroll",
        "click",
        "hover"
      ]
    },
    {
      "kind": "range",
      "key": "gravity",
      "label": "Gravity",
      "min": 0,
      "max": 3,
      "step": 0.1,
      "defaultValue": 1
    },
    {
      "kind": "toggle",
      "key": "wireframes",
      "label": "Wireframes",
      "defaultValue": false
    }
  ],
  "text-cursor": [
    {
      "kind": "range",
      "key": "spacing",
      "label": "Spacing",
      "min": 20,
      "max": 200,
      "step": 10,
      "defaultValue": 30
    },
    {
      "kind": "toggle",
      "key": "followMouseDirection",
      "label": "Direction",
      "defaultValue": true
    },
    {
      "kind": "toggle",
      "key": "randomFloat",
      "label": "Random float",
      "defaultValue": true
    }
  ],
  "decrypted-text": [
    {
      "kind": "range",
      "key": "speed",
      "label": "Speed",
      "min": 10,
      "max": 200,
      "step": 10,
      "defaultValue": 50
    },
    {
      "kind": "range",
      "key": "maxIterations",
      "label": "Iterations",
      "min": 1,
      "max": 40,
      "step": 1,
      "defaultValue": 10
    },
    {
      "kind": "toggle",
      "key": "sequential",
      "label": "Sequential",
      "defaultValue": false
    },
    {
      "kind": "select",
      "key": "revealDirection",
      "label": "Direction",
      "defaultValue": "start",
      "options": [
        "start",
        "end",
        "center"
      ]
    }
  ],
  "true-focus": [
    {
      "kind": "range",
      "key": "blurAmount",
      "label": "Blur",
      "min": 0,
      "max": 12,
      "step": 1,
      "defaultValue": 5
    },
    {
      "kind": "color",
      "key": "borderColor",
      "label": "Border",
      "defaultValue": "#00ffff"
    },
    {
      "kind": "toggle",
      "key": "manualMode",
      "label": "Manual",
      "defaultValue": false
    }
  ],
  "scroll-float": [
    {
      "kind": "range",
      "key": "stagger",
      "label": "Stagger",
      "min": 0,
      "max": 0.2,
      "step": 0.01,
      "defaultValue": 0.03
    },
    {
      "kind": "range",
      "key": "animationDuration",
      "label": "Duration",
      "min": 0.1,
      "max": 3,
      "step": 0.1,
      "defaultValue": 1
    }
  ],
  "scroll-reveal": [
    {
      "kind": "toggle",
      "key": "enableBlur",
      "label": "Blur",
      "defaultValue": true
    },
    {
      "kind": "range",
      "key": "baseOpacity",
      "label": "Base opacity",
      "min": 0,
      "max": 1,
      "step": 0.05,
      "defaultValue": 0.1
    },
    {
      "kind": "range",
      "key": "baseRotation",
      "label": "Rotation",
      "min": 0,
      "max": 20,
      "step": 1,
      "defaultValue": 3
    }
  ],
  "ascii-text": [
    {
      "kind": "range",
      "key": "asciiFontSize",
      "label": "ASCII size",
      "min": 4,
      "max": 20,
      "step": 1,
      "defaultValue": 8
    },
    {
      "kind": "range",
      "key": "textFontSize",
      "label": "Text size",
      "min": 40,
      "max": 260,
      "step": 10,
      "defaultValue": 160
    },
    {
      "kind": "color",
      "key": "textColor",
      "label": "Color",
      "defaultValue": "#fdf9f3"
    },
    {
      "kind": "toggle",
      "key": "enableWaves",
      "label": "Waves",
      "defaultValue": true
    }
  ],
  "scrambled-text": [
    {
      "kind": "range",
      "key": "radius",
      "label": "Radius",
      "min": 20,
      "max": 300,
      "step": 10,
      "defaultValue": 100
    },
    {
      "kind": "range",
      "key": "duration",
      "label": "Duration",
      "min": 0.2,
      "max": 4,
      "step": 0.1,
      "defaultValue": 1.2
    },
    {
      "kind": "range",
      "key": "speed",
      "label": "Speed",
      "min": 0.1,
      "max": 2,
      "step": 0.1,
      "defaultValue": 0.5
    }
  ],
  "rotating-text": [
    {
      "kind": "range",
      "key": "rotationInterval",
      "label": "Interval",
      "min": 500,
      "max": 6000,
      "step": 250,
      "defaultValue": 2000
    },
    {
      "kind": "toggle",
      "key": "loop",
      "label": "Loop",
      "defaultValue": true
    },
    {
      "kind": "toggle",
      "key": "auto",
      "label": "Auto",
      "defaultValue": false
    }
  ],
  "glitch-text": [
    {
      "kind": "range",
      "key": "speed",
      "label": "Speed",
      "min": 0.2,
      "max": 5,
      "step": 0.1,
      "defaultValue": 1
    },
    {
      "kind": "toggle",
      "key": "enableShadows",
      "label": "Shadows",
      "defaultValue": true
    },
    {
      "kind": "toggle",
      "key": "enableOnHover",
      "label": "Hover only",
      "defaultValue": false
    }
  ],
  "scroll-velocity": [
    {
      "kind": "range",
      "key": "velocity",
      "label": "Velocity",
      "min": 10,
      "max": 400,
      "step": 10,
      "defaultValue": 100
    },
    {
      "kind": "range",
      "key": "damping",
      "label": "Damping",
      "min": 5,
      "max": 120,
      "step": 5,
      "defaultValue": 50
    },
    {
      "kind": "range",
      "key": "numCopies",
      "label": "Copies",
      "min": 2,
      "max": 12,
      "step": 1,
      "defaultValue": 6
    }
  ],
  "variable-proximity": [
    {
      "kind": "range",
      "key": "radius",
      "label": "Radius",
      "min": 20,
      "max": 300,
      "step": 10,
      "defaultValue": 100
    },
    {
      "kind": "select",
      "key": "falloff",
      "label": "Falloff",
      "defaultValue": "linear",
      "options": [
        "linear",
        "exponential",
        "gaussian"
      ]
    }
  ],
  "count-up": [
    {
      "kind": "range",
      "key": "to",
      "label": "To",
      "min": 0,
      "max": 99999,
      "step": 1,
      "defaultValue": 2026
    },
    {
      "kind": "range",
      "key": "duration",
      "label": "Duration",
      "min": 0.2,
      "max": 8,
      "step": 0.1,
      "defaultValue": 2
    },
    {
      "kind": "select",
      "key": "separator",
      "label": "Separator",
      "defaultValue": ",",
      "options": [
        ",",
        ".",
        " "
      ]
    }
  ]
};
