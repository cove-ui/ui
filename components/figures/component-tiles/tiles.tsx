// Fig 3, component tiles. CSS-only isometric from the isometric-design skill
// (https://github.com/sickn33/agentic-awesome-skills, MIT): a rotateX(60deg) rotateZ(-45deg) block
// of live DOM tiles with skewed pseudo-element sides and hard shadows.
// Each built tile carries the real Cove component on its top face.
import * as React from "react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Plate } from "../plate";
import "./tiles.css";

interface Tile {
  id: string;
  /** grid cell in the block; the back corner (row 0, col 2) stays empty */
  row: number;
  col: number;
  name: string;
  href?: string;
  soon?: string;
  ember?: boolean;
  demo?: React.ReactNode;
}

const TILES: Tile[] = [
  { id: "button", row: 2, col: 0, name: "Button", href: "/docs/components/button", ember: true, demo: <Button tabIndex={-1}>Save</Button> },
  { id: "input", row: 1, col: 0, name: "Input", href: "/docs/components/input", demo: <Input tabIndex={-1} readOnly defaultValue="ada@cove.dev" aria-label="Example input" /> },
  { id: "checkbox", row: 2, col: 1, name: "Checkbox", href: "/docs/components/checkbox", demo: <Checkbox tabIndex={-1} defaultChecked aria-label="Example checkbox" /> },
  { id: "switch", row: 0, col: 0, name: "Switch", href: "/docs/components/switch", demo: <Switch tabIndex={-1} defaultChecked aria-label="Example switch" /> },
  { id: "badge", row: 2, col: 2, name: "Badge", href: "/docs/components/badge", demo: <Badge tone="success" dot>Active</Badge> },
  { id: "forms", row: 1, col: 1, name: "Forms", soon: "Select, Textarea, Radio, Label" },
  { id: "navigation", row: 0, col: 1, name: "Navigation and display", soon: "Tabs, Avatar, Card, Progress, Tooltip" },
  { id: "overlays", row: 1, col: 2, name: "Overlays", soon: "Dropdown menu, Dialog, Toast" },
];

function TileFace({ tile }: { tile: Tile }) {
  return (
    <>
      <div className="ct-demo" aria-hidden="true" inert>
        {tile.demo}
      </div>
      <span className="ct-name">{tile.name}</span>
      {tile.soon ? <span className="ct-soon">Soon</span> : null}
    </>
  );
}

// Painted back to front: the front corner of the block is row 2, col 0.
const PAINTED = [...TILES].sort((a, b) => a.row - a.col - (b.row - b.col) || a.row - b.row);
// Reading order for the flat mobile grid and assistive tech: built first, then the roadmap.
const ORDER = TILES.map((tile) => tile.id);

export function ComponentTiles() {
  return (
    <Plate fig="Fig 3" title="Component tiles" hint="Open a tile" readout="5 built · 3 batches next" className="ct-plate">
      <div className="ct-scene">
        <ul className="ct-block" aria-label="Cove components: five built, three batches on the roadmap">
          {PAINTED.map((tile) => (
            <li
              key={tile.id}
              style={{ "--row": tile.row + 1, "--col": tile.col + 1, "--order": ORDER.indexOf(tile.id) } as React.CSSProperties}
              className={tile.soon ? "ct-tile ct-flat" : tile.ember ? "ct-tile ct-tall ct-ember" : "ct-tile ct-tall"}>
              {tile.href ? (
                <Link href={tile.href} className="ct-link" aria-label={`${tile.name}, open the docs`}>
                  <TileFace tile={tile} />
                </Link>
              ) : (
                <div className="ct-link" aria-label={`${tile.name}: coming soon. ${tile.soon}`} role="group">
                  <TileFace tile={tile} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Plate>
  );
}
