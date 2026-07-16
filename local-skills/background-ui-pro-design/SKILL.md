---
name: background-ui-pro-design
description: Build website and app designs using only components from the local Background UI Pro catalog. Use when the user asks Codex to create, redesign, prototype, or implement a UI while restricting the visual system to the reusable components, backgrounds, animations, cards, galleries, and effects registered in a Background UI Pro repository.
---

# Background UI Pro Design

Use this skill to build UI designs from the Background UI Pro component catalog instead of inventing new visual components.

## Source Of Truth

Treat a Background UI Pro repository as the only allowed component source.

Default catalog path:

```txt
/Users/matancohen/Desktop/background-ui-pro/background-ui-pro
```

If the repository is elsewhere, ask for its path or locate a folder that contains:

```txt
src/catalog/registry.ts
src/catalog/types.ts
src/previews/
src/library/
```

Before designing or implementing, read:

1. `src/catalog/types.ts` for the catalog contract.
2. `src/catalog/registry.ts` for the active component list, categories, statuses, tags, use cases, dependencies, source paths, and notes.
3. The relevant preview file under `src/previews/` for each selected component.
4. The relevant implementation files under `src/library/` only after selecting a component.

Do not rely on memory of available components. The registry is the authority.

## Hard Rule

Only use components that are present in the registry.

Allowed customization:

- Layout composition around catalog components.
- Text, images, data, colors, spacing, props, and control values.
- Thin wrappers needed to integrate a catalog component into the target app.
- Small accessibility, responsiveness, or framework glue code.

Not allowed:

- Creating a new hero animation, card effect, gallery, background, cursor, sidebar, button, or visual component when a catalog component is supposed to fill that role.
- Copying code from unregistered sources.
- Marking untested or `needs-review` components as production-ready.
- Using a component whose dependencies or assets were not copied or installed.

Basic HTML structure, layout containers, semantic text, forms, and data wiring are allowed when needed to compose a usable page, but the visual identity must come from catalog components.

## Component Selection Workflow

1. Translate the user request into UI needs:
   - Page type: landing, dashboard, portfolio, SaaS, marketing, tool, gallery, auth, etc.
   - Required surfaces: hero, background, navigation, cards, CTA, feature grid, gallery, content sections, forms, effects.
   - Tone: technical, premium, playful, operational, editorial, minimal, dark, light.

2. Query the catalog manually by reading/searching `registry.ts`:
   - Match `category`, `tags`, `useCases`, `dependencies`, and `notes`.
   - Prefer `status: "ready"`.
   - Use `needs-review` only if the user explicitly accepts the risk or there is no ready alternative.

3. Inspect the preview wrapper:
   - Use preview props and controls as the integration baseline.
   - Preserve any wrapper patterns used for sizing, stage layout, assets, or child content.
   - Check notes for known browser, runtime, or source-fidelity limitations.

4. Choose the smallest useful component set:
   - One primary background or immersive visual.
   - One navigation pattern if needed.
   - One or two card/list/gallery patterns.
   - Text animation only where it improves hierarchy.
   - Cursor/trail/click effects only when they fit the product and do not harm usability.

5. Report the selected components before or while implementing:
   - Component `id` and `name`.
   - Category.
   - Why it fits.
   - Dependencies/assets to copy.
   - Any status or notes risk.

## Implementation Workflow

When implementing in another project:

1. Copy the selected component implementation from `src/library/`.
2. Copy its adjacent CSS files, helper files, shaders, assets, and required public assets.
3. Copy only the parts of the preview wrapper that are needed for real use.
4. Install required dependencies listed in the registry and implied by imports.
5. Preserve vendor boundaries:
   - Keep imported third-party catalog code in a dedicated folder, such as `src/components/background-ui-pro/`.
   - Prefer thin local wrappers over editing vendor code.
6. Adapt styling to the target app without changing the underlying effect unless necessary.
7. Verify the component renders in the target app.

When the target app uses React/Vite/Next:

- Use dynamic import or client components for browser-only/WebGL components as needed.
- Guard direct `window`, `document`, canvas, and WebGL usage from SSR.
- Copy public assets into the target app's public/static asset convention.
- Keep CSS imports close to the copied component or wrapper.

## Design Rules

Build the actual requested interface, not a catalog demo page.

- Make the first viewport immediately show the product, brand, or workflow.
- Use catalog components as functional UI surfaces, not decoration only.
- Avoid stacking multiple heavy animations in one viewport.
- Keep controls and repeated workflows efficient in dashboards and tools.
- Use text animation sparingly; never make core content hard to read.
- Check mobile and desktop layouts for overlap, clipped text, and unusable animated layers.
- Respect reduced-motion needs when adding cursor, trail, scroll, or continuous animation effects.

If a requested design cannot be made solely from registered components, say which part has no catalog match and either:

- Use plain semantic/layout code for that non-visual structure, or
- Ask whether to extend the Background UI Pro catalog with a new registered component first.

## Validation

Before finishing:

1. Run the target app's typecheck/build/test command if available.
2. Start the dev server when the app requires one.
3. Inspect the rendered page in a browser when possible.
4. Check console errors for imported components.
5. Verify all copied assets load.
6. Confirm every visual component used came from a registered catalog item.

If validation cannot run, state exactly what was not verified.

## Response Format

When done, include:

- The selected Background UI Pro components by `id`.
- The files changed or added in the target project.
- The verification commands run.
- Any catalog limitations, missing assets, or dependency notes.

