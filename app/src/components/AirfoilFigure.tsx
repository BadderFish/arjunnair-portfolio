import { useEffect, useMemo, useRef, useState } from 'react';
import { naca00, solve, type PanelSolution } from '../lib/panel';

const ANGLES = [0, 2, 4, 6];
const PANELS = 120;
const THICKNESS = 0.08;

function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(560);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return { ref, width };
}

/** Tweens the plotted values when the angle changes */
function useTween(target: PanelSolution) {
  const [shown, setShown] = useState(target);
  const fromRef = useRef(target);
  useEffect(() => {
    const from = fromRef.current;
    if (from === target) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    const dur = reduce ? 1 : 360;
    let raf = 0;
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);
    const step = (now: number) => {
      const t = ease(Math.min(1, (now - start) / dur));
      const mix = (a: number, b: number) => a + (b - a) * t;
      const frame: PanelSolution = {
        ...target,
        alpha: mix(from.alpha, target.alpha),
        cl: mix(from.cl, target.cl),
        cp: target.cp.map((v, i) => mix(from.cp[i], v)),
      };
      fromRef.current = frame;
      setShown(frame);
      if (t < 1) raf = requestAnimationFrame(step);
      else fromRef.current = target;
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return shown;
}

export default function AirfoilFigure() {
  const geo = useMemo(() => naca00(THICKNESS, PANELS), []);
  const solutions = useMemo(() => ANGLES.map((a) => solve(geo, a)), [geo]);
  const [alpha, setAlpha] = useState(4);
  const target = solutions[ANGLES.indexOf(alpha)];
  const shown = useTween(target);
  const { ref, width } = useWidth<HTMLDivElement>();

  // Fixed Cp range across all angles so the axis never jumps
  const cpMin = Math.floor(Math.min(...solutions.flatMap((s) => s.cp)) / 0.5) * 0.5;
  const cpMax = 1;

  const W = Math.max(280, width);
  const compact = W < 440;
  const left = 36;
  const right = 12;
  const top = 12;
  const plotH = compact ? 168 : 216;
  const axisGap = 24;
  const foilH = compact ? 72 : 96;
  const H = top + plotH + axisGap + foilH;
  const pw = W - left - right;

  const sx = (x: number) => left + x * pw;
  const sy = (cp: number) => top + ((cp - cpMin) / (cpMax - cpMin)) * plotH;

  const { xc, cp, upperStart } = shown;
  const toPath = (from: number, to: number) =>
    cp
      .slice(from, to)
      .map((v, i) => `${i === 0 ? 'M' : 'L'}${sx(xc[from + i]).toFixed(1)},${sy(v).toFixed(1)}`)
      .join('');
  const lower = toPath(0, upperStart);
  const upper = toPath(upperStart, cp.length);

  const ticks: number[] = [];
  for (let v = Math.ceil(cpMin); v <= cpMax; v += 1) ticks.push(v);

  const foilY = top + plotH + axisGap + foilH / 2;
  const foilPath =
    geo.x.map((x, i) => `${i === 0 ? 'M' : 'L'}${sx(x).toFixed(1)},${(foilY - geo.y[i] * pw).toFixed(1)}`).join('') + 'Z';
  const pivotX = sx(0.25);

  return (
    <figure className="figure" aria-labelledby="fig-caption">
      <div className="figure-head">
        <span className="figure-label">Fig. 1 · NACA 0008</span>
        <div className="seg" role="group" aria-label="Angle of attack">
          {ANGLES.map((a) => (
            <button key={a} type="button" aria-pressed={a === alpha} onClick={() => setAlpha(a)}>
              α {a}°
            </button>
          ))}
        </div>
      </div>

      <div ref={ref} className="figure-plot">
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Pressure coefficient along the chord at ${alpha} degrees angle of attack`}>
          {/* Grid */}
          {ticks.map((t) => (
            <g key={t}>
              <line x1={left} x2={W - right} y1={sy(t)} y2={sy(t)} className={t === 0 ? 'grid zero' : 'grid'} />
              <text x={left - 8} y={sy(t) + 4} textAnchor="end" className="ax">
                {t > 0 ? t.toFixed(0) : t === 0 ? '0' : `−${Math.abs(t).toFixed(0)}`}
              </text>
            </g>
          ))}
          {[0, 0.25, 0.5, 0.75, 1].map((x) => (
            <g key={x}>
              <line x1={sx(x)} x2={sx(x)} y1={top} y2={top + plotH} className="grid" />
              <text x={sx(x)} y={top + plotH + 16} textAnchor={x === 0 ? 'start' : x === 1 ? 'end' : 'middle'} className="ax">
                {x === 0 ? '0' : x === 1 ? '1 x/c' : x.toString().replace(/^0/, '')}
              </text>
            </g>
          ))}
          <text x={left + 8} y={top + 14} className="ax">Cp</text>

          {/* Curves */}
          <path d={lower} className="curve lower" />
          <path d={upper} className="curve upper" />

          {/* Legend */}
          <g transform={`translate(${W - right - (compact ? 128 : 152)}, ${top + 12})`}>
            <line x1="0" x2="16" y1="0" y2="0" className="curve upper" />
            <text x="22" y="4" className="ax">upper</text>
            <line x1={compact ? 68 : 80} x2={compact ? 84 : 96} y1="0" y2="0" className="curve lower" />
            <text x={compact ? 90 : 102} y="4" className="ax">lower</text>
          </g>

          {/* Section at incidence */}
          <line x1={left} x2={W - right} y1={foilY} y2={foilY} className="chord" />
          <g transform={`rotate(${shown.alpha} ${pivotX} ${foilY})`}>
            <path d={foilPath} className="foil" />
          </g>
          <text x={left} y={foilY + foilH / 2 - 4} className="ax">V∞ →</text>
        </svg>
      </div>

      <div className="figure-foot">
        <figcaption id="fig-caption">
          Pressure on a NACA 0008 section, solved live in your browser with a 120-panel Hess–Smith method, the same
          approach as the aerodynamics lab project
        </figcaption>
        <div className="readout">
          <span className="readout-label">CL</span>
          <span className="readout-value">{shown.cl.toFixed(3)}</span>
        </div>
      </div>
    </figure>
  );
}
