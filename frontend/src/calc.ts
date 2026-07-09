// Instant client-side mirror of backend/app/calc.py. Kept deliberately tiny and
// identical to the Python so sliders update with zero latency; the backend
// remains the source of truth for the precomputed tables and the POST endpoints.

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

export function omnivamp(x: number) {
  const lvl = Math.round(clamp(x, 0, 5));
  const step = Math.ceil(lvl / 2);
  return {
    level: lvl,
    normal_heal: 2 + step,
    ability_heal: 1 + step,
    is_breakpoint: lvl === 1 || lvl === 3 || lvl === 5,
  };
}

export function decimation(fall: number) {
  const x = clamp(fall, 0, 128);
  return {
    fall_distance: x,
    radius: 3 + 1.75 * (x / 10),
    knockup: x / 25,
    damage: 12 + x / 5,
  };
}

export function stagger(level: number, ultraHeavy = true, postureMax = 100) {
  const lvl = Math.round(clamp(level, 0, 5));
  const mult = ultraHeavy ? 2 : 1;
  const perHit = 5 * lvl * mult;
  return {
    level: lvl,
    perHit,
    postureMax,
    hitsToBreak: perHit > 0 ? Math.ceil(postureMax / perHit) : null,
  };
}

export function bossHeal(damage: number, attackers = 1) {
  return damage / 5 + 2 * Math.max(1, attackers);
}
