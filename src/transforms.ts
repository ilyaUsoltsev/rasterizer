import type { Vertex } from "./projection";

type Row = readonly [number, number, number, number];
type Matrix = readonly [Row, Row, Row, Row];

export function multiply(left: Matrix, right: Matrix): Matrix {
  function multiplyRow(row: Row): Row {
    function column(index: number): number {
      return row.reduce((sum, value, i) => sum + value * right[i][index], 0);
    }

    return [column(0), column(1), column(2), column(3)];
  }

  return [multiplyRow(left[0]), multiplyRow(left[1]), multiplyRow(left[2]), multiplyRow(left[3])];
}

export function transformVertex(matrix: Matrix, { x, y, z }: Vertex): Vertex {
  // Vertices have an implicit homogeneous coordinate of w = 1.
  function dot(row: Row): number {
    return row[0] * x + row[1] * y + row[2] * z + row[3];
  }

  return { x: dot(matrix[0]), y: dot(matrix[1]), z: dot(matrix[2]) };
}

export function translation({ x, y, z }: Vertex): Matrix {
  return [
    [1, 0, 0, x],
    [0, 1, 0, y],
    [0, 0, 1, z],
    [0, 0, 0, 1],
  ];
}

export function rotationY(radians: number): Matrix {
  const cosine = Math.cos(radians);
  const sine = Math.sin(radians);

  return [
    [cosine, 0, sine, 0],
    [0, 1, 0, 0],
    [-sine, 0, cosine, 0],
    [0, 0, 0, 1],
  ];
}

export function scaling(scale: number): Matrix {
  return [
    [scale, 0, 0, 0],
    [0, scale, 0, 0],
    [0, 0, scale, 0],
    [0, 0, 0, 1],
  ];
}
