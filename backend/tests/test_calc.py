"""Unit tests for the theorycraft engine — these lock in the researched numbers."""
from app import calc


def test_omnivamp_breakpoints():
    # ceil(x/2): 1&2 tie, real jumps at 1, 3, 5
    assert calc.omnivamp(0)["normal_heal"] == 2
    assert calc.omnivamp(1)["normal_heal"] == 3
    assert calc.omnivamp(2)["normal_heal"] == 3  # no gain over 1
    assert calc.omnivamp(3)["normal_heal"] == 4
    assert calc.omnivamp(4)["normal_heal"] == 4  # no gain over 3
    assert calc.omnivamp(5)["normal_heal"] == 5  # cap
    assert calc.omnivamp(5)["ability_heal"] == 4
    assert calc.omnivamp(1)["is_breakpoint"] is True
    assert calc.omnivamp(2)["is_breakpoint"] is False


def test_omnivamp_clamps():
    assert calc.omnivamp(99)["normal_heal"] == 5
    assert calc.omnivamp(-3)["normal_heal"] == 2


def test_sword_decimation_endpoints():
    zero = calc.sword_decimation(0)
    assert zero["radius"] == 3
    assert zero["damage"] == 12
    assert zero["knockup"] == 0
    high = calc.sword_decimation(60)
    assert high["radius"] == 13.5
    assert high["damage"] == 24
    assert high["knockup"] == 2.4


def test_stagger_ultra_heavy_doubling():
    s5 = calc.stagger(5, ultra_heavy=True, posture_max=100)
    assert s5["posture_loss_per_hit"] == 50
    assert s5["hits_to_break"] == 2
    # without ultra heavy -> half
    assert calc.stagger(5, ultra_heavy=False)["posture_loss_per_hit"] == 25
    # no stagger -> zero, cannot break
    zero = calc.stagger(0)
    assert zero["posture_loss_per_hit"] == 0
    assert zero["hits_to_break"] is None
    assert zero["can_break"] is False


def test_boss_selfheal_solo():
    r = calc.boss_selfheal(hit_damage=30, attackers=1)
    assert r["heal_per_hit"] == 8  # 30/5 + 2*1


def test_throughput_strength_speeds_up():
    slow = calc.build_throughput(strength=False)
    fast = calc.build_throughput(strength=True)
    assert fast["damage_per_second"] > slow["damage_per_second"]


def test_tables_shapes():
    assert len(calc.omnivamp_table()) == 6
    assert len(calc.stagger_table()) == 6
    assert calc.decimation_curve(60, 2)[-1]["fall_distance"] == 60
