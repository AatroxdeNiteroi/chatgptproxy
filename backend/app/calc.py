"""Prominence II — Darkin Blade theorycraft engine.

Pure, dependency-free implementations of every formula the build depends on.
These are the authoritative numbers: the API and the precomputed lookup tables
are both derived from the functions here, so the frontend never has to guess.

Sources for each formula are documented in ``data.py`` (SOURCES) and mirror the
in-game tooltips of Marium's Soulslike Weaponry / Death Knights / Prominence II.
Every value the modpack exposes as configurable is a named argument with the
mod default baked in, so a user running a tweaked config can still get correct
answers.
"""
from __future__ import annotations

from math import ceil


def _clamp(value: float, low: float, high: float) -> float:
    return max(low, min(high, value))


# --------------------------------------------------------------------------- #
# Omnivamp — you heal from the damage you deal.
# --------------------------------------------------------------------------- #
def omnivamp(damage_enchant_level: int) -> dict:
    """Healing granted per hit.

    ``x`` is the *damage enchant level* (Sharpness / Smite / Bane of
    Arthropods), 0-5. The ``ceil`` is the whole trick: Sharpness 1 and 2 heal
    the same, the real jumps are at 1, 3 and 5.

        normal hit  -> 2 + ceil(x / 2)
        ability hit -> 1 + ceil(x / 2)
    """
    x = int(_clamp(damage_enchant_level, 0, 5))
    step = ceil(x / 2)
    return {
        "damage_enchant_level": x,
        "normal_heal": 2 + step,
        "ability_heal": 1 + step,
        # heal "breakpoints": levels where healing actually increases
        "is_breakpoint": x in (1, 3, 5),
    }


def omnivamp_table() -> list[dict]:
    """Full 0-5 curve, ready to render as a stepped chart."""
    return [omnivamp(x) for x in range(0, 6)]


# --------------------------------------------------------------------------- #
# Sword Decimation — leap, then the landing detonates. Scales with FALL height.
# --------------------------------------------------------------------------- #
def sword_decimation(fall_distance: float) -> dict:
    """Landing shockwave. ``x`` is the distance fallen in blocks, not an
    enchant level.

        radius  = 3 + 1.75 * (x / 10)
        knockup = x / 25
        damage  = 12 + x / 5

    Calculated Fall negates all fall damage while the effect is active.
    """
    x = _clamp(fall_distance, 0.0, 128.0)
    return {
        "fall_distance": round(x, 2),
        "radius": round(3 + 1.75 * (x / 10), 3),
        "knockup": round(x / 25, 3),
        "damage": round(12 + x / 5, 3),
    }


def decimation_curve(max_blocks: int = 60, step: int = 2) -> list[dict]:
    """Sampled curve from 0 to ``max_blocks`` for the interactive chart."""
    pts = list(range(0, max_blocks + 1, step))
    if pts[-1] != max_blocks:
        pts.append(max_blocks)
    return [sword_decimation(b) for b in pts]


# --------------------------------------------------------------------------- #
# Stagger / Posture — the enchant that makes Ultra Heavy mean anything.
# --------------------------------------------------------------------------- #
def stagger(
    level: int,
    ultra_heavy: bool = True,
    posture_max: float = 100.0,
    per_level: float = 5.0,
) -> dict:
    """Posture Loss inflicted per hit.

        posture_loss = per_level * level  (x2 if the item is Ultra Heavy)

    Without Stagger the value is 0 — Ultra Heavy doubling zero is still zero.
    When the posture bar fills, the target is Posture Broken: wide open, and
    the next hit deals bonus instant damage.
    """
    lvl = int(_clamp(level, 0, 5))
    multiplier = 2 if ultra_heavy else 1
    per_hit = per_level * lvl * multiplier
    hits_to_break = ceil(posture_max / per_hit) if per_hit > 0 else None
    return {
        "level": lvl,
        "ultra_heavy": ultra_heavy,
        "multiplier": multiplier,
        "posture_loss_per_hit": per_hit,
        "posture_max": posture_max,
        "hits_to_break": hits_to_break,
        "can_break": per_hit > 0,
    }


def stagger_table(posture_max: float = 100.0) -> list[dict]:
    return [stagger(lvl, True, posture_max) for lvl in range(0, 6)]


# --------------------------------------------------------------------------- #
# Bonus enchant damage — Sharpness vs Smite-on-undead.
# --------------------------------------------------------------------------- #
def bonus_enchant_damage(level: int, is_undead: bool = False, uses_smite: bool = False) -> dict:
    """The extra damage the Omnivamp/damage enchant contributes.

    Sharpness caps its bonus around 5; Smite against undead pushes the
    ``bonus_enchant_damage`` term up to ~12. Smite and Sharpness do not stack.
    """
    lvl = int(_clamp(level, 0, 5))
    if uses_smite and is_undead:
        bonus = round(2.5 * lvl, 2)  # Smite: 2.5 per level vs undead (~12 @ 5)
        kind = "smite_undead"
    else:
        bonus = round(min(lvl, 5) * 1.0, 2)  # Sharpness flat-ish contribution
        kind = "sharpness"
    return {"level": lvl, "kind": kind, "bonus_damage": bonus}


# --------------------------------------------------------------------------- #
# Decaying King self-heal — why you never trade blows solo.
# --------------------------------------------------------------------------- #
def boss_selfheal(hit_damage: float, attackers: int = 1) -> dict:
    """The King heals ``damage / 5 + 2 * attackers`` on each non-projectile
    hit that lands on him. Solo, the attacker term is a flat 2.
    """
    atk = max(1, int(attackers))
    heal = round(hit_damage / 5 + 2 * atk, 2)
    return {
        "hit_damage": hit_damage,
        "attackers": atk,
        "heal_per_hit": heal,
    }


# --------------------------------------------------------------------------- #
# Effective throughput — a rough "is this build working" summary.
# --------------------------------------------------------------------------- #
def build_throughput(
    base_damage: float = 11.0,
    attack_speed: float = 1.0,
    sharpness: int = 5,
    strength: bool = False,
    stagger_level: int = 5,
) -> dict:
    """Coarse damage-per-second and sustain estimate for a set of choices.

    Not a combat-log simulator — a directional number so the planner can show
    the *shape* of a decision (e.g. Strength/Haste II on a slow weapon).
    """
    hits_per_sec = attack_speed
    if strength:
        # Ultra Heavy -> Haste II after a hit; ~40% attack-speed uplift.
        hits_per_sec *= 1.4
    per_hit = base_damage + bonus_enchant_damage(sharpness)["bonus_damage"]
    dps = round(per_hit * hits_per_sec, 2)
    vamp = omnivamp(sharpness)
    return {
        "damage_per_hit": round(per_hit, 2),
        "hits_per_second": round(hits_per_sec, 3),
        "damage_per_second": dps,
        "heal_per_hit": vamp["normal_heal"],
        "sustain_per_second": round(vamp["normal_heal"] * hits_per_sec, 2),
        "posture_per_second": round(stagger(stagger_level)["posture_loss_per_hit"] * hits_per_sec, 2),
    }
