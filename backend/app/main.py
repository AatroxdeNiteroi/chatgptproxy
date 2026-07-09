"""API FastAPI do roteiro de Teresópolis.

Serve o roteiro (fonte da verdade em ``data.py``) como JSON e, em produção,
entrega o frontend React buildado. Se o build do frontend não existir, cai
para o build offline single-file (``standalone/index.html``) — o mesmo arquivo
que roda no celular sem servidor.
"""
from __future__ import annotations

from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse

from .data import DAYS, itinerario

app = FastAPI(
    title="Roteiro Teresópolis",
    version="1.0.0",
    description="Roteiro de viagem de Teresópolis (Serra dos Órgãos) por período do dia.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

api = FastAPI(title="Roteiro API")


@api.get("/health")
def health() -> dict:
    return {"status": "ok"}


@api.get("/itinerary")
def get_itinerary() -> dict:
    """Roteiro completo: viagem, períodos, dias e legenda."""
    return itinerario()


@api.get("/days/{day_key}")
def get_day(day_key: str) -> dict:
    for day in DAYS:
        if day["key"] == day_key:
            return day
    return {"error": "dia não encontrado", "key": day_key}


app.mount("/api", api)


# --------------------------------------------------------------------------- #
# Frontend: build do React em produção; senão, o single-file offline.
# --------------------------------------------------------------------------- #
_ROOT = Path(__file__).resolve().parent.parent.parent
_DIST = _ROOT / "frontend" / "dist"
_STANDALONE = _ROOT / "standalone" / "index.html"

if _DIST.is_dir():
    from fastapi.staticfiles import StaticFiles

    app.mount("/assets", StaticFiles(directory=_DIST / "assets"), name="assets")

    @app.get("/{full_path:path}")
    def spa(full_path: str):  # noqa: ANN201
        candidate = _DIST / full_path
        if full_path and candidate.is_file():
            return FileResponse(candidate)
        return FileResponse(_DIST / "index.html")

elif _STANDALONE.is_file():

    @app.get("/")
    def offline_home():  # noqa: ANN201
        return FileResponse(_STANDALONE)
