export type Point = { x: number; y: number };

export function interpolate(start: number, first: number, end: number, last: number): number[] {
  if (start === end) return [first];

  const slope = (last - first) / (end - start);
  const values: number[] = [];
  let value = first;

  for (let coordinate = start; coordinate < end; coordinate++) {
    values.push(value);
    value += slope;
  }
  values.push(last);
  return values;
}

export function drawLine(start: Point, end: Point, putPixel: (x: number, y: number) => void): void {
  const xIsMajor = Math.abs(end.x - start.x) > Math.abs(end.y - start.y);
  const major = xIsMajor ? "x" : "y";
  const minor = xIsMajor ? "y" : "x";

  if (start[major] > end[major]) [start, end] = [end, start];

  const values = interpolate(start[major], start[minor], end[major], end[minor]);
  values.forEach((value, index) => {
    const coordinate = start[major] + index;
    const rounded = Math.round(value);

    if (xIsMajor) {
      putPixel(coordinate, rounded);
    } else {
      putPixel(rounded, coordinate);
    }
  });
}
