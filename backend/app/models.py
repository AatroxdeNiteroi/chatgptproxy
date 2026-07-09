"""Schemas do roteiro de Teresópolis.

O app é essencialmente read-only (serve o roteiro), então os schemas descrevem
a forma dos dados de ``data.py`` para documentação/validação.
"""
from __future__ import annotations

from typing import List

from pydantic import BaseModel


class Programa(BaseModel):
    nome: str
    tipo: str
    nota: str = ""
    status: str = "sugestao"
    fixado: bool = False
    hora: str = ""


class Periodo(BaseModel):
    id: str
    label: str
    faixa: str
    accent: str
    resumo: str
