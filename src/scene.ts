import { projectVertex, type Vertex } from "./projection";
import { multiply, rotationY, scaling, transformVertex, translation } from "./transforms";
import { drawWireframeTriangle } from "./triangles";

export type Color = readonly [red: number, green: number, blue: number];

export type Model = {
  vertices: readonly Vertex[];
  triangles: readonly {
    indices: readonly [number, number, number];
    color: Color;
  }[];
};

export type Instance = {
  model: Model;
  position: Vertex;
  yaw: number;
  scale: number;
};

type Camera = { position: Vertex; yaw: number };
type Viewport = Parameters<typeof projectVertex>[1];
type CanvasSize = Parameters<typeof projectVertex>[2];

export function renderScene(
  instances: readonly Instance[],
  camera: Camera,
  viewport: Viewport,
  canvas: CanvasSize,
  putPixel: (x: number, y: number, color: Color) => void,
): void {
  const { x, y, z } = camera.position;
  const view = multiply(rotationY(-camera.yaw), translation({ x: -x, y: -y, z: -z }));

  for (const { model, position, yaw, scale } of instances) {
    // Scale and rotate around the model origin, then translate into world space.
    const world = multiply(translation(position), multiply(rotationY(yaw), scaling(scale)));
    const modelToCamera = multiply(view, world);
    const projected = model.vertices.map((vertex) =>
      projectVertex(transformVertex(modelToCamera, vertex), viewport, canvas),
    );

    for (const { indices: [a, b, c], color } of model.triangles) {
      drawWireframeTriangle(projected[a], projected[b], projected[c], (x, y) => putPixel(x, y, color));
    }
  }
}
