# Cove UI

An open-source React design system, built in Figma and code side by side.

Cove is a small set of components with soft squircle corners, a warm Ember accent and full light and dark themes. It is distributed as a [shadcn](https://ui.shadcn.com) registry: you install a component with the shadcn CLI and the code is copied into your project, so you own it and can change anything.

> Status: v0.1, early. Five components, tokens and a preview page. APIs may change.

## Install

Cove works in any React project set up with shadcn (Next.js, Vite, Remix) using Tailwind CSS v4.

```bash
# 1. If your project doesn't use shadcn yet
npx shadcn@latest init

# 2. Add a component (the Cove theme comes with it)
npx shadcn@latest add https://cove.kainee.pro/r/button.json
```

Or register the namespace once in `components.json`:

```json
{
  "registries": {
    "@cove": "https://cove.kainee.pro/r/{name}.json"
  }
}
```

```bash
npx shadcn@latest add @cove/button @cove/input @cove/switch
```

## Components

| Component | Notes |
| --- | --- |
| Button | `primary`, `secondary`, `soft`, `ghost`, `danger` · `sm`, `md`, `lg`, `icon` · `asChild` |
| Input | Focus ring, `aria-invalid` error state |
| Checkbox | Radix, checked and indeterminate |
| Switch | Radix |
| Badge | `brand`, `success`, `warning`, `danger`, `neutral` · optional `dot` |

```tsx
import { Button } from "@/components/ui/button";

<Button variant="soft" size="sm">Invite</Button>
```

## Tokens

Every colour, radius, shadow and font lives in one file: [`registry/cove/tokens.json`](registry/cove/tokens.json). The build script turns it into CSS variables for this site and into the `theme` registry item that installs into your project.

- **Ember** brand ramp (50 to 900) and a warm **Stone** neutral ramp
- Semantic tokens such as `surface`, `fg`, `fg-muted`, `line`, `brand`, `danger`, each with a light and dark value
- Tailwind utilities like `bg-surface`, `text-fg-muted`, `border-line`, `bg-brand`
- Radius scale `xs 6 · sm 10 · md 12 · lg 18 · xl 24`
- Designed for Geist and Geist Mono. The theme leaves fonts to your project; new Next.js and shadcn projects already use Geist.

Dark mode follows the `.dark` class, like shadcn.

### Squircle corners

Components use the `squircle` utility, which sets `corner-shape: squircle`. Browsers that support it draw smooth squircle corners; everywhere else the regular `border-radius` applies, so nothing breaks.

## Develop

```bash
npm install
npm run dev              # preview at http://localhost:3000
npm run registry:build   # regenerate cove.css, registry.json and public/r/*.json
```

Project layout:

```
registry/cove/tokens.json   design tokens (source of truth)
registry/cove/ui/           components
registry/cove/styles/       generated CSS
scripts/build-registry.mjs  tokens to CSS and registry
app/                        preview and docs site
```

## Roadmap

- More components: Select, Textarea, Tabs, Avatar, Tooltip, Dropdown menu, Dialog, Toast, Card, Progress
- Figma library with matching variables and component properties
- Docs pages per component

## License

MIT © Kaine
