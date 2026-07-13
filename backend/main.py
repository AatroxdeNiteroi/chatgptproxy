"""Bariloche Trip Planner — API FastAPI.

Persistência simples em backend/data.json (criado a partir do seed na primeira
execução). Serve também o build do frontend (frontend/dist) quando existir.
"""
import json
import threading
import uuid
from pathlib import Path
from typing import Optional

import requests
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

import seed

BASE_DIR = Path(__file__).resolve().parent
DATA_FILE = BASE_DIR / "data.json"
FRONTEND_DIST = BASE_DIR.parent / "frontend" / "dist"

_lock = threading.Lock()

app = FastAPI(title="Bariloche Trip Planner")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------- storage

def _load() -> dict:
    if DATA_FILE.exists():
        with open(DATA_FILE, encoding="utf-8") as f:
            return json.load(f)
    state = seed.initial_state()
    _save(state)
    return state


def _save(state: dict) -> None:
    tmp = DATA_FILE.with_suffix(".tmp")
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(state, f, ensure_ascii=False, indent=2)
    tmp.replace(DATA_FILE)


# ---------------------------------------------------------------- models

class Settings(BaseModel):
    hotelName: str
    address: str
    lat: float
    lng: float


class ProgramIn(BaseModel):
    title: str = Field(min_length=1, max_length=120)
    emoji: str = "📌"
    category: str = "Outro"
    notes: str = ""


class ScheduleIn(BaseModel):
    day: int
    title: str = Field(min_length=1, max_length=120)
    emoji: str = "📌"
    notes: str = ""
    programId: Optional[str] = None


class SchedulePatch(BaseModel):
    day: Optional[int] = None
    done: Optional[bool] = None
    order: Optional[float] = None
    title: Optional[str] = None
    notes: Optional[str] = None


def _check_day(day: int) -> None:
    if day not in seed.TRIP_DAYS:
        raise HTTPException(400, f"Dia deve estar entre {seed.TRIP_DAYS[0]} e {seed.TRIP_DAYS[-1]}")


# ---------------------------------------------------------------- API

@app.get("/api/state")
def get_state():
    with _lock:
        return _load()


@app.put("/api/settings")
def put_settings(body: Settings):
    with _lock:
        state = _load()
        state["settings"] = body.model_dump()
        _save(state)
        return state["settings"]


@app.get("/api/geocode")
def geocode(q: str):
    """Proxy do Nominatim (OpenStreetMap) para buscar endereços."""
    if not q.strip():
        return []
    try:
        r = requests.get(
            "https://nominatim.openstreetmap.org/search",
            params={"q": q, "format": "json", "limit": 5, "accept-language": "pt-BR"},
            headers={"User-Agent": "bariloche-trip-planner/1.0"},
            timeout=10,
        )
        r.raise_for_status()
        return [
            {"label": item["display_name"], "lat": float(item["lat"]), "lng": float(item["lon"])}
            for item in r.json()
        ]
    except requests.RequestException as exc:
        raise HTTPException(502, f"Falha ao buscar endereço: {exc}")


@app.post("/api/programs")
def create_program(body: ProgramIn):
    with _lock:
        state = _load()
        program = {"id": f"prog-{uuid.uuid4().hex[:8]}", **body.model_dump(), "builtin": False}
        state["programs"].append(program)
        _save(state)
        return program


@app.delete("/api/programs/{program_id}")
def delete_program(program_id: str):
    with _lock:
        state = _load()
        before = len(state["programs"])
        state["programs"] = [p for p in state["programs"] if p["id"] != program_id]
        if len(state["programs"]) == before:
            raise HTTPException(404, "Programa não encontrado")
        _save(state)
        return {"ok": True}


@app.post("/api/schedule")
def create_schedule_item(body: ScheduleIn):
    _check_day(body.day)
    with _lock:
        state = _load()
        same_day = [i["order"] for i in state["schedule"] if i["day"] == body.day]
        item = {
            "id": f"item-{uuid.uuid4().hex[:8]}",
            **body.model_dump(),
            "done": False,
            "order": (max(same_day) + 1.0) if same_day else 1.0,
        }
        state["schedule"].append(item)
        _save(state)
        return item


@app.patch("/api/schedule/{item_id}")
def patch_schedule_item(item_id: str, body: SchedulePatch):
    if body.day is not None:
        _check_day(body.day)
    with _lock:
        state = _load()
        for item in state["schedule"]:
            if item["id"] == item_id:
                for key, value in body.model_dump(exclude_none=True).items():
                    item[key] = value
                _save(state)
                return item
        raise HTTPException(404, "Item não encontrado")


@app.delete("/api/schedule/{item_id}")
def delete_schedule_item(item_id: str):
    with _lock:
        state = _load()
        before = len(state["schedule"])
        state["schedule"] = [i for i in state["schedule"] if i["id"] != item_id]
        if len(state["schedule"]) == before:
            raise HTTPException(404, "Item não encontrado")
        _save(state)
        return {"ok": True}


# ------------------------------------------------- frontend build (produção)

if FRONTEND_DIST.exists():
    app.mount("/assets", StaticFiles(directory=FRONTEND_DIST / "assets"), name="assets")

    @app.get("/{path:path}", include_in_schema=False)
    def spa(path: str):
        candidate = FRONTEND_DIST / path
        if path and candidate.is_file():
            return FileResponse(candidate)
        return FileResponse(FRONTEND_DIST / "index.html")
