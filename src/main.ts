import { drawFilledTriangle, drawWireframeTriangle } from "./triangles";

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

const a = { x: -200, y: -250 };
const b = { x: 200, y: 50 };
const c = { x: 20, y: 250 };

drawFilledTriangle(a, b, c, (x, y) => putPixel(x, y, [74, 222, 128]));
drawWireframeTriangle(a, b, c, (x, y) => putPixel(x, y, [24, 24, 27]));

context.putImageData(frame, 0, 0);
