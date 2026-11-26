export interface Point2D {
  x: number;
  y: number;
}

/**
 * Solves an 8x8 linear system using Gaussian elimination with partial pivoting.
 */
function solveLinearSystem(A: number[][], b: number[]): number[] | null {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);

  for (let col = 0; col < n; col++) {
    let pivotRow = col;
    for (let row = col + 1; row < n; row++) {
      if (Math.abs(M[row][col]) > Math.abs(M[pivotRow][col])) {
        pivotRow = row;
      }
    }
    if (Math.abs(M[pivotRow][col]) < 1e-10) {
      return null;
    }
    if (pivotRow !== col) {
      [M[col], M[pivotRow]] = [M[pivotRow], M[col]];
    }

    const pivot = M[col][col];
    for (let j = col; j <= n; j++) {
      M[col][j] /= pivot;
    }

    for (let row = 0; row < n; row++) {
      if (row === col) continue;
      const factor = M[row][col];
      for (let j = col; j <= n; j++) {
        M[row][j] -= factor * M[col][j];
      }
    }
  }

  return M.map((row) => row[n]);
}

/**
 * Computes a CSS matrix3d() string mapping a flat rectangle of size (width x height)
 * onto an arbitrary 4-corner quadrilateral [topLeft, topRight, bottomRight, bottomLeft]
 * in pixel coordinates, assuming transform-origin: 0 0.
 */
export function computePerspectiveMatrix3d(
  width: number,
  height: number,
  quad: [Point2D, Point2D, Point2D, Point2D]
): string | null {
  if (width <= 0 || height <= 0) return null;

  const src: Point2D[] = [
    { x: 0, y: 0 },
    { x: width, y: 0 },
    { x: width, y: height },
    { x: 0, y: height },
  ];

  const A: number[][] = [];
  const b: number[] = [];

  for (let i = 0; i < 4; i++) {
    const sx = src[i].x;
    const sy = src[i].y;
    const dx = quad[i].x;
    const dy = quad[i].y;

    A.push([sx, sy, 1, 0, 0, 0, -dx * sx, -dx * sy]);
    b.push(dx);

    A.push([0, 0, 0, sx, sy, 1, -dy * sx, -dy * sy]);
    b.push(dy);
  }

  const h = solveLinearSystem(A, b);
  if (!h) return null;

  const [a, bCoef, c, d, e, f, g, hCoef] = h;
  // Column-major 4x4 matrix for CSS matrix3d
  const values = [
    a,
    d,
    0,
    g,
    bCoef,
    e,
    0,
    hCoef,
    0,
    0,
    1,
    0,
    c,
    f,
    0,
    1,
  ].map((v) => (Math.abs(v) < 1e-10 ? 0 : Number(v.toFixed(7))));

  return `matrix3d(${values.join(', ')})`;
}
