// Fig 4, the studio cutaway. Made with the isometric-ops method (https://github.com/0xDarkMatter/claude-mods, MIT):
// true isometric at 30 degrees, three-tone plane shading with one light direction for the whole scene
// (light from the left wall: top lightest, y faces mid, x faces dark), and long soft tinted shadows
// cast along the plane angles. Faces are placed with the plane matrix() recipes from projection-math.md.
import * as React from "react";
import { Plate } from "../plate";
import "./studio.css";

const W = 420;
const H = 400;
const OX = 193;
const OY = 182;
const C = 0.86603; // cos 30
const S = 0.5; // sin 30

const px = (x: number, y: number, z: number): [number, number] => [(x - y) * C + OX, (x + y) * S - z + OY];
const r3 = (n: number) => Math.round(n * 1000) / 1000;
const at = (x: number, y: number, z: number) => px(x, y, z).map(r3).join(" ");

/** Top plane (z = const): local x along world x, local y along world y. */
const TOP = (x: number, y: number, z: number) => `matrix(${C} ${S} ${-C} ${S} ${at(x, y, z)})`;
/** Left plane (y = const, faces lower-left): local x along world x, local y down. */
const LEFT = (x: number, y: number, z: number) => `matrix(${C} ${S} 0 1 ${at(x, y, z)})`;
/** Right plane (x = const, faces lower-right): local x along world -y, local y down. */
const RIGHT = (x: number, y: number, z: number) => `matrix(${C} ${-S} 0 1 ${at(x, y, z)})`;

type B = { x: number; y: number; z: number; w: number; d: number; h: number };

/** A box as its three visible planes, three tones. */
function Box({ x, y, z, w, d, h, className, r = 0 }: B & { className?: string; r?: number }) {
  return (
    <g className={className ? `st-box ${className}` : "st-box"}>
      <g transform={RIGHT(x + w, y + d, z + h)}>
        <rect className="st-right" width={d} height={h} rx={Math.min(r, h / 4)} />
      </g>
      <g transform={LEFT(x, y + d, z + h)}>
        <rect className="st-left" width={w} height={h} rx={Math.min(r, h / 4)} />
      </g>
      <g transform={TOP(x, y, z + h)}>
        <rect className="st-top" width={w} height={d} rx={r} />
      </g>
    </g>
  );
}

/** A long soft shadow on the floor, cast along +x (away from the light on the left wall). */
function Shadow({ x, y, w, d, h, z = 0 }: { x: number; y: number; w: number; d: number; h: number; z?: number }) {
  const reach = h * 0.55;
  const pts = [
    [x, y],
    [x + w + reach, y],
    [x + w + reach, y + d],
    [x, y + d],
  ]
    .map(([a, b]) => at(a!, b!, z))
    .join(" ");
  return <polygon className="st-shadow" points={pts} />;
}

const DESK_Z = 46;
const DESK_T = 4;
const DESK_TOP = DESK_Z + DESK_T;
const MON_Y = 26;

function Monitor({ x, children }: { x: number; children: React.ReactNode }) {
  const w = 58;
  const h = 40;
  const z = 60;
  return (
    <g>
      <Box x={x + w / 2 - 10} y={MON_Y - 2} z={DESK_TOP} w={20} d={16} h={2} r={2} />
      <Box x={x + w / 2 - 2.5} y={MON_Y - 4} z={DESK_TOP + 2} w={5} d={4} h={z - DESK_TOP} />
      <Box x={x} y={MON_Y} z={z} w={w} d={4} h={h} r={2} />
      <g transform={LEFT(x, MON_Y + 4, z + h)}>
        <rect className="st-bezel" x={2} y={2} width={w - 4} height={h - 4} rx={2} />
        <g transform="translate(3.5 3.5)">{children}</g>
      </g>
    </g>
  );
}

export function StudioFigure() {
  return (
    <Plate fig="Fig 4" title="The studio" hint="Figma and code" readout="1 source · 2 outputs · in sync" className="st-plate">
      <svg
        className="st-svg"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="A studio cut away to show the inside. On a desk, the left monitor shows a design canvas with a button and its variant panel, and the right monitor shows the same button in code. A paper strip carrying a tokens.json card runs between them. A wall shelf holds five component boxes, and a plant sits in the corner."
      >
        <defs>
          <filter id="st-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.4" />
          </filter>
        </defs>

        {/* floor slab and rug */}
        <Box x={0} y={0} z={-8} w={220} d={180} h={8} />
        <g transform={TOP(0, 0, 0)}>
          {[40, 80, 120, 160, 200].map((x) => (
            <line key={x} className="st-seam" x1={x} y1={0} x2={x} y2={180} />
          ))}
          <rect className="st-rug" x={70} y={82} width={104} height={70} rx={6} />
          <rect className="st-rug-line" x={76} y={88} width={92} height={58} rx={3} />
        </g>

        {/* walls, cut away along their tops */}
        <Box x={-8} y={-8} z={-8} w={8} d={188} h={158} />
        <Box x={0} y={-8} z={-8} w={220} d={8} h={158} />
        {/* window on the back wall */}
        <g transform={LEFT(128, 0, 140)}>
          <rect className="st-window" x={0} y={0} width={70} height={46} rx={3} />
          <line className="st-ink-soft" x1={35} y1={0} x2={35} y2={46} />
          <line className="st-ink-soft" x1={0} y1={23} x2={70} y2={23} />
        </g>
        {/* pinned sketch on the side wall */}
        <g transform={RIGHT(0, 176, 132)}>
          <rect className="st-paper" x={4} y={0} width={34} height={26} rx={1.5} />
          <rect className="st-ink-soft" x={9} y={5} width={12} height={8} rx={2.5} />
          <line className="st-ink-soft" x1={9} y1={18} x2={32} y2={18} />
          <line className="st-ink-soft" x1={9} y1={21.5} x2={26} y2={21.5} />
        </g>

        {/* wall shelf with five component boxes */}
        <Box x={0} y={60} z={104} w={20} d={96} h={4} />
        {[0, 1, 2, 3, 4].map((i) => (
          <Box key={i} x={3} y={66 + i * 18} z={108} w={14} d={14} h={i % 2 ? 12 : 15} r={1} />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={RIGHT(17, 80 + i * 18, 108 + (i % 2 ? 12 : 15))}>
            <line className="st-ink-soft" x1={4} y1={5} x2={10} y2={5} />
          </g>
        ))}
        <Box x={0} y={68} z={88} w={14} d={4} h={16} />
        <Box x={0} y={140} z={88} w={14} d={4} h={16} />

        {/* plant in the corner */}
        <Shadow x={12} y={10} w={20} d={20} h={26} />
        <Box x={12} y={10} z={0} w={20} d={20} h={22} r={2} />
        <g className="st-leaves">
          {[
            [-58, 15],
            [-30, 21],
            [-4, 25],
            [24, 20],
            [52, 14],
          ].map(([angle, length], i) => {
            const [cx, cy] = px(22, 20, 22);
            return <ellipse key={i} className="st-leaf" cx={cx} cy={cy - length! / 2 - 1} rx={length! * 0.22} ry={length! / 2} transform={`rotate(${angle} ${cx} ${cy})`} />;
          })}
        </g>

        {/* desk: shadow, back legs, top, front legs */}
        <Shadow x={40} y={16} w={146} d={50} h={46} />
        <Box x={44} y={18} z={0} w={5} d={5} h={DESK_Z} />
        <Box x={176} y={18} z={0} w={5} d={5} h={DESK_Z} />
        <Box x={40} y={14} z={DESK_Z} w={146} d={52} h={DESK_T} r={2} />
        <Box x={44} y={57} z={0} w={5} d={5} h={DESK_Z} />
        <Box x={176} y={57} z={0} w={5} d={5} h={DESK_Z} />
        <Box x={60} y={20} z={DESK_Z - 12} w={110} d={3} h={12} />

        {/* left monitor: a design canvas with a button component and its variant panel */}
        <Monitor x={52}>
          <rect className="st-canvas" width={51} height={33} rx={1} />
          <rect className="st-frame" x={3} y={4} width={30} height={25} rx={1} />
          <rect className="st-live-fill" x={8} y={13} width={20} height={7} rx={2.5} />
          <line className="st-on-live" x1={13} y1={16.5} x2={23} y2={16.5} />
          <rect className="st-live-line" x={6.5} y={11.5} width={23} height={10} rx={1} />
          <line className="st-panel" x1={36} y1={0} x2={36} y2={33} />
          {[5, 10, 15, 20, 25].map((y, i) => (
            <line key={y} className={i === 2 ? "st-live-stroke" : "st-ink-soft"} x1={39} y1={y} x2={i === 2 ? 48 : 46} y2={y} />
          ))}
        </Monitor>

        {/* right monitor: the same button in code */}
        <Monitor x={118}>
          <rect className="st-code-bg" width={51} height={33} rx={1} />
          <text className="st-code" x={3} y={8}>
            {"<Button"}
          </text>
          <text className="st-code" x={6} y={15}>
            variant=<tspan className="st-code-live">&quot;soft&quot;</tspan>
          </text>
          <text className="st-code" x={3} y={22}>
            {">Save</Button>"}
          </text>
          <line className="st-ink-soft" x1={3} y1={28} x2={30} y2={28} />
        </Monitor>

        {/* paper strip carrying the tokens.json card between the monitors */}
        <g transform={TOP(0, 0, DESK_TOP + 0.2)}>
          <path className="st-strip" d="M78 44 C 96 40, 104 52, 124 47 S 152 40, 160 44 L 160 50 C 150 47, 136 54, 124 53 S 98 46, 78 50 Z" />
          <rect className="st-card" x={108} y={40} width={30} height={18} rx={2} />
          <text className="st-card-text" x={111} y={51}>
            tokens.json
          </text>
        </g>
        {/* mug and pencils on the desk */}
        <Box x={168} y={44} z={DESK_TOP} w={8} d={8} h={9} r={2} />
        <Box x={52} y={50} z={DESK_TOP} w={18} d={10} h={1.5} r={1} />

        {/* chair in front of the desk */}
        <Shadow x={98} y={86} w={30} d={28} h={40} />
        <Box x={110} y={96} z={0} w={6} d={6} h={26} />
        <Box x={98} y={86} z={26} w={30} d={28} h={5} r={3} />
        <Box x={98} y={110} z={31} w={30} d={4} h={26} r={3} />
      </svg>
    </Plate>
  );
}
