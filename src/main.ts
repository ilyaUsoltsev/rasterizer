import { drawLine } from "./lines";
import { projectVertex, type Vertex } from "./projection";

const canvas = document.querySelector<HTMLCanvasElement>("#canvas");
const context = canvas?.getContext("2d");

if (!canvas || !context) throw new Error("A 2D canvas is required.");

const frame = context.createImageData(canvas.width, canvas.height);
frame.data.fill(255);

type Color = readonly [red: number, green: number, blue: number];

function putPixel(x: number, y: number, color: Color): void {
  // Use centered coordinates with positive y pointing up.
  const column = Math.floor(frame.width / 2) + x;
  const row = Math.floor((frame.height - 1) / 2) - y;
  if (column < 0 || column >= frame.width || row < 0 || row >= frame.height)
    return;

  const offset = (row * frame.width + column) * 4;
  frame.data.set(color, offset);
}

const viewport = { width: 1, height: 1, distance: 1 };
const vertices: Vertex[] = [
  { x: -2, y: -0.5, z: 5 },
  { x: -2, y: 0.5, z: 5 },
  { x: -1, y: 0.5, z: 5 },
  { x: -1, y: -0.5, z: 5 },
  { x: -2, y: -0.5, z: 6 },
  { x: -2, y: 0.5, z: 6 },
  { x: -1, y: 0.5, z: 6 },
  { x: -1, y: -0.5, z: 6 },
];
const projected = vertices.map((vertex) => projectVertex(vertex, viewport, canvas));

const edgeGroups: { color: Color; edges: [number, number][] }[] = [
  { color: [37, 99, 235], edges: [[0, 1], [1, 2], [2, 3], [3, 0]] },
  { color: [220, 38, 38], edges: [[4, 5], [5, 6], [6, 7], [7, 4]] },
  { color: [4, 120, 87], edges: [[0, 4], [1, 5], [2, 6], [3, 7]] },
];

for (const { color, edges } of edgeGroups) {
  for (const [start, end] of edges) {
    drawLine(projected[start], projected[end], (x, y) => putPixel(x, y, color));
  }
}

context.putImageData(frame, 0, 0);
