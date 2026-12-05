"use client";

import * as React from "react";
import { follow, useInView, useLoop, useReadout, useStillness } from "@/components/iso/react/live";
import { EX, EZ, HEIGHT, STROKE, TRAVEL, WIDTH, pointerPath } from "./geometry";
import { VARIANTS, dialAngle, readoutOf } from "./model";

// One stamp cycle, in seconds: carriage out, head down, stamp, head up, carriage home.
const OUT = 0.55;
const DOWN = 0.28;
const DWELL = 0.08;
const UP = 0.3;
const BACK = 0.55;
const CYCLE = OUT + DOWN + DWELL + UP + BACK;
const IDLE_AFTER = 4; // seconds without input before the idle tour runs
const IDLE_EVERY = 3.2;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const ease = (t: number) => {
  const u = clamp(t, 0, 1);
  return u * u * (3 - 2 * u);
};
const fine = (n: number) => Math.round(n * 100) / 100;
const shift = (x: number, z: number) => `translate(${fine(EX[0] * x + EZ[0] * z)} ${fine(EX[1] * x + EZ[1] * z)})`;

function poseAt(t: number) {
  if (t < OUT) return { carriage: ease(t / OUT), head: 0 };
  if (t < OUT + DOWN) return { carriage: 1, head: ease((t - OUT) / DOWN) };
  if (t < OUT + DOWN + DWELL) return { carriage: 1, head: 1 };
  if (t < OUT + DOWN + DWELL + UP) return { carriage: 1, head: 1 - ease((t - OUT - DOWN - DWELL) / UP) };
  return { carriage: 1 - ease((t - OUT - DOWN - DWELL - UP) / BACK), head: 0 };
}
const STAMP_AT = OUT + DOWN;

interface Props {
  back: React.ReactNode;
  carriage: React.ReactNode;
  middle: React.ReactNode;
  upper: React.ReactNode;
  head: React.ReactNode;
  cross: React.ReactNode;
}

export function TokenPressLive({ back, carriage, middle, upper, head, cross }: Props) {
  const stage = React.useRef<HTMLDivElement>(null);
  const svg = React.useRef<SVGSVGElement>(null);
  const carriageRef = React.useRef<SVGGElement>(null);
  const headRef = React.useRef<SVGGElement>(null);
  const pointerRef = React.useRef<SVGPathElement>(null);
  const { anchor, say } = useReadout<SVGSVGElement>();
  const inView = useInView(stage);
  const still = useStillness();

  const state = React.useRef({
    target: 2, // soft, the variant the server renders
    shown: 2,
    dial: dialAngle(2),
    cycle: -1, // time into the current stamp cycle, -1 when idle
    stamped: false,
    quiet: IDLE_AFTER, // time since the last input
    idle: 0,
    touched: false,
  });

  const show = React.useCallback(
    (index: number) => {
      const s = state.current;
      s.shown = index;
      svg.current?.setAttribute("data-variant", VARIANTS[index]!);
      say(readoutOf(VARIANTS[index]!));
    },
    [say],
  );

  const kick = useLoop((dt, calm) => {
    const s = state.current;
    if (calm) {
      s.dial = dialAngle(s.target);
      pointerRef.current?.setAttribute("d", pointerPath(s.dial));
      if (s.shown !== s.target) show(s.target);
      carriageRef.current?.removeAttribute("transform");
      headRef.current?.removeAttribute("transform");
      return false;
    }
    s.quiet += dt;
    // idle tour: step through the variants when nobody is touching it
    if (s.quiet > IDLE_AFTER && s.cycle < 0) {
      s.idle += dt;
      if (s.idle > IDLE_EVERY) {
        s.idle = 0;
        s.target = (s.target + 1) % VARIANTS.length;
      }
    }
    // dial follows its detent
    const goal = dialAngle(s.target);
    s.dial = follow(s.dial, goal, dt, 0.12);
    pointerRef.current?.setAttribute("d", pointerPath(s.dial));
    // start a stamp whenever the dial asks for a variant the trays don't show
    if (s.cycle < 0 && s.target !== s.shown) {
      s.cycle = 0;
      s.stamped = false;
    }
    if (s.cycle >= 0) {
      s.cycle += dt;
      if (!s.stamped && s.cycle >= STAMP_AT) {
        s.stamped = true;
        show(s.target);
      }
      if (s.cycle >= CYCLE) s.cycle = -1;
      const pose = poseAt(Math.max(0, s.cycle < 0 ? CYCLE : s.cycle));
      carriageRef.current?.setAttribute("transform", shift(pose.carriage * TRAVEL, 0));
      headRef.current?.setAttribute("transform", shift(0, -pose.head * STROKE));
    }
    return true;
  }, inView);

  React.useEffect(() => {
    if (still) kick();
  }, [still, kick]);

  const choose = React.useCallback(
    (index: number) => {
      const s = state.current;
      s.target = (index + VARIANTS.length) % VARIANTS.length;
      s.quiet = 0;
      s.idle = 0;
      kick();
    },
    [kick],
  );

  const onKeyDown = (event: React.KeyboardEvent) => {
    const s = state.current;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") choose(s.target + 1);
    else if (event.key === "ArrowLeft" || event.key === "ArrowDown") choose(s.target - 1);
    else if (event.key === "Home") choose(0);
    else if (event.key === "End") choose(VARIANTS.length - 1);
    else return;
    event.preventDefault();
  };

  const onPointerMove = (event: React.PointerEvent<SVGSVGElement>) => {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const share = clamp((event.clientX - box.left) / box.width, 0, 0.9999);
    const index = Math.floor(share * VARIANTS.length);
    if (index !== state.current.target) choose(index);
    else state.current.quiet = 0;
  };

  const onClick = () => choose(state.current.target + 1);

  return (
    <div ref={stage} className="tp-stage">
      <svg
        ref={(node) => {
          svg.current = node;
          anchor.current = node;
        }}
        className="iso-svg tp-svg"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        tabIndex={0}
        aria-label="Token press. A card labelled tokens.json rides a carriage under a press head, which stamps the same button into two trays, Figma and React. Use the left and right arrow keys, or move the pointer across the figure, to turn the dial and switch the button variant."
        data-variant="soft"
        onKeyDown={onKeyDown}
        onPointerMove={onPointerMove}
        onClick={onClick}
      >
        {back}
        <g ref={carriageRef}>{carriage}</g>
        {middle}
        <path ref={pointerRef} className="iso-line tp-pointer" data-tone="hi" d={pointerPath(dialAngle(2))} />
        {upper}
        <g ref={headRef}>{head}</g>
        {cross}
      </svg>
    </div>
  );
}

