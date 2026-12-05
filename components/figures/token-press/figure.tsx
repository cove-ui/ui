import { Plate } from "../plate";
import { TokenPressArt } from "./art";
import { readoutOf } from "./model";
import "./token-press.css";

export function TokenPressFigure() {
  return (
    <Plate fig="Fig 1" title="Token press" hint="Turn the dial" readout={readoutOf("soft")} className="cove-anatomy tp-plate">
      <TokenPressArt />
    </Plate>
  );
}
