import type { Point } from "./lines";

export type Vertex = Point & { z: number };

type Size = { width: number; height: number };
type Viewport = Size & { distance: number };

// The camera is at the origin, looking along +z. Vertices must have z > 0.
export function projectVertex(vertex: Vertex, viewport: Viewport, canvas: Size): Point {
  const scale = viewport.distance / vertex.z;
  const viewportX = vertex.x * scale;
  const viewportY = vertex.y * scale;

  return {
    x: Math.round(viewportX * canvas.width / viewport.width),
    y: Math.round(viewportY * canvas.height / viewport.height),
  };
}
