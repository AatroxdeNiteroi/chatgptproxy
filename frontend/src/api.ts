import type {
  BuildResponse,
  DecimationRow,
  OmnivampRow,
  StaggerRow,
} from "./types";

const BASE = "/api";

async function jget<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`GET ${path} → ${res.status}`);
  return res.json() as Promise<T>;
}

async function jpost<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`POST ${path} → ${res.status}`);
  return res.json() as Promise<T>;
}

export const api = {
  build: (id = "darkin-unholy-solo") => jget<BuildResponse>(`/builds/${id}`),
  omnivamp: (damage_enchant_level: number) =>
    jpost<OmnivampRow>("/calc/omnivamp", { damage_enchant_level }),
  decimation: (fall_distance: number) =>
    jpost<DecimationRow>("/calc/decimation", { fall_distance }),
  stagger: (level: number, ultra_heavy: boolean, posture_max: number) =>
    jpost<StaggerRow>("/calc/stagger", { level, ultra_heavy, posture_max }),
  bossHeal: (hit_damage: number, attackers: number) =>
    jpost<{ heal_per_hit: number }>("/calc/boss-heal", { hit_damage, attackers }),
};
