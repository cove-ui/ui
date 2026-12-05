// Docs content for each built component. APIs match registry/cove/ui/*.tsx.
import * as React from "react";
import { BellIcon, PlusIcon, SearchIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import type { ComponentSlug } from "./nav";
import type { PropRow } from "./ui";

export interface ComponentDoc {
  title: string;
  summary: string;
  /** Radix or native element the component is built on. */
  builtOn: string;
  examples: { label: string; node: React.ReactNode }[];
  usage: string;
  props: PropRow[];
  propsNote?: string;
  a11y: string[];
}

const label = "flex items-center gap-2.5 text-sm text-fg";

export const COMPONENT_DOCS: Record<ComponentSlug, ComponentDoc> = {
  button: {
    title: "Button",
    summary: "Starts an action. Five variants, three sizes and an icon size, with squircle corners and a visible focus outline.",
    builtOn: "a native <button>, or any element through asChild (Radix Slot).",
    examples: [
      {
        label: "Variants: primary, secondary, soft, ghost and danger",
        node: (
          <>
            <Button>
              <PlusIcon /> New project
            </Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="soft">Soft</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Delete</Button>
          </>
        ),
      },
      {
        label: "Sizes sm (30), md (36), lg (44) and icon (36), plus the disabled state",
        node: (
          <>
            <Button size="sm">Small</Button>
            <Button>Medium</Button>
            <Button size="lg">Large</Button>
            <Button variant="secondary" size="icon" aria-label="Search">
              <SearchIcon />
            </Button>
            <Button variant="secondary" size="icon" aria-label="Notifications">
              <BellIcon />
            </Button>
            <Button disabled>Disabled</Button>
          </>
        ),
      },
    ],
    usage: `import { Button } from "@/components/ui/button";

export function Actions() {
  return (
    <div className="flex gap-2">
      <Button>Save changes</Button>
      <Button variant="soft" size="sm">Invite</Button>
      <Button asChild variant="ghost">
        <a href="/settings">Settings</a>
      </Button>
    </div>
  );
}`,
    props: [
      { name: "variant", type: '"primary" | "secondary" | "soft" | "ghost" | "danger"', default: '"primary"', description: "The visual weight. Primary fills with Ember 600; danger uses crimson so it never reads as primary." },
      { name: "size", type: '"sm" | "md" | "lg" | "icon"', default: '"md"', description: "Height 30, 36 or 44 px. icon is a 36 px square for a single icon." },
      { name: "asChild", type: "boolean", default: "false", description: "Render the child element (for example a link) with button styles." },
      { name: "...props", type: "ComponentProps<\"button\">", description: "Every native button prop, including disabled, type and onClick." },
    ],
    propsNote: "buttonVariants is exported too, so other elements can share the styles.",
    a11y: [
      "Renders a real <button>, so Enter and Space work and it joins the tab order.",
      "Focus shows a 2 px Ember outline with a 2 px offset, on keyboard focus only.",
      "An icon-only button needs an aria-label. Icons inside are sized automatically and hidden from pointer events.",
      "With asChild on a link, keep it a link: use it for navigation, not for actions.",
    ],
  },
  input: {
    title: "Input",
    summary: "A single-line text field, 38 px high, with a soft focus ring and an error state driven by aria-invalid.",
    builtOn: "a native <input>.",
    examples: [
      {
        label: "Default, with a label and a hint",
        node: (
          <div className="flex w-full max-w-[320px] flex-col gap-1.5">
            <label htmlFor="docs-email" className="text-[13px] font-medium text-fg">
              Work email
            </label>
            <Input id="docs-email" type="email" placeholder="ada@northwind.io" aria-describedby="docs-email-hint" />
            <p id="docs-email-hint" className="text-xs text-fg-muted">
              We&apos;ll send the invite here.
            </p>
          </div>
        ),
      },
      {
        label: "Error state with aria-invalid, and disabled",
        node: (
          <div className="flex w-full max-w-[320px] flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="docs-slug" className="text-[13px] font-medium text-fg">
                Workspace URL
              </label>
              <Input id="docs-slug" defaultValue="north wind" aria-invalid aria-describedby="docs-slug-error" />
              <p id="docs-slug-error" className="text-xs text-danger">
                Use letters, numbers and dashes only.
              </p>
            </div>
            <Input disabled defaultValue="Read only workspace" aria-label="Disabled example" />
          </div>
        ),
      },
    ],
    usage: `import { Input } from "@/components/ui/input";

<label htmlFor="email">Work email</label>
<Input id="email" type="email" placeholder="ada@northwind.io" />

// error state
<Input aria-invalid aria-describedby="email-error" />
<p id="email-error">Enter a valid email.</p>`,
    props: [
      { name: "type", type: "string", default: '"text"', description: "Any native input type. File inputs get matching button styling." },
      { name: "aria-invalid", type: "boolean", description: "Switches the border and focus ring to Danger." },
      { name: "...props", type: "ComponentProps<\"input\">", description: "Every native input prop: value, onChange, disabled, placeholder and so on." },
    ],
    a11y: [
      "Always give it a visible label tied with htmlFor and id; the placeholder is not a label.",
      "Point aria-describedby at the hint or error text so screen readers read it with the field.",
      "Focus shows the border in Ember plus a 3 px ring at 20%, which passes as a visible focus indicator.",
    ],
  },
  checkbox: {
    title: "Checkbox",
    summary: "An 18 px squircle box for on, off and mixed choices.",
    builtOn: "Radix Checkbox.",
    examples: [
      {
        label: "Checked, unchecked, indeterminate and disabled",
        node: (
          <div className="flex flex-col gap-3">
            <label className={label}>
              <Checkbox defaultChecked /> Email notifications
            </label>
            <label className={label}>
              <Checkbox /> Weekly digest
            </label>
            <label className={label}>
              <Checkbox checked="indeterminate" /> Some projects selected
            </label>
            <label className={`${label} text-fg-muted`}>
              <Checkbox disabled /> Archived (disabled)
            </label>
          </div>
        ),
      },
    ],
    usage: `import { Checkbox } from "@/components/ui/checkbox";

<label className="flex items-center gap-2.5">
  <Checkbox defaultChecked /> Email notifications
</label>

// controlled, including the mixed state
const [checked, setChecked] = useState<boolean | "indeterminate">("indeterminate");
<Checkbox checked={checked} onCheckedChange={setChecked} />`,
    props: [
      { name: "checked", type: 'boolean | "indeterminate"', description: "Controlled state. \"indeterminate\" shows the minus icon." },
      { name: "defaultChecked", type: "boolean", description: "Initial state when uncontrolled." },
      { name: "onCheckedChange", type: '(checked: boolean | "indeterminate") => void', description: "Called when the user toggles it." },
      { name: "disabled", type: "boolean", default: "false", description: "Dims it to 50% and blocks interaction." },
      { name: "aria-invalid", type: "boolean", description: "Danger border for a required box left empty." },
      { name: "...props", type: "Radix Checkbox.Root props", description: "name, value, required and the rest of the Radix API." },
    ],
    a11y: [
      "Radix renders role=\"checkbox\" with the right aria-checked, including \"mixed\" for indeterminate.",
      "Space toggles it. Wrap it in a <label> or connect a label with id and htmlFor so the text is clickable too.",
      "Focus shows the 2 px Ember outline.",
    ],
  },
  switch: {
    title: "Switch",
    summary: "An on and off toggle that takes effect immediately. The track is 34 × 20 and always plain round, never squircle.",
    builtOn: "Radix Switch.",
    examples: [
      {
        label: "On, off and disabled",
        node: (
          <div className="flex w-full max-w-[300px] flex-col gap-3">
            <label className="flex items-center justify-between text-sm text-fg">
              Two-factor sign in <Switch defaultChecked />
            </label>
            <label className="flex items-center justify-between text-sm text-fg">
              Public profile <Switch />
            </label>
            <label className="flex items-center justify-between text-sm text-fg-muted">
              Beta features <Switch disabled />
            </label>
          </div>
        ),
      },
    ],
    usage: `import { Switch } from "@/components/ui/switch";

<label className="flex items-center justify-between">
  Two-factor sign in <Switch defaultChecked />
</label>

// controlled
<Switch checked={enabled} onCheckedChange={setEnabled} />`,
    props: [
      { name: "checked", type: "boolean", description: "Controlled state." },
      { name: "defaultChecked", type: "boolean", description: "Initial state when uncontrolled." },
      { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Called when the user toggles it." },
      { name: "disabled", type: "boolean", default: "false", description: "Dims it to 50% and blocks interaction." },
      { name: "...props", type: "Radix Switch.Root props", description: "name, value, required and the rest of the Radix API." },
    ],
    a11y: [
      "Radix renders role=\"switch\" with aria-checked. Space and Enter toggle it.",
      "Use a switch for settings that apply straight away; use a checkbox inside forms that are submitted.",
      "Give it a label, as in the examples, so its purpose is announced.",
    ],
  },
  badge: {
    title: "Badge",
    summary: "A small, 22 px label for status and categories, in five tones with an optional status dot.",
    builtOn: "a <span>.",
    examples: [
      {
        label: "Tones brand, success, warning, danger and neutral, with and without the dot",
        node: (
          <>
            <Badge tone="brand" dot>
              Beta
            </Badge>
            <Badge tone="success" dot>
              Active
            </Badge>
            <Badge tone="warning" dot>
              Pending
            </Badge>
            <Badge tone="danger" dot>
              Failed
            </Badge>
            <Badge>Draft</Badge>
          </>
        ),
      },
    ],
    usage: `import { Badge } from "@/components/ui/badge";

<Badge tone="success" dot>Active</Badge>
<Badge>Draft</Badge>`,
    props: [
      { name: "tone", type: '"brand" | "success" | "warning" | "danger" | "neutral"', default: '"neutral"', description: "Subtle background with a matching text colour, AA in light and dark." },
      { name: "dot", type: "boolean", default: "false", description: "Adds a small status dot before the label." },
      { name: "...props", type: "ComponentProps<\"span\">", description: "Every native span prop." },
    ],
    propsNote: "badgeVariants is exported too.",
    a11y: [
      "It is plain text, not interactive. Put links or buttons around it, never inside.",
      "The dot is decorative and hidden from screen readers, so the word must carry the meaning: never rely on colour alone.",
    ],
  },
};
