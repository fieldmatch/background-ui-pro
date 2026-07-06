import type { ComponentType } from "react";

export type CatalogStatus =
  | "ready"
  | "missing-demo"
  | "missing-dependency"
  | "render-error"
  | "needs-review";

export type ControlDefinition =
  | {
      kind: "range";
      key: string;
      label: string;
      min: number;
      max: number;
      step: number;
      defaultValue: number;
    }
  | {
      kind: "color";
      key: string;
      label: string;
      defaultValue: string;
    }
  | {
      kind: "toggle";
      key: string;
      label: string;
      defaultValue: boolean;
    }
  | {
      kind: "text";
      key: string;
      label: string;
      defaultValue: string;
    }
  | {
      kind: "select";
      key: string;
      label: string;
      defaultValue: string;
      options: Array<string | { value: string; label: string }>;
    }
  | {
      kind: "colorArray";
      key: string;
      label: string;
      defaultValue: string[];
      minItems?: number;
      maxItems?: number;
    };

export type ControlValue = string | number | boolean | string[];

export type CatalogCategory =
  | "backgrounds"
  | "animations"
  | "text-animations"
  | "components"
  | "cards"
  | "galleries"
  | "buttons"
  | "sidebars"
  | "navigation"
  | "forms"
  | "layouts"
  | "sections"
  | "effects";

export type CatalogItem = {
  id: string;
  name: string;
  category: CatalogCategory;
  source: {
    label: string;
    url?: string;
    localPath?: string;
  };
  tags: string[];
  useCases: string[];
  dependencies: string[];
  status: CatalogStatus;
  Preview?: ComponentType;
  controls?: ControlDefinition[];
  notes?: string;
};
