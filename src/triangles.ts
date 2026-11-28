import { drawLine, interpolate, type Point } from "./lines";

type PutPixel = (x: number, y: number) => void;

export function drawWireframeTriangle(
  a: Point,
  b: Point,
  c: Point,
  putPixel: PutPixel,
): void {
  drawLine(a, b, putPixel);
  drawLine(b, c, putPixel);
  drawLine(c, a, putPixel);
}

export function drawFilledTriangle(
  a: Point,
  b: Point,
  c: Point,
  putPixel: PutPixel,
): void {
  const [bottom, middle, top] = [a, b, c].sort((p, q) => p.y - q.y);

  if (bottom.y === top.y) {
    const left = Math.min(a.x, b.x, c.x);
    const right = Math.max(a.x, b.x, c.x);
    drawLine({ x: left, y: bottom.y }, { x: right, y: bottom.y }, putPixel);
    return;
  }

  // Sample each edge at every integer y it crosses.
  const longEdge = interpolate(bottom.y, bottom.x, top.y, top.x);
  const lowerEdge = interpolate(bottom.y, bottom.x, middle.y, middle.x);
  const upperEdge = interpolate(middle.y, middle.x, top.y, top.x);

  // Keep one sample at middle.y. For a flat top, keep the middle vertex
  // so the last scanline spans both endpoints of the horizontal edge.
  const shortEdges =
    middle.y === top.y ? lowerEdge : lowerEdge.slice(0, -1).concat(upperEdge);

  for (let y = bottom.y; y <= top.y; y++) {
    const index = y - bottom.y;
    const left = Math.round(Math.min(longEdge[index], shortEdges[index]));
    const right = Math.round(Math.max(longEdge[index], shortEdges[index]));

    for (let x = left; x <= right; x++) {
      putPixel(x, y);
    }
  }
}
