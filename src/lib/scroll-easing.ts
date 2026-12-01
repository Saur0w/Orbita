export function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  return function (t: number): number {
    if (t <= 0) return 0;
    if (t >= 1) return 1;

    // Newton-Raphson iteration to find parameter u for input t
    let u = t;
    for (let i = 0; i < 8; i++) {
      const currentX =
        3 * (1 - u) * (1 - u) * u * x1 +
        3 * (1 - u) * u * u * x2 +
        u * u * u;
      const dx =
        3 * (1 - u) * (1 - u) * x1 +
        6 * (1 - u) * u * (x2 - x1) +
        3 * u * u * (1 - x2);

      if (Math.abs(currentX - t) < 1e-6) break;
      if (Math.abs(dx) < 1e-6) break;
      u -= (currentX - t) / dx;
    }

    return (
      3 * (1 - u) * (1 - u) * u * y1 +
      3 * (1 - u) * u * u * y2 +
      u * u * u
    );
  };
}

export const appleEase = cubicBezier(0.16, 1, 0.3, 1);
export const easeOutQuint = (t: number): number => 1 - Math.pow(1 - t, 5);
export const easeOutQuart = (t: number): number => 1 - Math.pow(1 - t, 4);
export const easeOutExpo = (t: number): number =>
  t === 1 ? 1 : 1 - Math.pow(2, -10 * t);

export const cinematicEase = cubicBezier(0.22, 1, 0.36, 1);
