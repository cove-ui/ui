import * as React from "react";

/** The plate every figure sits in: Fig n top left, title top right, hint bottom left, live readout bottom right. */
export function Plate({
  fig,
  title,
  hint,
  readout,
  className,
  children,
}: {
  fig: string;
  title: string;
  hint?: React.ReactNode;
  readout?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <figure className={className ? `cove-plate iso-plate ${className}` : "cove-plate iso-plate"}>
      <div aria-hidden="true">
        <span className="cove-plate-corner" data-corner="fig">
          {fig}
        </span>
        <span className="cove-plate-corner" data-corner="title">
          {title}
        </span>
        {hint ? (
          <span className="cove-plate-corner" data-corner="hint">
            {hint}
          </span>
        ) : null}
      </div>
      <span className="cove-plate-corner" data-corner="readout" data-readout="" aria-live="polite">
        {readout}
      </span>
      {children}
    </figure>
  );
}
