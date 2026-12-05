import { Plate } from "../plate";
import { InstallPad } from "./pad";
import "./install-pad.css";

export function InstallPadFigure() {
  return (
    <Plate fig="Fig 2" title="Install pad" hint="Press a key" readout="1 queued · key b" className="ip-plate">
      <InstallPad />
    </Plate>
  );
}
