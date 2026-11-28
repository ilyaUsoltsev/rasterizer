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
  drawShadedTriangle(
    { ...a, intensity: 1 },
    { ...b, intensity: 1 },
    { ...c, intensity: 1 },
    (x, y) => putPixel(x, y),
  );
}

type ShadedVertex = Point & { intensity: number };
type EdgeSample = Pick<ShadedVertex, "x" | "intensity">;

function sampleEdge(start: ShadedVertex, end: ShadedVertex): EdgeSample[] {
  const xs = interpolate(start.y, start.x, end.y, end.x);
  const intensities = interpolate(start.y, start.intensity, end.y, end.intensity);
  return xs.map((x, index) => ({ x, intensity: intensities[index] }));
}

export function drawShadedTriangle(
  a: ShadedVertex,
  b: ShadedVertex,
  c: ShadedVertex,
  putPixel: (x: number, y: number, intensity: number) => void,
): void {
  const [bottom, middle, top] = [a, b, c].sort((p, q) => p.y - q.y || p.x - q.x);

  function drawScanline(y: number, left: EdgeSample, right: EdgeSample): void {
    if (left.x > right.x) [left, right] = [right, left];

    const firstX = Math.round(left.x);
    const lastX = Math.round(right.x);
    const intensities = interpolate(firstX, left.intensity, lastX, right.intensity);

    for (let x = firstX; x <= lastX; x++) {
      putPixel(x, y, intensities[x - firstX]);
    }
  }

  if (bottom.y === top.y) {
    drawScanline(bottom.y, bottom, top);
    return;
  }

  // First interpolate x and intensity along each edge, one sample per row.
  const longEdge = sampleEdge(bottom, top);
  const lowerEdge = sampleEdge(bottom, middle);
  const upperEdge = sampleEdge(middle, top);

  // Keep the middle vertex at a flat top so its intensity reaches the last row.
  const shortEdges =
    middle.y === top.y ? lowerEdge : lowerEdge.slice(0, -1).concat(upperEdge);

  // Then interpolate intensity between the two edge samples on each row.
  for (let y = bottom.y; y <= top.y; y++) {
    const index = y - bottom.y;
    drawScanline(y, longEdge[index], shortEdges[index]);
  }
}
