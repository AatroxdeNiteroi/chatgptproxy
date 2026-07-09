// Mirrors the shapes returned by the Python backend (app/data.py + calc.py).

export interface Weapon {
  name: string;
  base_damage: number;
  attack_speed: number;
  attack_speed_note: string;
  weapon_class: string;
  repair: string;
  source: string;
}

export interface LoadoutSlot {
  side: "left" | "right";
  tag: string;
  name: string;
  desc: string;
  highlight: string;
  where: string;
  molten?: boolean;
}

export interface Property {
  id: string;
  name: string;
  lit: string;
  formula_html: string;
  means: string;
  takeaway: string;
  interactive: "omnivamp" | "decimation" | "stagger";
}

export interface EnchantEntry {
  n: string;
  name: string;
  crit: boolean;
  desc: string;
}

export interface RotationStep {
  key: string;
  name: string;
  desc: string;
  cooldown: string;
  range: "melee" | "ranged" | "buff";
}

export interface BossAttack {
  name: string;
  damage: number;
  damage_prominence: number;
  desc: string;
}

export interface Spec {
  id: string;
  name: string;
  role: string;
  desc: string;
  active?: boolean;
}

export interface BossLoopNode {
  n: string;
  name: string;
  desc: string;
  gain?: boolean;
}

export interface Build {
  id: string;
  title: string;
  spec: string;
  playstyle: string;
  modpack: string;
  eyebrow: string;
  thesis: string;
  weapon: Weapon;
  loadout: LoadoutSlot[];
  properties: Property[];
  stagger_fix: {
    lines: string[];
    formula_html: string;
    break_note: string;
  };
  enchants: EnchantEntry[];
  rotation_intro: string;
  rotation_logic: { title: string; lines: string[] };
  rotation: RotationStep[];
  boss: {
    name: string;
    intro: string;
    hp_base: number;
    hp_prominence: number;
    damage_scale_prominence: number;
    loop: BossLoopNode[];
    attacks: BossAttack[];
    attacks_note: string;
    modpack_note: string;
  };
  catalyst: {
    title: string;
    lines: string[];
    spend: { n: string; t: string }[];
  };
  specs: Spec[];
  research_notes: {
    verified: string;
    todo: string[];
  };
}

export interface ThemePreset {
  id: string;
  label: string;
  accent: string;
  accent2: string;
  accentDark: string;
  ember: string;
  blurb: string;
}

export interface OmnivampRow {
  damage_enchant_level: number;
  normal_heal: number;
  ability_heal: number;
  is_breakpoint: boolean;
}

export interface DecimationRow {
  fall_distance: number;
  radius: number;
  knockup: number;
  damage: number;
}

export interface StaggerRow {
  level: number;
  ultra_heavy: boolean;
  multiplier: number;
  posture_loss_per_hit: number;
  posture_max: number;
  hits_to_break: number | null;
  can_break: boolean;
}

export interface Sources {
  verified: { label: string; url: string; covers: string }[];
  unverified: string[];
  config_warning: string;
}

export interface BuildResponse {
  build: Build;
  tables: {
    omnivamp: OmnivampRow[];
    decimation: DecimationRow[];
    stagger: StaggerRow[];
  };
  sources: Sources;
  themes: ThemePreset[];
}
