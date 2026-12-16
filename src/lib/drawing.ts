// Dibujos generados en el build (sin imágenes): curvas de nivel del fondo y rúbrica de la firma.

function rand(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

export interface TopoCenter {
  x: number;
  y: number;
  rings: number;
  r0: number;
  step: number;
}

// Centros del hero (viewBox 1440 x 900).
export const HERO_TOPO: TopoCenter[] = [
  { x: 260, y: 220, rings: 7, r0: 40, step: 38 },
  { x: 1220, y: 300, rings: 8, r0: 30, step: 40 },
  { x: 760, y: 900, rings: 9, r0: 60, step: 44 },
  { x: 120, y: 860, rings: 5, r0: 50, step: 42 },
];

/** Curvas de nivel: anillos ondulados alrededor de cada centro, como un mapa topográfico. */
export function contours(centers: TopoCenter[] = HERO_TOPO, seed = 7) {
  const r = rand(seed);
  const paths: string[] = [];
  for (const c of centers) {
    const waves = Array.from({ length: 3 }, (_, k) => ({ f: k + 2, ph: r() * Math.PI * 2, a: 0.08 + r() * 0.1 }));
    for (let j = 0; j < c.rings; j++) {
      const rad = c.r0 + j * c.step;
      const pts: [number, number][] = [];
      const n = 56;
      for (let i = 0; i < n; i++) {
        const t = (i / n) * Math.PI * 2;
        const m = 1 + waves.reduce((s, w) => s + w.a * Math.sin(w.f * t + w.ph + j * 0.18), 0);
        pts.push([c.x + Math.cos(t) * rad * m * 1.25, c.y + Math.sin(t) * rad * m]);
      }
      // Catmull-Rom cerrado -> Bézier cúbica
      let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
      for (let i = 0; i < n; i++) {
        const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
        const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
        const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
        d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
      }
      paths.push(d + 'Z');
    }
  }
  return paths;
}

/** Rúbrica de la firma (viewBox 600 x 70): trazo que se afina en las puntas, como un plumón. */
export function swoosh() {
  const P = [[6, 46], [170, 60], [390, 48], [594, 12]];
  const at = (t: number) => {
    const u = 1 - t;
    const k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
    return [0, 1].map((i) => k.reduce((s, c, j) => s + c * P[j][i], 0));
  };
  const n = 60;
  const top: string[] = [];
  const bottom: string[] = [];
  let center = '';
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const [x, y] = at(t);
    const [x2, y2] = at(Math.min(1, t + 0.01));
    const [x1, y1] = at(Math.max(0, t - 0.01));
    const len = Math.hypot(x2 - x1, y2 - y1) || 1;
    const nx = -(y2 - y1) / len;
    const ny = (x2 - x1) / len;
    const w = 0.7 + 7.5 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.7)), 0.8);
    top.push(`${(x + nx * w).toFixed(1)} ${(y + ny * w).toFixed(1)}`);
    bottom.unshift(`${(x - nx * w).toFixed(1)} ${(y - ny * w).toFixed(1)}`);
    center += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return { shape: `M${top.join('L')}L${bottom.join('L')}Z`, center };
}
