"""Request/response schemas for the theorycraft API."""
from __future__ import annotations

from pydantic import BaseModel, Field


class OmnivampIn(BaseModel):
    damage_enchant_level: int = Field(0, ge=0, le=5)


class DecimationIn(BaseModel):
    fall_distance: float = Field(0, ge=0, le=128)


class StaggerIn(BaseModel):
    level: int = Field(0, ge=0, le=5)
    ultra_heavy: bool = True
    posture_max: float = Field(100, gt=0, le=1000)


class BossHealIn(BaseModel):
    hit_damage: float = Field(0, ge=0, le=1000)
    attackers: int = Field(1, ge=1, le=32)


class ThroughputIn(BaseModel):
    base_damage: float = Field(11, ge=0, le=1000)
    attack_speed: float = Field(1, gt=0, le=10)
    sharpness: int = Field(5, ge=0, le=5)
    strength: bool = False
    stagger_level: int = Field(5, ge=0, le=5)
