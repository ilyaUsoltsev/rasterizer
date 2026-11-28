import { renderScene, type Color, type Instance, type Model } from "./scene";

const canvas = document.querySelector<HTMLCanvasElement>("#canvas");
const context = canvas?.getContext("2d");

if (!canvas || !context) throw new Error("A 2D canvas is required.");

const frame = context.createImageData(canvas.width, canvas.height);
frame.data.fill(255);

function putPixel(x: number, y: number, color: Color): void {
  // Use centered coordinates with positive y pointing up.
  const column = Math.floor(frame.width / 2) + x;
  const row = Math.floor((frame.height - 1) / 2) - y;
  if (column < 0 || column >= frame.width || row < 0 || row >= frame.height)
    return;

  const offset = (row * frame.width + column) * 4;
  frame.data.set(color, offset);
}

const cube: Model = {
  vertices: [
    { x: -1, y: -1, z: -1 },
    { x: -1, y: 1, z: -1 },
    { x: 1, y: 1, z: -1 },
    { x: 1, y: -1, z: -1 },
    { x: -1, y: -1, z: 1 },
    { x: -1, y: 1, z: 1 },
    { x: 1, y: 1, z: 1 },
    { x: 1, y: -1, z: 1 },
  ],
  triangles: [
    { indices: [0, 1, 2], color: [37, 99, 235] },
    { indices: [0, 2, 3], color: [37, 99, 235] },
    { indices: [4, 6, 5], color: [220, 38, 38] },
    { indices: [4, 7, 6], color: [220, 38, 38] },
    { indices: [0, 4, 5], color: [4, 120, 87] },
    { indices: [0, 5, 1], color: [4, 120, 87] },
    { indices: [3, 2, 6], color: [126, 34, 206] },
    { indices: [3, 6, 7], color: [126, 34, 206] },
    { indices: [1, 5, 6], color: [14, 116, 144] },
    { indices: [1, 6, 2], color: [14, 116, 144] },
    { indices: [0, 3, 7], color: [161, 98, 7] },
    { indices: [0, 7, 4], color: [161, 98, 7] },
  ],
};

const instances: Instance[] = [
  { model: cube, position: { x: -1.6, y: -0.4, z: 7 }, yaw: -Math.PI / 6, scale: 1 },
  { model: cube, position: { x: 2.2, y: 0.5, z: 9 }, yaw: Math.PI / 4, scale: 0.8 },
];
const camera = { position: { x: -0.3, y: 0.4, z: -0.5 }, yaw: Math.PI / 36 };
const viewport = { width: 1, height: 1, distance: 1 };

renderScene(instances, camera, viewport, canvas, putPixel);
context.putImageData(frame, 0, 0);
