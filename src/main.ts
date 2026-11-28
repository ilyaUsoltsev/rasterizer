import { drawShadedTriangle } from "./triangles";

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

const a = { x: -200, y: -250, intensity: 0.15 };
const b = { x: 200, y: 50, intensity: 0.55 };
const c = { x: 20, y: 250, intensity: 1 };
const [red, green, blue]: Color = [74, 222, 128];

drawShadedTriangle(a, b, c, (x, y, intensity) => {
  putPixel(x, y, [red * intensity, green * intensity, blue * intensity]);
});

context.putImageData(frame, 0, 0);
