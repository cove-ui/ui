// The iso-figure projection kernel (https://github.com/MrBongoC/ai-iso-skill, MIT), typed.
// Every detail is a flat 2D shape put on a face plane with one SVG matrix().
// Axes: +x runs down-right, +y runs down-left, +z is up.

const C = Math.cos(Math.PI / 6);
const S = Math.sin(Math.PI / 6);

export type V3 = [number, number, number];

export function kernel(OX: number, OY: number) {
  const P = (x: number, y: number, z: number): [number, number] => [(x - y) * C + OX, (x + y) * S - z + OY];
  const D = (x: number, y: number, z: number): [number, number] => [(x - y) * C, (x + y) * S - z];
  const r = (n: number) => Math.round(n * 1000) / 1000;
  const plane = (O: V3, U: V3, V: V3) => {
    const o = P(...O);
    const u = D(...U);
    const v = D(...V);
    return `matrix(${r(u[0])} ${r(u[1])} ${r(v[0])} ${r(v[1])} ${r(o[0])} ${r(o[1])})`;
  };
  /** z = const, origin at the face's back corner */
  const TOP = (x: number, y: number, z: number) => plane([x, y, z], [1, 0, 0], [0, 1, 0]);
  /** y = const (faces lower-left); pass its top-left corner */
  const FRONT = (x: number, y: number, z: number) => plane([x, y, z], [1, 0, 0], [0, 0, -1]);
  /** x = const (faces lower-right); pass its top-left corner */
  const SIDE = (x: number, y: number, z: number) => plane([x, y, z], [0, -1, 0], [0, 0, -1]);
  return { P, D, plane, TOP, FRONT, SIDE };
}
