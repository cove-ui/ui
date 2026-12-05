// Server component: the static art of the token press, in painter's order, passed to the live component.
import * as React from "react";
import { Dots, FaceText, Line, Solid } from "@/components/iso/react/draw";
import { ART } from "./geometry";
import { TokenPressLive } from "./live";

function Tray({ tray, text, transform }: { tray: (typeof ART)["figma"]; text: string; transform: string }) {
  return (
    <g>
      <Solid paths={tray.body} tone="hi" crease="faint" inner={<Line d={tray.seam} tone="faint" />} />
      <Line d={tray.recess} tone="mid" />
      <Dots points={tray.screws} size={0.7} tone="mid" />
      <FaceText transform={transform} size={5.2} tone="hi" >
        <tspan x={9} y={7.4}>
          {text}
        </tspan>
      </FaceText>
      <g className="tp-btn">
        <Solid paths={tray.button} tone="hi" crease="none" />
        <Line d={tray.label} tone="hi" className="tp-btn-label" />
      </g>
    </g>
  );
}

const BACK = (
  <g key="back">
    {ART.feet.map((foot, index) => (
      <Solid key={index} paths={foot} tone="mid" crease="none" />
    ))}
    <Solid paths={ART.base} tone="hi" crease="faint" halo inner={<Line d={ART.baseSeam} tone="faint" />} />
    <Dots points={ART.baseScrews} size={1} tone="mid" />
    <Solid paths={ART.label} tone="mid" crease="none" flat />
    <Line d={ART.labelRules} tone="faint" free />
    <Dots points={ART.labelScrews} size={0.6} tone="mid" />
    <Solid paths={ART.ruler} tone="lo" crease="none" flat />
    <Line d={ART.rulerTicks.minor} tone="lo" />
    <Line d={ART.rulerTicks.major} tone="mid" />

    <Solid paths={ART.hopper} tone="hi" inner={<Line d={ART.hopperSeam} tone="faint" />} />
    <Line d={ART.hopperMouth} tone="mid" />
    <Line d={ART.hopperCards} tone="faint" />
    <Dots points={ART.hopperScrews} size={0.7} tone="mid" />
    <g transform={ART.hopperSlot}>
      <rect className="iso-line" data-tone="mid" x={14} y={16} width={32} height={4} rx={2} />
    </g>

    <Solid paths={ART.columnFoot} tone="mid" crease="faint" />
    <Dots points={ART.columnFootScrews} size={0.8} tone="mid" />
    <Solid paths={ART.column} tone="hi" />

    <Tray tray={ART.figma} text="FIGMA" transform={ART.figmaText} />

    <Solid paths={ART.blockL} tone="hi" />
    <Solid paths={ART.rodBack} tone="mid" crease="none" />
    <Solid paths={ART.rodFront} tone="mid" crease="none" />
    <Solid paths={ART.blockR} tone="hi" />
    <Dots points={ART.blockScrews} size={0.7} tone="mid" />
  </g>
);

const CARRIAGE = (
  <g key="carriage">
    <Solid paths={ART.carriage} tone="hi" inner={<Line d={ART.carriageSeam} tone="faint" />} />
    <Dots points={ART.carriageScrews} size={0.7} tone="mid" />
    <Solid paths={ART.card} tone="hi" crease="faint" />
    <FaceText transform={ART.cardText} size={3.1} tone="hi">
      tokens.json
    </FaceText>
    <Line d={ART.cardRule} tone="faint" free />
  </g>
);

const MIDDLE = (
  <g key="middle">
    <Tray tray={ART.react} text="REACT" transform={ART.reactText} />
    <Solid paths={ART.collar} tone="mid" crease="faint" />
    <Line d={ART.dialTicks.major} tone="hi" />
    <Solid paths={ART.knob} tone="hi" crease="none" inner={<Line d={ART.knurl} tone="faint" />} />
    <Line d={ART.knobCap} tone="faint" />
  </g>
);

const UPPER = (
  <g key="upper">
    {ART.guides.map((guide, index) => (
      <Solid key={index} paths={guide} tone="mid" crease="none" />
    ))}
    <Solid paths={ART.ram} tone="hi" crease="none" />
  </g>
);

const HEAD = (
  <g key="head">
    {ART.dies.map((die, index) => (
      <Solid key={index} paths={die} tone="mid" crease="none" />
    ))}
    <Solid paths={ART.head} tone="hi" inner={<Line d={ART.headSeam} tone="faint" />} />
    <Dots points={ART.headScrews} size={0.8} tone="mid" />
  </g>
);

const CROSS = (
  <g key="cross">
    {ART.guideCollars.map((collar, index) => (
      <Solid key={index} paths={collar} tone="mid" crease="none" />
    ))}
    <Solid paths={ART.ramGland} tone="mid" crease="none" />
    <Solid paths={ART.cross} tone="hi" inner={<Line d={ART.crossSeam} tone="faint" />} />
    <Dots points={ART.crossScrews} size={0.9} tone="mid" />
  </g>
);

export function TokenPressArt() {
  return <TokenPressLive back={BACK} carriage={CARRIAGE} middle={MIDDLE} upper={UPPER} head={HEAD} cross={CROSS} />;
}
