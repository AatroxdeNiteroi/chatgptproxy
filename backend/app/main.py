"""FastAPI backend for the Prominence II build theorycrafter.

Serves the researched build database, precomputed lookup tables (so sliders are
instant), and live calculation endpoints (so any custom input stays authoritative).
In production it also serves the built React frontend.
"""
from __future__ import annotations

from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from . import calc
from .data import BUILDS, SOURCES, THEME_PRESETS, get_build
from .models import (
    BossHealIn,
    DecimationIn,
    OmnivampIn,
    StaggerIn,
    ThroughputIn,
)

app = FastAPI(
    title="Prominence II — Darkin Theorycrafter",
    version="1.0.0",
    description="Researched build data + live formula engine for the Darkin Blade Unholy build.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

api = FastAPI(title="Theorycraft API")


# --------------------------------------------------------------------------- #
# Metadata & content
# --------------------------------------------------------------------------- #
@api.get("/health")
def health() -> dict:
    return {"status": "ok"}


@api.get("/themes")
def themes() -> dict:
    return {"presets": THEME_PRESETS}


@api.get("/builds")
def list_builds() -> dict:
    return {
        "builds": [
            {"id": b["id"], "title": b["title"], "spec": b["spec"], "playstyle": b["playstyle"]}
            for b in BUILDS
        ]
    }


@api.get("/builds/{build_id}")
def read_build(build_id: str) -> dict:
    build = get_build(build_id)
    if build is None:
        raise HTTPException(status_code=404, detail="build not found")
    # Bundle precomputed curves so the frontend renders charts with zero latency.
    posture_max = 100.0
    return {
        "build": build,
        "tables": {
            "omnivamp": calc.omnivamp_table(),
            "decimation": calc.decimation_curve(60, 2),
            "stagger": calc.stagger_table(posture_max),
        },
        "sources": SOURCES,
        "themes": THEME_PRESETS,
    }


@api.get("/sources")
def sources() -> dict:
    return SOURCES


# --------------------------------------------------------------------------- #
# Live calculators — exact values for arbitrary inputs.
# --------------------------------------------------------------------------- #
@api.post("/calc/omnivamp")
def calc_omnivamp(body: OmnivampIn) -> dict:
    return calc.omnivamp(body.damage_enchant_level)


@api.post("/calc/decimation")
def calc_decimation(body: DecimationIn) -> dict:
    return calc.sword_decimation(body.fall_distance)


@api.post("/calc/stagger")
def calc_stagger(body: StaggerIn) -> dict:
    return calc.stagger(body.level, body.ultra_heavy, body.posture_max)


@api.post("/calc/boss-heal")
def calc_boss_heal(body: BossHealIn) -> dict:
    return calc.boss_selfheal(body.hit_damage, body.attackers)


@api.post("/calc/throughput")
def calc_throughput(body: ThroughputIn) -> dict:
    return calc.build_throughput(
        body.base_damage,
        body.attack_speed,
        body.sharpness,
        body.strength,
        body.stagger_level,
    )


app.mount("/api", api)


# --------------------------------------------------------------------------- #
# Serve the built frontend (production). Safe no-op during dev when dist/ is
# absent — the Vite dev server handles the UI then.
# --------------------------------------------------------------------------- #
_DIST = Path(__file__).resolve().parent.parent.parent / "frontend" / "dist"
if _DIST.is_dir():
    app.mount("/assets", StaticFiles(directory=_DIST / "assets"), name="assets")

    @app.get("/{full_path:path}")
    def spa(full_path: str):  # noqa: ANN201
        candidate = _DIST / full_path
        if full_path and candidate.is_file():
            return FileResponse(candidate)
        return FileResponse(_DIST / "index.html")
