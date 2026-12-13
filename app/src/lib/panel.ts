// Hess–Smith panel method for a symmetric NACA 4-digit section.
// Constant-strength sources per panel plus one uniform vortex, closed by the Kutta condition.

export interface PanelSolution {
  alpha: number;
  /** Control-point x/c, lower surface (TE → LE) then upper surface (LE → TE) */
  xc: number[];
  cp: number[];
  /** Index of the first upper-surface panel */
  upperStart: number;
  cl: number;
}

export interface Geometry {
  x: number[];
  y: number[];
}

/** Nodes for a NACA 00xx section with a closed trailing edge and cosine spacing. */
export function naca00(thickness: number, panels: number): Geometry {
  const m = panels / 2;
  const yt = (x: number) =>
    5 * thickness * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x ** 2 + 0.2843 * x ** 3 - 0.1036 * x ** 4);
  const xs: number[] = [];
  for (let i = 0; i <= m; i++) xs.push(0.5 * (1 - Math.cos((Math.PI * i) / m)));

  const x: number[] = [];
  const y: number[] = [];
  for (let i = m; i >= 0; i--) {
    x.push(xs[i]);
    y.push(-yt(xs[i]));
  }
  for (let i = 1; i <= m; i++) {
    x.push(xs[i]);
    y.push(yt(xs[i]));
  }
  y[0] = 0;
  y[y.length - 1] = 0;
  return { x, y };
}

function gauss(A: number[][], b: number[]): number[] {
  const n = b.length;
  for (let k = 0; k < n; k++) {
    let p = k;
    for (let i = k + 1; i < n; i++) if (Math.abs(A[i][k]) > Math.abs(A[p][k])) p = i;
    [A[k], A[p]] = [A[p], A[k]];
    [b[k], b[p]] = [b[p], b[k]];
    for (let i = k + 1; i < n; i++) {
      const f = A[i][k] / A[k][k];
      if (f === 0) continue;
      for (let j = k; j < n; j++) A[i][j] -= f * A[k][j];
      b[i] -= f * b[k];
    }
  }
  const out = new Array<number>(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let s = b[i];
    for (let j = i + 1; j < n; j++) s -= A[i][j] * out[j];
    out[i] = s / A[i][i];
  }
  return out;
}

export function solve(geo: Geometry, alphaDeg: number): PanelSolution {
  const { x: X, y: Y } = geo;
  const N = X.length - 1;
  const a = (alphaDeg * Math.PI) / 180;
  const vx = Math.cos(a);
  const vy = Math.sin(a);

  const c = new Array<number>(N);
  const s = new Array<number>(N);
  const l = new Array<number>(N);
  const cx = new Array<number>(N);
  const cy = new Array<number>(N);
  for (let j = 0; j < N; j++) {
    const dx = X[j + 1] - X[j];
    const dy = Y[j + 1] - Y[j];
    l[j] = Math.hypot(dx, dy);
    c[j] = dx / l[j];
    s[j] = dy / l[j];
    cx[j] = 0.5 * (X[j] + X[j + 1]);
    cy[j] = 0.5 * (Y[j] + Y[j + 1]);
  }

  // Influence of unit source (per panel) and unit vortex (summed) on normal and tangential velocity
  const An: number[][] = [];
  const At: number[][] = [];
  const Bn = new Array<number>(N).fill(0);
  const Bt = new Array<number>(N).fill(0);
  const k = 1 / (2 * Math.PI);

  for (let i = 0; i < N; i++) {
    An.push(new Array<number>(N));
    At.push(new Array<number>(N));
    const nx = -s[i];
    const ny = c[i];
    for (let j = 0; j < N; j++) {
      const dx = cx[i] - X[j];
      const dy = cy[i] - Y[j];
      const xl = dx * c[j] + dy * s[j];
      const yl = -dx * s[j] + dy * c[j];
      const r1 = Math.hypot(xl, yl);
      const r2 = Math.hypot(xl - l[j], yl);
      const beta = i === j ? Math.PI : Math.atan2(yl, xl - l[j]) - Math.atan2(yl, xl);
      const lnr = Math.log(r1 / r2);

      // Source, panel-local then global
      const us = k * lnr;
      const vs = k * beta;
      const Usx = us * c[j] - vs * s[j];
      const Usy = us * s[j] + vs * c[j];
      // Vortex, panel-local then global
      const uv = vs;
      const vv = -us;
      const Uvx = uv * c[j] - vv * s[j];
      const Uvy = uv * s[j] + vv * c[j];

      An[i][j] = Usx * nx + Usy * ny;
      At[i][j] = Usx * c[i] + Usy * s[i];
      Bn[i] += Uvx * nx + Uvy * ny;
      Bt[i] += Uvx * c[i] + Uvy * s[i];
    }
  }

  const A: number[][] = [];
  const b: number[] = [];
  for (let i = 0; i < N; i++) {
    A.push([...An[i], Bn[i]]);
    b.push(-(vx * -s[i] + vy * c[i]));
  }
  // Kutta: equal and opposite tangential velocity on the two trailing-edge panels
  const last = N - 1;
  A.push([...At[0].map((v, j) => v + At[last][j]), Bt[0] + Bt[last]]);
  b.push(-(vx * c[0] + vy * s[0] + vx * c[last] + vy * s[last]));

  const sol = gauss(A, b);
  const gamma = sol[N];

  const cp = new Array<number>(N);
  let fx = 0;
  let fy = 0;
  for (let i = 0; i < N; i++) {
    let vt = gamma * Bt[i] + vx * c[i] + vy * s[i];
    for (let j = 0; j < N; j++) vt += At[i][j] * sol[j];
    cp[i] = 1 - vt * vt;
    // Pressure acts against the outward normal
    fx -= cp[i] * -s[i] * l[i];
    fy -= cp[i] * c[i] * l[i];
  }
  const cl = fy * Math.cos(a) - fx * Math.sin(a);

  return { alpha: alphaDeg, xc: cx, cp, upperStart: N / 2, cl };
}
