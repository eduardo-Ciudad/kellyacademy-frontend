export const springMove = {
  type: 'spring',
  bounce: 0,
  duration: 0.4,
} as const;

export const springSnap = {
  type: 'spring',
  bounce: 0,
  duration: 0.3,
} as const;

export const springFlick = {
  type: 'spring',
  bounce: 0.2,
  duration: 0.4,
} as const;

export const reducedMotionFade = {
  duration: 0.12,
  ease: 'linear',
} as const;

export const FLICK_VELOCITY_THRESHOLD = 300;
export const VELOCITY_WINDOW_MS = 80;

export type PositionSample = {
  position: number;
  time: number;
};

export function rubberband(
  overshoot: number,
  dimension: number,
  constant = 0.55,
) {
  if (dimension <= 0) return 0;

  const scaledOvershoot = constant * Math.abs(overshoot);
  const ratio = Math.min(
    scaledOvershoot / (dimension + scaledOvershoot),
    1 - Number.EPSILON,
  );

  return Math.sign(overshoot) * dimension * ratio;
}

export function project(velocityPxPerSec: number, decelerationRate = 0.998) {
  return (
    (velocityPxPerSec / 1000) * (decelerationRate / (1 - decelerationRate))
  );
}

export function shouldDismissSheet(
  offsetPx: number,
  velocityPxPerSec: number,
  sheetHeight: number,
) {
  return offsetPx + project(velocityPxPerSec) > sheetHeight / 2;
}

export function nearestSnap(position: number, snapPoints: readonly number[]) {
  if (snapPoints.length === 0) return position;

  let nearest = snapPoints[0];
  let nearestDistance = Math.abs(position - nearest);

  for (let index = 1; index < snapPoints.length; index += 1) {
    const candidate = snapPoints[index];
    const distance = Math.abs(position - candidate);
    if (distance < nearestDistance) {
      nearest = candidate;
      nearestDistance = distance;
    }
  }

  return nearest;
}

export function recentVelocity(
  samples: readonly PositionSample[],
  now: number,
  windowMs = VELOCITY_WINDOW_MS,
) {
  const lastSample = samples.at(-1);
  if (!lastSample || now - lastSample.time > windowMs) return 0;

  const recentSamples = samples.filter(
    (sample) => sample.time >= now - windowMs && sample.time <= now,
  );
  if (recentSamples.length < 2) return 0;

  const first = recentSamples[0];
  const last = recentSamples.at(-1)!;
  const elapsedMs = last.time - first.time;
  if (elapsedMs <= 0) return 0;

  return ((last.position - first.position) / elapsedMs) * 1000;
}
