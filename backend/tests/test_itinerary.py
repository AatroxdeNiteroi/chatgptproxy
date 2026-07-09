"""Testes do roteiro — garantem que os dados batem com o que foi combinado."""
from __future__ import annotations

from app.data import DAYS, itinerario


def test_itinerario_tem_seis_dias():
    payload = itinerario()
    assert len(payload["dias"]) == 6
    assert payload["trip"]["cidade"] == "Teresópolis"


def test_todo_dia_tem_tres_periodos():
    for day in DAYS:
        assert set(day["periodos"]) == {"diurno", "tarde", "noturno"}
        for programas in day["periodos"].values():
            assert len(programas) >= 1


def test_noturnos_combinados_estao_fixados():
    """Os jantares informados pelo viajante ficam confirmados e fixados."""
    esperado = {
        "sex": "Viva Itália",
        "dom": "Imbuhy",
        "seg": "Recanto Fondue",
    }
    por_key = {d["key"]: d for d in DAYS}
    for key, nome in esperado.items():
        noturno = por_key[key]["periodos"]["noturno"][0]
        assert noturno["nome"] == nome
        assert noturno["status"] == "confirmado"
        assert noturno["fixado"] is True


def test_sabado_noturno_a_definir():
    por_key = {d["key"]: d for d in DAYS}
    assert por_key["sab"]["periodos"]["noturno"][0]["status"] == "a-definir"


def test_dias_de_folga():
    por_key = {d["key"]: d for d in DAYS}
    assert por_key["qui"]["folga"] is True
    assert por_key["ter"]["folga"] is True
