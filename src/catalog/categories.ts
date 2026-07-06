import type { CatalogCategory } from "./types";

export const categoryLabels: Record<CatalogCategory, string> = {
  backgrounds: "Backgrounds",
  animations: "Animations",
  "text-animations": "Text Animations",
  components: "Components",
  cards: "Cards",
  galleries: "Galleries",
  buttons: "Buttons",
  sidebars: "Sidebars",
  navigation: "Navigation",
  forms: "Forms",
  layouts: "Layouts",
  sections: "Sections",
  effects: "Effects",
};

export const categoryOrder: CatalogCategory[] = [
  "backgrounds",
  "animations",
  "text-animations",
  "components",
  "cards",
  "galleries",
  "buttons",
  "sidebars",
  "navigation",
  "forms",
  "layouts",
  "sections",
  "effects",
];
