import { drawLine, type Point } from "./lines";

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
  if (column < 0 || column >= frame.width || row < 0 || row >= frame.height) return;

  const offset = (row * frame.width + column) * 4;
  frame.data.set(color, offset);
}

const segments: { start: Point; end: Point; color: Color }[] = [
  { start: { x: -240, y: 0 }, end: { x: 240, y: 0 }, color: [110, 118, 129] },
  { start: { x: 0, y: -240 }, end: { x: 0, y: 240 }, color: [110, 118, 129] },
  { start: { x: -200, y: -100 }, end: { x: 240, y: 120 }, color: [37, 99, 235] },
  { start: { x: -50, y: -200 }, end: { x: 60, y: 240 }, color: [190, 24, 93] },
  { start: { x: 220, y: -100 }, end: { x: -220, y: 100 }, color: [4, 120, 87] },
];

for (const { start, end, color } of segments) {
  drawLine(start, end, (x, y) => putPixel(x, y, color));
}

context.putImageData(frame, 0, 0);
