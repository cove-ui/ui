// The truth the token press shows. Every value comes from registry/cove (tokens.json and button.tsx).

export const VARIANTS = ["primary", "secondary", "soft", "ghost", "danger"] as const;
export type Variant = (typeof VARIANTS)[number];

/** Button md radius from tokens.json (radius.md). */
export const RADIUS = 12;
/** The two outputs the one source generates: the Figma library and the React registry. */
export const OUTPUTS = 2;

export const readoutOf = (variant: Variant) => `variant ${variant} · radius ${RADIUS} · ${OUTPUTS} outputs`;

/** Dial detents: five positions over a 200 degree sweep. */
export const DIAL_FROM = (-100 * Math.PI) / 180;
export const DIAL_SPAN = (200 * Math.PI) / 180;
export const dialAngle = (index: number) => DIAL_FROM + (index / (VARIANTS.length - 1)) * DIAL_SPAN;
