"use client";

import * as React from "react";
import { useReadout } from "@/components/iso/react/live";
import { kernel } from "./kernel";

// Fig 2, the install pad. Built with the iso-figure method: boxes plus flat detail on face planes.

const W = 420;
const H = 336;
const { TOP, FRONT, SIDE } = kernel(186, 86);

type Box = { x: number; y: number; z: number; w: number; d: number; h: number; r?: number };

function BoxFaces({ x, y, z, w, d, h, r = 0, className }: Box & { className?: string }) {
  const side = Math.min(r, h / 4);
  return (
    <g className={className}>
      <g transform={SIDE(x + w, y + d, z + h)}>
        <rect className="ip-face ip-side" width={d} height={h} rx={side} />
      </g>
      <g transform={FRONT(x, y + d, z + h)}>
        <rect className="ip-face ip-front" width={w} height={h} rx={side} />
      </g>
      <g transform={TOP(x, y, z + h)}>
        <rect className="ip-face ip-top" width={w} height={d} rx={r} />
      </g>
    </g>
  );
}

// World layout
const BASE: Box = { x: 0, y: 0, z: 0, w: 252, d: 196, h: 14, r: 10 };
const HOUSING: Box = { x: 12, y: 10, z: 14, w: 228, d: 44, h: 62, r: 6 };
const SCREEN = { x: 10, y: 8, w: 208, h: 46 };
const KEY_X = 14;
const KEY_Y = 66;
const COL = 51;
const ROW = 36;
const GAP = 6;
const KEY_H = 10;

interface Key {
  id: string;
  cap: string;
  /** keyboard key that presses it */
  shortcut: string;
  /** shown in the readout */
  name: string;
  item?: string;
  col: number;
  row: number;
  span?: number;
}

const KEYS: Key[] = [
  { id: "btn", cap: "BTN", shortcut: "b", name: "b", item: "button", col: 0, row: 0 },
  { id: "input", cap: "INPUT", shortcut: "i", name: "i", item: "input", col: 1, row: 0 },
  { id: "check", cap: "CHECK", shortcut: "c", name: "c", item: "checkbox", col: 2, row: 0 },
  { id: "switch", cap: "SWITCH", shortcut: "s", name: "s", item: "switch", col: 3, row: 0 },
  { id: "badge", cap: "BADGE", shortcut: "g", name: "g", item: "badge", col: 0, row: 1 },
  { id: "theme", cap: "THEME", shortcut: "t", name: "t", item: "theme", col: 1, row: 1 },
  { id: "del", cap: "DEL", shortcut: "Backspace", name: "del", col: 2, row: 1 },
  { id: "clr", cap: "CLR", shortcut: "Escape", name: "esc", col: 3, row: 1 },
  { id: "add", cap: "ADD", shortcut: "Enter", name: "enter", col: 0, row: 2, span: 4 },
];

const keyBox = (key: Key): Box => ({
  x: KEY_X + key.col * (COL + GAP),
  y: KEY_Y + key.row * (ROW + GAP),
  z: BASE.h,
  w: (key.span ?? 1) * COL + ((key.span ?? 1) - 1) * GAP,
  d: ROW,
  h: KEY_H,
  r: 6,
});

const CHARS = 41;
const LINE = 9.6;
const ADVANCE = 0.6 * 7.2;

function wrap(words: string[]) {
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > CHARS && line) {
      lines.push(line);
      line = `  ${word}`;
    } else line = next;
  }
  lines.push(line);
  return lines;
}

interface State {
  queue: string[];
  history: string[];
  running: boolean;
  last: string;
  pressed: string | null;
}

const INITIAL: State = { queue: ["button"], history: [], running: false, last: "b", pressed: null };

export function InstallPad() {
  const [state, setState] = React.useState<State>(INITIAL);
  const { anchor, say } = useReadout<SVGSVGElement>();
  const timers = React.useRef<ReturnType<typeof setTimeout>[]>([]);
  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const readout = state.running ? `running · key ${state.last}` : `${state.queue.length} queued · key ${state.last}`;
  React.useEffect(() => say(readout), [readout, say]);

  const current = React.useRef(state);
  current.current = state;

  const press = React.useCallback((key: Key) => {
    const s = current.current;
    if (s.running) return;
    const next: State = { ...s, last: key.name, pressed: key.id };
    if (key.item) {
      if (!s.queue.includes(key.item)) next.queue = [...s.queue, key.item];
    } else if (key.id === "del") next.queue = s.queue.slice(0, -1);
    else if (key.id === "clr") next.queue = [];
    else if (key.id === "add" && s.queue.length) {
      next.running = true;
      const command = wrap(["npx", "shadcn", "add", ...s.queue.map((item) => `@cove/${item}`)]);
      const done =
        s.queue.length === 1 ? `✓ ${s.queue[0]} added` : s.queue.length === 2 ? `✓ ${s.queue[0]}, ${s.queue[1]} added` : `✓ ${s.queue.length} components added`;
      const ran = [...s.history, ...command.map((line, i) => (i === 0 ? `> ${line}` : line))];
      next.history = [...ran, `  resolving ${s.queue.length} item${s.queue.length === 1 ? "" : "s"}`];
      timers.current.push(setTimeout(() => setState((t) => ({ ...t, running: false, queue: [], history: [...ran, done].slice(-12) })), 520));
    }
    current.current = next;
    setState(next);
    timers.current.push(setTimeout(() => setState((t) => (t.pressed === key.id ? { ...t, pressed: null } : t)), 120));
  }, []);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const wanted = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    const key = KEYS.find((k) => k.shortcut === wanted);
    if (!key) return;
    event.preventDefault();
    press(key);
  };

  const onClick = (event: React.MouseEvent) => {
    const target = (event.target as Element).closest<SVGGElement>("[data-key]");
    const key = KEYS.find((k) => k.id === target?.dataset.key);
    if (key) press(key);
  };

  const prompt = wrap(["npx", "shadcn", "add", ...state.queue.map((item) => `@cove/${item}`)]).map((line, i) => (i === 0 ? `> ${line}` : line));
  const lines = [...state.history, ...(state.running ? [] : prompt)].slice(-4);
  const cursorLine = lines.length - 1;
  const cursorX = 8 + (lines[cursorLine]?.length ?? 0) * ADVANCE + 1.5;

  return (
    <svg
      ref={anchor}
      className="ip-svg"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      tabIndex={0}
      aria-label="Install pad. A macro pad whose keys queue Cove components into an install command on its screen. Press B for button, I for input, C for checkbox, S for switch, G for badge, T for theme, Backspace to remove the last item, Escape to clear, and Enter to add. You can also click the keys."
      onKeyDown={onKeyDown}
      onClick={onClick}
      data-running={state.running ? "" : undefined}
    >
      <defs>
        <clipPath id="ip-glass">
          <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} rx={5} />
        </clipPath>
      </defs>

      {/* soft shadow under the pad */}
      <g transform={TOP(8, 8, 0)}>
        <rect className="ip-shadow" width={BASE.w} height={BASE.d} rx={14} />
      </g>

      <BoxFaces {...BASE} />
      {/* engraved mark and screws on the base front */}
      <g transform={FRONT(BASE.x, BASE.y + BASE.d, BASE.h)}>
        <text className="ip-engrave" x={BASE.w - 12} y={9.6} textAnchor="end">
          cove · pad 01
        </text>
        <line className="ip-detail" x1={10} y1={4} x2={10} y2={10} />
      </g>
      <g transform={TOP(0, 0, BASE.h)}>
        {[
          [6, 6],
          [BASE.w - 6, 6],
          [6, BASE.d - 6],
          [BASE.w - 6, BASE.d - 6],
        ].map(([cx, cy], i) => (
          <circle key={i} className="ip-screw" cx={cx} cy={cy} r={1.6} />
        ))}
      </g>

      <BoxFaces {...HOUSING} />
      {/* vents and status light on the housing top */}
      <g transform={TOP(HOUSING.x, HOUSING.y, HOUSING.z + HOUSING.h)}>
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={i} className="ip-detail" x={14 + i * 9} y={12} width={4} height={20} rx={2} />
        ))}
        <circle className="ip-led" cx={HOUSING.w - 16} cy={HOUSING.d / 2} r={3.2} />
        <circle className="ip-detail" cx={HOUSING.w - 16} cy={HOUSING.d / 2} r={5.4} />
      </g>
      {/* the screen on the housing's front face */}
      <g transform={FRONT(HOUSING.x, HOUSING.y + HOUSING.d, HOUSING.z + HOUSING.h)}>
        <rect className="ip-bezel" x={SCREEN.x - 3} y={SCREEN.y - 3} width={SCREEN.w + 6} height={SCREEN.h + 6} rx={7} />
        <rect className="ip-glass" x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} rx={5} />
        <g clipPath="url(#ip-glass)">
          <g transform={`translate(${SCREEN.x} ${SCREEN.y + 4})`}>
            {lines.map((line, i) => (
              <text key={`${state.history.length}-${i}`} className={line.startsWith("✓") ? "ip-screen ip-ok" : "ip-screen"} x={8} y={8 + i * LINE} xmlSpace="preserve">
                {line}
              </text>
            ))}
            {state.running ? null : <rect className="ip-cursor" x={cursorX} y={1.4 + cursorLine * LINE} width={4} height={8} />}
          </g>
        </g>
        {[4, 224].map((x) => (
          <circle key={x} className="ip-screw" cx={x} cy={HOUSING.h - 5} r={1.4} />
        ))}
      </g>

      {/* keys, painted back to front: rows by y, then columns by x */}
      {KEYS.map((key) => {
        const box = keyBox(key);
        return (
          <g key={key.id} className={state.pressed === key.id ? "ip-key ip-down" : "ip-key"} data-key={key.id}>
            <BoxFaces {...box} />
            <g transform={TOP(box.x, box.y, box.z + box.h)}>
              <rect className="ip-detail" x={3} y={3} width={box.w - 6} height={box.d - 6} rx={4} />
              <text className="ip-cap" x={box.w / 2} y={box.d / 2 + 3.2} textAnchor="middle">
                {key.cap}
              </text>
              {key.id === "add" ? <path className="ip-detail" d={`M${box.w / 2 + 18} ${box.d / 2 - 1}h10v-5`} /> : null}
            </g>
          </g>
        );
      })}
    </svg>
  );
}
