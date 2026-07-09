"""Roteiro de viagem — Teresópolis, Serra dos Órgãos (RJ).

Fonte única da verdade do app. Tudo que o frontend React e o build offline
(``standalone/index.html``) renderizam vem daqui, então o roteiro mora num só
lugar auditável e fácil de editar.

Estrutura:

* ``TRIP``  — metadados da viagem (título, base, datas, nota da estação).
* ``DAYS``  — um item por dia, cada um com três períodos (diurno / tarde /
  noturno) e uma lista de ``programas``.

Convenção de ``status`` de cada programa:

* ``"confirmado"`` — combinado, é isso mesmo.
* ``"sugestao"``   — proposta editável (é o caso da maioria dos diurnos/tardes).
* ``"a-definir"``  — vago reservado, ainda vamos preencher.
* ``"livre"``      — dia/período de folga, sem programa.

Os programas noturnos informados pelo viajante entram como ``confirmado`` com
``fixado: True`` (não mexer sem pedir). Julho é alta estação de inverno na
serra — daí as notas de frio, névoa e fondue.
"""
from __future__ import annotations

TRIP = {
    "cidade": "Teresópolis",
    "regiao": "Serra dos Órgãos · Rio de Janeiro",
    "titulo": "Teresópolis",
    "subtitulo": "Roteiro na serra",
    "periodo": "9 – 14 de julho de 2026",
    "estacao": "Inverno",
    "nota_estacao": (
        "Inverno na serra: dias frios e secos, névoa nos picos ao amanhecer e "
        "noites geladas — leve casaco, e as noites pedem fondue e vinho."
    ),
    # Silhueta que dá identidade à cidade.
    "marco": "Dedo de Deus",
}

# --------------------------------------------------------------------------- #
# Períodos — o eixo de informação do roteiro. Cada um tem cor própria no app.
# --------------------------------------------------------------------------- #
PERIODOS = [
    {
        "id": "diurno",
        "label": "Diurno",
        "faixa": "Manhã",
        "accent": "#4e8c5f",
        "resumo": "Trilhas, parque e mirantes com o dia claro.",
    },
    {
        "id": "tarde",
        "label": "Tarde",
        "faixa": "Tarde",
        "accent": "#d3872f",
        "resumo": "Cafés, feirinha, pôr do sol e ritmo leve.",
    },
    {
        "id": "noturno",
        "label": "Noturno",
        "faixa": "Noite",
        "accent": "#5b62a0",
        "resumo": "Jantares na serra — o que já está combinado.",
    },
]


def _p(nome, tipo, nota="", status="sugestao", fixado=False, hora=""):
    """Monta um programa (uma atividade dentro de um período)."""
    return {
        "nome": nome,
        "tipo": tipo,
        "nota": nota,
        "status": status,
        "fixado": fixado,
        "hora": hora,
    }


DAYS = [
    {
        "key": "qui",
        "semana": "Quinta",
        "data": "09/07",
        "iso": "2026-07-09",
        "titulo": "Chegada & aclimatação",
        "folga": True,
        "periodos": {
            "diurno": [
                _p(
                    "Chegada em Teresópolis",
                    "Deslocamento",
                    "Subida da serra e check-in. Dia de pegar leve e sentir o ar de montanha.",
                    status="livre",
                ),
            ],
            "tarde": [
                _p(
                    "Colina dos Mirantes",
                    "Mirante",
                    "Vista 360° da cidade encaixada nos picos — ótima primeira foto da serra.",
                ),
                _p(
                    "Volta pelo Centro / Alto",
                    "Passeio",
                    "Reconhecer o Alto, tomar um café e ver onde é a Feirinha.",
                ),
            ],
            "noturno": [
                _p(
                    "Noite livre",
                    "Folga",
                    "Descanso da viagem. Sem programa marcado.",
                    status="livre",
                ),
            ],
        },
    },
    {
        "key": "sex",
        "semana": "Sexta",
        "data": "10/07",
        "iso": "2026-07-10",
        "titulo": "Serra dos Órgãos",
        "folga": False,
        "periodos": {
            "diurno": [
                _p(
                    "PARNASO — Parque Nacional",
                    "Parque · Trilha",
                    "Sede Teresópolis: trilhas leves, piscinas naturais e o Cartão-Postal com o "
                    "Dedo de Deus. Chegue cedo para o parque mais vazio.",
                ),
            ],
            "tarde": [
                _p(
                    "Mirante do Soberbo",
                    "Mirante",
                    "O pôr do sol clássico da cidade, com o Dedo de Deus recortado no horizonte.",
                    hora="17h",
                ),
            ],
            "noturno": [
                _p(
                    "Viva Itália",
                    "Restaurante · Cantina",
                    "Jantar italiano na serra. Já combinado.",
                    status="confirmado",
                    fixado=True,
                ),
            ],
        },
    },
    {
        "key": "sab",
        "semana": "Sábado",
        "data": "11/07",
        "iso": "2026-07-11",
        "titulo": "Cachoeiras & feirinha",
        "folga": False,
        "periodos": {
            "diurno": [
                _p(
                    "Vale dos Frades — cachoeiras",
                    "Trilha · Cachoeira",
                    "Poço Verde e Cachoeira dos Frades: água cristalina entre a mata. Trilhas curtas "
                    "e fáceis. (Água gelada no inverno — mais para contemplar.)",
                ),
            ],
            "tarde": [
                _p(
                    "Feirinha de Teresópolis (Alto)",
                    "Feira · Gastronomia",
                    "A feira de fim de semana: artesanato, comidinhas e fondue de rua. Fim de tarde "
                    "é o melhor horário.",
                ),
            ],
            "noturno": [
                _p(
                    "A definir",
                    "Noturno",
                    "Vago reservado — ainda vamos preencher esta noite.",
                    status="a-definir",
                ),
            ],
        },
    },
    {
        "key": "dom",
        "semana": "Domingo",
        "data": "12/07",
        "iso": "2026-07-12",
        "titulo": "Vales & vida rural",
        "folga": False,
        "periodos": {
            "diurno": [
                _p(
                    "Granja Comary & Vale do Bonsucesso",
                    "Passeio · Rural",
                    "Passar na Granja Comary (CBF) e seguir pelo vale, estrada bonita e clima de "
                    "roça na montanha.",
                ),
            ],
            "tarde": [
                _p(
                    "Café colonial no vale",
                    "Café colonial",
                    "Mesa farta de fim de tarde — queijos, pães e doces da serra para aquecer.",
                ),
            ],
            "noturno": [
                _p(
                    "Imbuhy",
                    "Restaurante · Bistrô",
                    "Jantar no Imbuhy. Já combinado.",
                    status="confirmado",
                    fixado=True,
                ),
            ],
        },
    },
    {
        "key": "seg",
        "semana": "Segunda",
        "data": "13/07",
        "iso": "2026-07-13",
        "titulo": "Rochas & centro",
        "folga": False,
        "periodos": {
            "diurno": [
                _p(
                    "Mirante da Mulher de Pedra",
                    "Mirante",
                    "A formação rochosa mais famosa depois do Dedo de Deus, na estrada rumo a "
                    "Nova Friburgo. Vista aberta da serra.",
                ),
            ],
            "tarde": [
                _p(
                    "Cervejaria artesanal & compras",
                    "Gastronomia · Compras",
                    "Fim de tarde na cena cervejeira local e uma volta pelas lojinhas do centro.",
                ),
            ],
            "noturno": [
                _p(
                    "Recanto Fondue",
                    "Restaurante · Fondue",
                    "Fondue na serra para fechar a noite fria. Já combinado.",
                    status="confirmado",
                    fixado=True,
                ),
            ],
        },
    },
    {
        "key": "ter",
        "semana": "Terça",
        "data": "14/07",
        "iso": "2026-07-14",
        "titulo": "Despedida",
        "folga": True,
        "periodos": {
            "diurno": [
                _p(
                    "Café da manhã sem pressa & check-out",
                    "Deslocamento",
                    "Última vista da serra antes de descer. Dia de folga e retorno.",
                    status="livre",
                ),
            ],
            "tarde": [
                _p(
                    "Retorno",
                    "Deslocamento",
                    "Descida da serra e volta.",
                    status="livre",
                ),
            ],
            "noturno": [
                _p(
                    "Noite livre",
                    "Folga",
                    "Sem programa marcado.",
                    status="livre",
                ),
            ],
        },
    },
]

# Legenda dos status, para a UI mostrar o significado de cada marcador.
STATUS_LEGENDA = [
    {"id": "confirmado", "label": "Confirmado", "descricao": "Combinado — é isso."},
    {"id": "sugestao", "label": "Sugestão", "descricao": "Proposta editável para o dia."},
    {"id": "a-definir", "label": "A definir", "descricao": "Vago reservado a preencher."},
    {"id": "livre", "label": "Livre", "descricao": "Folga, sem programa."},
]


def itinerario() -> dict:
    """Payload completo do roteiro consumido pela API e pelo frontend."""
    return {
        "trip": TRIP,
        "periodos": PERIODOS,
        "dias": DAYS,
        "legenda": STATUS_LEGENDA,
    }
