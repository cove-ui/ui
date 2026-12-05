// Fig 1, the token press. World units are about 1 px of the real bench press:
// x and y on the floor, z up. Built once with the Anatomy kit; the server ships finished paths.
import {
  corners,
  cylinder,
  fitProjection,
  insetPlan,
  iso,
  knurl,
  lineOnTop,
  planOutline,
  radialTicks,
  ring,
  sideMatrix,
  sideSeam,
  slabOf,
  topMatrix,
  topTicks,
  type Flat,
  type Plan,
  type Point3,
} from "@/components/iso/iso-kit";
import { DIAL_FROM, DIAL_SPAN, VARIANTS } from "./model";

export const WIDTH = 640;
export const HEIGHT = 430;

// Base plate on four feet
export const BASE: Plan = { x: -160, y: -82, w: 324, d: 164, r: 10 };
const BASE_H = 10;
const FOOT_H = 5;

// Hopper at the back left, holding the token cards
const HOPPER: Plan = { x: -148, y: -30, w: 40, d: 60, r: 4 };
const HOPPER_H = 34;

// Two guide rods with end blocks; the carriage rides between the trays
const ROD_FROM = -102;
const ROD_TO = 76;
const ROD_Y = 7;
const ROD_Z = 4;
const ROD_H = 4;
const BLOCK_L: Plan = { x: -106, y: -14, w: 8, d: 28, r: 1.5 };
const BLOCK_R: Plan = { x: 74, y: -14, w: 8, d: 28, r: 1.5 };

export const CARRIAGE: Plan = { x: -96, y: -12, w: 30, d: 24, r: 3 };
export const CARRIAGE_Z = 8;
const CARRIAGE_H = 5;
export const CARD: Plan = { x: -93, y: -9.5, w: 24, d: 19, r: 1.5 };
export const CARD_Z = CARRIAGE_Z + CARRIAGE_H;
/** How far the carriage travels from the hopper to the press. */
export const TRAVEL = 122;

// The two trays the press stamps into
const TRAY_FIGMA: Plan = { x: 14, y: -58, w: 56, d: 42, r: 5 };
const TRAY_REACT: Plan = { x: 14, y: 16, w: 56, d: 42, r: 5 };
const TRAY_H = 10;
const BTN_W = 36;
const BTN_D = 14;
const BTN_H = 4;
const buttonIn = (tray: Plan): Plan => ({ x: tray.x + (tray.w - BTN_W) / 2, y: tray.y + (tray.d - BTN_D) / 2, w: BTN_W, d: BTN_D, r: 5 });

// Column, cross head, guides, ram and the moving press head
const COLUMN: Plan = { x: 30, y: -80, w: 24, d: 14, r: 2 };
const COLUMN_H = 130;
const CROSS: Plan = { x: 28, y: -80, w: 28, d: 142, r: 3 };
const CROSS_Z = 116;
const CROSS_H = 12;
export const HEAD: Plan = { x: 27, y: -61, w: 30, d: 122, r: 3 };
export const HEAD_Z = 42; // resting height of the head's underside
const HEAD_H = 18;
export const STROKE = 18; // head travel down to stamp
const DIE_H = 6;
const GUIDE_Y = 34;

// The knurled dial, front right
export const DIAL_AT: [number, number] = [128, 48];
const COLLAR_R = 20;
const COLLAR_H = 3;
const KNOB_R = 13;
const KNOB_Z = COLLAR_H;
const KNOB_H = 11;
export const KNOB_TOP = KNOB_Z + KNOB_H;
export const POINTER_R = 10;

const LABEL: Plan = { x: -150, y: 46, w: 48, d: 24, r: 2 };
const RULER: Plan = { x: -96, y: 70, w: 180, d: 7, r: 1 };

const box = ({ x, y, w, d }: Plan, z0: number, z1: number): Point3[] => {
  const out: Point3[] = [];
  for (const px of [x, x + w]) for (const py of [y, y + d]) for (const z of [z0, z1]) out.push([px, py, z]);
  return out;
};

export const P = fitProjection(
  [...box(BASE, -BASE_H - FOOT_H, 0), ...box(CROSS, CROSS_Z, CROSS_Z + CROSS_H)],
  WIDTH,
  HEIGHT,
  { pad: 56 },
);

export const at = (point: Point3): Flat => iso(point, P);

const feet = corners(BASE, 20).map(([x, y]) => cylinder(x, y, 8, -BASE_H - FOOT_H, FOOT_H, P, 28));

const trayArt = (tray: Plan) => ({
  body: slabOf(tray, 0, TRAY_H, P, 8, 0.8),
  recess: planOutline(insetPlan(tray, 5), TRAY_H, P),
  seam: sideSeam(tray, 3, P),
  screws: corners(tray, 2.6).map(([x, y]) => at([x, y, TRAY_H])),
  button: slabOf(buttonIn(tray), TRAY_H, BTN_H, P, 10, 0.6),
  // a label line on the stamped button's face
  label: lineOnTop(
    [buttonIn(tray).x + 11, tray.y + tray.d / 2],
    [buttonIn(tray).x + BTN_W - 11, tray.y + tray.d / 2],
    TRAY_H + BTN_H,
    P,
  ),
});

const ticks = radialTicks(DIAL_AT[0], DIAL_AT[1], COLLAR_R - 1.5, VARIANTS.length - 1, 1, COLLAR_H, [3, 3], P, DIAL_FROM, DIAL_SPAN);
const ruler = topTicks(RULER.x + 3, RULER.x + RULER.w - 3, 6, 5, RULER.y, 0.4, [2.4, 4.2], P);

export const ART = {
  feet,
  base: slabOf(BASE, -BASE_H, BASE_H, P, 10, 1.2),
  baseSeam: sideSeam(BASE, -3.5, P),
  baseScrews: corners(BASE, 8).map(([x, y]) => at([x, y, 0])),
  label: slabOf(LABEL, 0, 0.8, P, 4),
  labelRules: [0, 1, 2].map((row) => lineOnTop([LABEL.x + 5, LABEL.y + 6 + row * 6], [LABEL.x + (row === 2 ? 26 : 40), LABEL.y + 6 + row * 6], 0.8, P)).join(""),
  labelScrews: [at([LABEL.x + 2.5, LABEL.y + 2.5, 0.8]), at([LABEL.x + LABEL.w - 2.5, LABEL.y + LABEL.d - 2.5, 0.8])],
  ruler: slabOf(RULER, 0, 0.4, P, 2),
  rulerTicks: ruler,

  hopper: slabOf(HOPPER, 0, HOPPER_H, P, 6, 1),
  hopperMouth: planOutline(insetPlan(HOPPER, 4), HOPPER_H, P),
  hopperCards: [7, 10].map((inset) => planOutline(insetPlan(HOPPER, inset), HOPPER_H, P)).join(""),
  hopperSlot: sideMatrix([HOPPER.x + HOPPER.w, HOPPER.y + HOPPER.d], HOPPER_H, P, "right"),
  hopperSeam: sideSeam(HOPPER, 10, P),
  hopperScrews: corners(HOPPER, 2).map(([x, y]) => at([x, y, HOPPER_H])),

  column: slabOf(COLUMN, 0, COLUMN_H - CROSS_H, P, 4, 0.8),
  columnFoot: slabOf({ x: 24, y: -84, w: 36, d: 22, r: 3 }, 0, 5, P, 4, 0.6),
  columnFootScrews: corners({ x: 24, y: -84, w: 36, d: 22, r: 3 }, 3).map(([x, y]) => at([x, y, 5])),

  blockL: slabOf(BLOCK_L, 0, 12, P, 3, 0.5),
  blockR: slabOf(BLOCK_R, 0, 12, P, 3, 0.5),
  blockScrews: [BLOCK_L, BLOCK_R].flatMap((b) => [at([b.x + b.w / 2, b.y + 3, 12]), at([b.x + b.w / 2, b.y + b.d - 3, 12])]),
  rodBack: slabOf({ x: ROD_FROM, y: -ROD_Y - 2, w: ROD_TO - ROD_FROM, d: 4, r: 2 }, ROD_Z, ROD_H, P, 6),
  rodFront: slabOf({ x: ROD_FROM, y: ROD_Y - 2, w: ROD_TO - ROD_FROM, d: 4, r: 2 }, ROD_Z, ROD_H, P, 6),

  carriage: slabOf(CARRIAGE, CARRIAGE_Z, CARRIAGE_H, P, 4, 0.6),
  carriageSeam: sideSeam(CARRIAGE, CARRIAGE_Z + 2, P),
  carriageScrews: corners(CARRIAGE, 2.2).map(([x, y]) => at([x, y, CARD_Z])),
  card: slabOf(CARD, CARD_Z, 1.2, P, 3),
  cardText: topMatrix([CARD.x + 3, CARD.y + 12], CARD_Z + 1.2, P, "x"),
  cardRule: lineOnTop([CARD.x + 3, CARD.y + 15.5], [CARD.x + 14, CARD.y + 15.5], CARD_Z + 1.2, P),

  figma: trayArt(TRAY_FIGMA),
  react: trayArt(TRAY_REACT),
  figmaText: sideMatrix([TRAY_FIGMA.x + TRAY_FIGMA.w, TRAY_FIGMA.y + TRAY_FIGMA.d], TRAY_H, P, "right"),
  reactText: sideMatrix([TRAY_REACT.x + TRAY_REACT.w, TRAY_REACT.y + TRAY_REACT.d], TRAY_H, P, "right"),

  collar: cylinder(DIAL_AT[0], DIAL_AT[1], COLLAR_R, 0, COLLAR_H, P, 48, 0.5),
  dialTicks: ticks,
  knob: cylinder(DIAL_AT[0], DIAL_AT[1], KNOB_R, KNOB_Z, KNOB_H, P, 48, 0.6),
  knurl: knurl(DIAL_AT[0], DIAL_AT[1], KNOB_R, KNOB_Z + 2, KNOB_Z + KNOB_H - 1.2, 56, P),
  knobCap: ring(DIAL_AT[0], DIAL_AT[1], KNOB_R - 3, KNOB_TOP, P, 40),
  knobHub: at([DIAL_AT[0], DIAL_AT[1], KNOB_TOP]),

  guides: [-GUIDE_Y, GUIDE_Y].map((y) => cylinder(42, y, 2.4, HEAD_Z + HEAD_H - STROKE, CROSS_Z - (HEAD_Z + HEAD_H - STROKE), P, 20)),
  ram: cylinder(42, 0, 5, HEAD_Z + HEAD_H - STROKE, CROSS_Z - (HEAD_Z + HEAD_H - STROKE), P, 28),
  ramGland: cylinder(42, 0, 8, CROSS_Z - 5, 5, P, 32, 0.4),
  guideCollars: [-GUIDE_Y, GUIDE_Y].map((y) => cylinder(42, y, 4.2, CROSS_Z - 3, 3, P, 24)),

  head: slabOf(HEAD, HEAD_Z, HEAD_H, P, 6, 1),
  headSeam: sideSeam(HEAD, HEAD_Z + 6, P),
  dies: [TRAY_FIGMA, TRAY_REACT].map((tray) => slabOf(insetPlan(buttonIn(tray), -1.5), HEAD_Z - DIE_H, DIE_H, P, 10, 0.4)),
  headScrews: [-48, -20, 20, 48].map((y) => at([HEAD.x + HEAD.w - 3, y, HEAD_Z + HEAD_H])),

  cross: slabOf(CROSS, CROSS_Z, CROSS_H, P, 6, 1),
  crossSeam: sideSeam(CROSS, CROSS_Z + 4, P),
  crossScrews: [-70, -GUIDE_Y, GUIDE_Y, 54].map((y) => at([42, y, CROSS_Z + CROSS_H])),
};

/** The dial pointer as a short line on the knob's top, for a given angle (client side). */
export function pointerPath(angle: number) {
  const sx = Math.sin(angle);
  const sy = -Math.cos(angle);
  const a = at([DIAL_AT[0] + sx * 3, DIAL_AT[1] + sy * 3, KNOB_TOP]);
  const b = at([DIAL_AT[0] + sx * POINTER_R, DIAL_AT[1] + sy * POINTER_R, KNOB_TOP]);
  return `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
}

const origin = at([0, 0, 0]);
const minus = (a: Flat, b: Flat): Flat => [a[0] - b[0], a[1] - b[1]];
/** Screen vectors for one world unit along x and z, for moving groups on the client. */
export const EX = minus(at([1, 0, 0]), origin);
export const EZ = minus(at([0, 0, 1]), origin);
