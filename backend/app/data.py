"""Researched build database for the Darkin Blade — Unholy Death Knight build.

Everything the frontend renders comes from here, so the "maximally researched"
content lives in one auditable place. Numbers and mechanics are cross-checked
against the sources listed in ``SOURCES`` (Marium's Soulslike Weaponry wiki,
the Death Knights RPG-Series changelog, and the Prominence II changelog).

The structure is intentionally generic (a list of ``BUILDS``) so more builds
can be added later without touching the API.
"""
from __future__ import annotations

# --------------------------------------------------------------------------- #
# Theming presets — the three Death Knight specs map onto accent palettes.
# The frontend ships its own copy for instant switching; this is the canon.
# --------------------------------------------------------------------------- #
THEME_PRESETS = [
    {
        "id": "unholy",
        "label": "Unholy",
        "accent": "#9dbf3c",
        "accent2": "#c3e35a",
        "accentDark": "#5c7025",
        "ember": "#e0621a",
        "blurb": "Praga e decomposição. O espectro desta build.",
    },
    {
        "id": "blood",
        "label": "Blood",
        "accent": "#c0353f",
        "accent2": "#e8697a",
        "accentDark": "#6d1f24",
        "ember": "#e0621a",
        "blurb": "Sustain por dreno. Tanque a troco de vida.",
    },
    {
        "id": "frost",
        "label": "Frost",
        "accent": "#4fb0d6",
        "accent2": "#8fdcf0",
        "accentDark": "#2b6a83",
        "ember": "#7aa2ff",
        "blurb": "Controle gélido. A spec que esta build abre mão.",
    },
    {
        "id": "molten",
        "label": "Molten",
        "accent": "#e0621a",
        "accent2": "#f59a4b",
        "accentDark": "#8a3a0f",
        "ember": "#ffb347",
        "blurb": "O tema das brasas do Decaying King.",
    },
]


DARKIN_BUILD = {
    "id": "darkin-unholy-solo",
    "title": "Darkin Deathbringer",
    "spec": "Unholy Death Knight",
    "playstyle": "Solo",
    "modpack": "Prominence II",
    "eyebrow": "Prominence II / Unholy Death Knight / Solo",
    "thesis": (
        "A arma que você já tem é a arma final. Não porque o dano é alto — mas "
        "porque Attack Speed 1 é o valor mais lento do mod, e a mecânica de "
        "habilidade do Death Knight pune exatamente quem usa arma rápida. Você "
        "tropeçou na sinergia certa."
    ),
    # ----- weapon spec sheet ------------------------------------------------ #
    "weapon": {
        "name": "Darkin Blade",
        "base_damage": 11,
        "attack_speed": 1,
        "attack_speed_note": "o mais lento do mod",
        "weapon_class": "Ultra Heavy",
        "repair": "Crimson Ingot",
        "source": "Decaying King (drop)",
    },
    # ----- loadout slots ---------------------------------------------------- #
    "loadout": [
        {
            "side": "left",
            "tag": "Cabeça · Peito · Pernas · Pés",
            "name": "Plaguebringer",
            "desc": "Suba o set base Death's Call para a variante Unholy.",
            "highlight": "Death's Call",
            "where": "Craft · upgrade do Death's Call",
        },
        {
            "side": "left",
            "tag": "Talento de Destino",
            "name": "Decaying Devotion",
            "desc": "Remove poderes elementais, aumenta Unholy e Blood. Você não usa Frost — custo zero.",
            "highlight": "Unholy e Blood",
            "where": "Árvore de talentos · fate node",
        },
        {
            "side": "left",
            "tag": "Livro de Habilidades",
            "name": "Tome of Unholy Teachings",
            "desc": "Spell Binding Table cercada de estantes. Vincula Festering Strike, Death Coil, Epidemic, Death Grip.",
            "highlight": "Festering Strike, Death Coil, Epidemic, Death Grip",
            "where": "Craft · mesa + estantes",
        },
        {
            "side": "right",
            "tag": "Mão principal · Ultra Heavy",
            "name": "Darkin Blade",
            "desc": "Damage 11 · Attack Speed 1. Drop do Decaying King. Você já a tem.",
            "highlight": "Damage 11 · Attack Speed 1.",
            "where": "Reparada com Crimson Ingots",
        },
        {
            "side": "right",
            "tag": "Encantamento obrigatório",
            "name": "Stagger",
            "desc": "Sem ele, você não aplica Posture Loss nenhum. Não é bônus — é pré-requisito.",
            "highlight": "não aplica Posture Loss nenhum",
            "where": "Encantar a espada",
        },
        {
            "side": "right",
            "tag": "Consumível · uso único",
            "name": "Hardening Catalyst",
            "desc": "Torna um item indestrutível numa bigorna, ao custo de XP. Some ao usar.",
            "highlight": "",
            "where": "Gaste na Darkin Blade",
            "molten": True,
        },
    ],
    # ----- weapon properties (explained) ------------------------------------ #
    "properties": [
        {
            "id": "omnivamp",
            "name": "Omnivamp",
            "lit": "Você cura com o dano que causa.",
            "formula_html": (
                "Golpe normal → cura <b>2 + ceil(x / 2)</b><br>"
                "Habilidade &nbsp;→ cura <b>1 + ceil(x / 2)</b><br>"
                "onde <i>x</i> = nível do encantamento de dano (Sharpness / Smite / Bane of Arthropods)<br>"
                "→ no máximo (<i>x</i> = 5): cura <b>5</b> por golpe. Depois entra em cooldown."
            ),
            "means": (
                "Repare no ceil — arredonda pra cima. Sharpness 1 e Sharpness 2 dão a mesma "
                "cura (3). O salto real acontece em Sharpness 1, 3 e 5. Sharpness 2 e 4 não "
                "compram cura nenhuma."
            ),
            "takeaway": (
                "Consequência: se você está em Sharpness 4 e tem material pra só mais um "
                "nível, esse nível vale duas coisas ao mesmo tempo. Vá até 5."
            ),
            "interactive": "omnivamp",
        },
        {
            "id": "decimation",
            "name": "Sword Decimation",
            "lit": "Você se lança pelos ares. A queda vira explosão.",
            "formula_html": (
                "Raio &nbsp;&nbsp;&nbsp;= <b>3 + 1.75 · (<i>x</i> / 10)</b><br>"
                "Knockup = <b><i>x</i> / 25</b><br>"
                "Dano &nbsp;&nbsp;= <b>12 + <i>x</i> / 5</b><br>"
                "onde <i>x</i> = <b>distância da queda</b>, não nível de encantamento"
            ),
            "means": (
                "Isso não é um dash de engajamento. É um salto. Você usa, ganha o efeito "
                "Calculated Fall, e ao aterrissar o chão detona. Quanto mais alto você cai, "
                "maior o raio e o dano. Calculated Fall anula todo o dano de queda — você "
                "nunca se machuca. Do 0 ao 60 blocos: raio vai de 3 → 13,5 e dano de 12 → 24."
            ),
            "takeaway": (
                "E o Omnivamp cura você com esse dano. Um Sword Decimation de altura é dano "
                "em área + cura + zero risco de queda, tudo num botão."
            ),
            "interactive": "decimation",
        },
        {
            "id": "ultra-heavy",
            "name": "Ultra Heavy",
            "lit": "A classe da arma. Duas propriedades, uma armadilha.",
            "formula_html": (
                "1. Aplica <b>o dobro</b> do Posture Loss — <i>somente se a arma tiver Stagger</i><br>"
                "2. Concede <b>Haste 2</b> pós-hit — <i>somente se você estiver com Strength ativo</i>"
            ),
            "means": (
                "Ambos são condicionais. Ultra Heavy sozinho não faz nada. É um multiplicador "
                "em cima de coisas que você precisa fornecer."
            ),
            "takeaway": (
                "Isso é o que quase todo guia erra. \"A Darkin quebra a postura do inimigo\" só "
                "é verdade se você encantou com Stagger."
            ),
            "interactive": "stagger",
        },
    ],
    # ----- stagger correction ---------------------------------------------- #
    "stagger_fix": {
        "lines": [
            "Posture Loss é aplicado apenas por <b>balas de prata</b> e por <b>armas com o encantamento Stagger</b>. Nada mais.",
            "Stagger afeta espadas. Cada nível aumenta o Posture Loss pós-hit em <b>5</b>, <b>dobrado se o item for Ultra Heavy</b>.",
            "<s>\"Ultra Heavy dobra o Posture Loss.\"</s> → Ultra Heavy dobra <b>o que o Stagger aplica</b>. Sem Stagger, o dobro de zero é zero.",
        ],
        "formula_html": (
            "Posture Loss por golpe = <b>5 · nível_stagger · 2</b> &nbsp;<i>(o ×2 vem do Ultra Heavy)</i><br>"
            "Stagger V numa Darkin Blade → <b>50 de Posture Loss por golpe</b>"
        ),
        "break_note": (
            "Quando a barra de postura enche, o alvo é Posture Broken: fica lentíssimo, aberto "
            "pra ataque, e o próximo golpe causa dano instantâneo bônus — aí o efeito é "
            "removido. Contra boss, solo, isso é a sua janela."
        ),
    },
    # ----- enchant priority ------------------------------------------------- #
    "enchants": [
        {"n": "01 — INEGOCIÁVEL", "name": "Stagger V", "crit": True,
         "desc": "Sem isso a Ultra Heavy não faz nada. Habilita Posture Break, que é como você mata boss sozinho."},
        {"n": "02 — DUPLO EFEITO", "name": "Sharpness V", "crit": True,
         "desc": "É o x da fórmula de Omnivamp. Sobe seu dano e sua cura por golpe (de 3 pra 5). Pare em 5."},
        {"n": "03 — SITUACIONAL", "name": "Smite", "crit": False,
         "desc": "Conta como damage_enchant_level. Contra undead, o bonus_enchant_damage chega a 12 em vez de 5. Não empilha com Sharpness."},
        {"n": "04 — DEPOIS DO CATALYST", "name": "Unbreaking · Mending", "crit": False,
         "desc": "Desnecessário se você gastar o Hardening Catalyst nela. Resolve o problema do Crimson Ingot de vez."},
    ],
    # ----- rotation --------------------------------------------------------- #
    "rotation_intro": (
        "O mod Death Knights mudou uma coisa na v0.5.0: habilidades melee como Festering "
        "Strike resetam o cooldown do ataque básico, te impedindo de dar o golpe normal "
        "dependendo da attack speed da arma."
    ),
    "rotation_logic": {
        "title": "A lógica invertida",
        "lines": [
            "<b>Arma rápida:</b> seu auto-attack é sua maior fonte de dano. Cada habilidade que você usa joga esse dano fora. Você é punido por jogar a classe.",
            "<b>Arma lenta (Attack Speed 1):</b> seu auto-attack já é raro. O reset custa quase nada. Você spamma habilidade de graça.",
            "A Darkin Blade tem o <b>menor Attack Speed do mod inteiro</b>. Ela é literalmente a arma que essa mecânica pede.",
        ],
    },
    "rotation": [
        {"key": "Abertura", "name": "Death Grip", "cooldown": "6s", "range": "ranged",
         "desc": "Puxa o inimigo até você. Você escolhe quando o combate começa — não é habilidade de dano."},
        {"key": "Sustentado", "name": "Festering Strike", "cooldown": "2.5s", "range": "melee",
         "desc": "Gastador melee que aplica Festering Wound. Reseta o auto-attack — na Darkin isso custa quase nada. O Omnivamp cura 1 + ceil(x/2) por habilidade."},
        {"key": "3+ alvos", "name": "Epidemic", "cooldown": "—", "range": "ranged",
         "desc": "AoE. Detona os Festering Wounds. O problema clássico de solo: ser cercado sem ninguém segurando aggro."},
        {"key": "À distância", "name": "Death Coil", "cooldown": "5s", "range": "ranged",
         "desc": "Projétil que estoura Festering Wounds. Cobre o buraco do melee puro quando o chão está em chamas ou o alvo recuou."},
        {"key": "Reposicionar", "name": "Sword Decimation", "cooldown": "—", "range": "melee",
         "desc": "Salte. Caia de alto. Dano em área escalando com a altura, cura pelo Omnivamp, zero dano de queda."},
        {"key": "Buff", "name": "Poção de Strength", "cooldown": "—", "range": "buff",
         "desc": "Ultra Heavy converte Strength em Haste 2 pós-hit. Attack speed numa arma lenta — a única forma de acelerar sem trocar de arma."},
        {"key": "Boss", "name": "Monte um cavalo", "cooldown": "—", "range": "buff",
         "desc": "Decaying Devotion dá dano bônus montado. Funciona em cavalo vanilla e no mount Nightmare. Quase ninguém usa."},
    ],
    # ----- boss loop -------------------------------------------------------- #
    "boss": {
        "name": "Decaying King",
        "intro": (
            "Ao morrer ele dropa quatro coisas: 500 de experiência, a Darkin Blade, um Lord "
            "Soul e o Withered Demon Heart. O que você chamou de \"fire soul\" é o Lord Soul."
        ),
        # Prominence II v3.1.0 retunou o boss. Guardamos os dois números.
        "hp_base": 600,
        "hp_prominence": 400,
        "damage_scale_prominence": 0.4,  # ~-60% no modpack
        "loop": [
            {"n": "01", "name": "Withered Demon Heart", "desc": "Clique com o botão direito no Blackstone Pedestal segurando o coração."},
            {"n": "02", "name": "O Rei retorna", "desc": "Ele se cura dano/5 + 2·atacantes com cada ataque não-projétil que acerta. Solo, esse termo é 2.", "gain": False},
            {"n": "03", "name": "Mais Lord Souls", "desc": "Material de craft das armas lendárias do mod.", "gain": True},
            {"n": "04", "name": "Mais Catalysts", "desc": "Dropa também do Night Lich. Se o modpack mantiver o drop, a escassez acaba.", "gain": True},
        ],
        # damage = valor base do mod; damage_prominence = aprox. no modpack (~40%)
        "attacks": [
            {"name": "Detonation", "damage": 50, "damage_prominence": 20, "desc": "Ele junta os braços e explode ao redor."},
            {"name": "Sword Slam", "damage": 30, "damage_prominence": 12, "desc": "Golpe frontal pesado na última posição do alvo."},
            {"name": "Spin", "damage": 10, "damage_prominence": 4, "desc": "Rotação com knockback — te joga longe, cuidado com a lava."},
            {"name": "Pull", "damage": 5, "damage_prominence": 2, "desc": "Puxão de longo alcance, setup pro próximo golpe."},
        ],
        "attacks_note": (
            "Ele se cura com cada ataque corpo-a-corpo que acerta. Não trade. Use Posture "
            "Break pra travá-lo e Sword Decimation pra sair do alcance. Fire Barrage, Wither "
            "Barrage e Magma Burst também estão no repertório (dano não listado na wiki)."
        ),
        "modpack_note": (
            "No Prominence II (v3.1.0) a vida do Decaying King caiu de 600 → 400 e o dano foi "
            "reduzido em ~60%. Os valores base do mod aparecem à esquerda; os do modpack, à direita."
        ),
    },
    # ----- catalyst decision ------------------------------------------------ #
    "catalyst": {
        "title": "Onde gastar o Catalyst",
        "lines": [
            "É um item do mod Things: você o aplica sobre um item com durabilidade numa bigorna, paga um custo em XP, e o item vira indestrutível. O catalyst é consumido.",
            "A Darkin Blade é reparada com Crimson Ingots — que vêm de Demon Hearts dropados por Withered Demons. É um farm chato e permanente. Um catalyst mata esse problema pra sempre.",
        ],
        "spend": [
            {"n": "PRIMEIRO", "t": "Darkin Blade"},
            {"n": "SEGUNDO", "t": "Plaguebringer"},
            {"n": "NUNCA", "t": "Gear intermediário"},
        ],
    },
    # ----- spec comparison (theming + context) ------------------------------ #
    "specs": [
        {"id": "unholy", "name": "Unholy", "role": "Disease / DoT",
         "desc": "Festering Wound empilha e estoura. Set Plaguebringer. A spec desta build.",
         "active": True},
        {"id": "blood", "name": "Blood", "role": "Tank / Sustain",
         "desc": "Dreno e autossustento. Set Crimson Guard, Tome of Vampiric Knowledge (v0.5.0)."},
        {"id": "frost", "name": "Frost", "role": "Burst / DPS",
         "desc": "A primeira spec (Beta 0.3.0). Set Frozen Champion. Decaying Devotion abre mão dela."},
    ],
    # ----- research transparency ------------------------------------------- #
    "research_notes": {
        "verified": (
            "Dano 11 · attack speed 1 · Ultra Heavy · reparo com Crimson Ingot; as fórmulas de "
            "Omnivamp, Sword Decimation e Stagger; a regra do Posture Break e do Calculated Fall; "
            "drops e re-invocação do Decaying King; os quatro spells Unholy e o reset de auto-attack "
            "da v0.5.0; Decaying Devotion +5 → +10 e HP do boss 600 → 400 no Prominence II v3.1.0; "
            "Hardening Catalyst dropando de Decaying King e Night Lich."
        ),
        "todo": [
            "Cooldown exato do Omnivamp (a wiki só diz \"entra em cooldown\").",
            "Bônus de dano montado do Decaying Devotion (guias citam ~50%, sem fonte oficial).",
            "Bônus de conjunto do Plaguebringer (não documentado — leia o tooltip in-game).",
            "Receita exata do Tome of Unholy Teachings e custos de recurso dos spells.",
            "Custo de XP e consumo do Hardening Catalyst na bigorna.",
        ],
    },
}


SOURCES = {
    "verified": [
        {
            "label": "Wiki oficial do mod (Marium's Soulslike Weaponry)",
            "url": "https://github.com/mariumbacchus/Soulslike-Weaponry/wiki",
            "covers": (
                "dano 11, attack speed 1, as três fórmulas do Omnivamp e do Sword Decimation, "
                "a regra do Ultra Heavy, o funcionamento do Stagger e do Posture Break, o efeito "
                "Calculated Fall, os drops e os ataques do Decaying King, a re-invocação pelo "
                "Blackstone Pedestal, e o reparo com Crimson Ingots."
            ),
        },
        {
            "label": "Death Knights (RPG Series) — CurseForge + Balancing Datapack",
            "url": "https://www.curseforge.com/minecraft/mc-mods/death-knights",
            "covers": (
                "os quatro spells Unholy (Festering Strike, Death Coil, Epidemic, Death Grip) e seus "
                "cooldowns, o Tome of Unholy Teachings, o set Plaguebringer, e o reset de ataque "
                "básico causado pelas habilidades melee (v0.5.0)."
            ),
        },
        {
            "label": "Changelog do Prominence II (Modrinth v3.1.0)",
            "url": "https://modrinth.com/modpack/prominence-2-fabric/version/3.1.0",
            "covers": (
                "Decaying Devotion +5 → +10, vida do Decaying King 600 → 400 e dano −60%, e as "
                "recompensas de Hardening Catalyst para o Night Lich e o Decaying King."
            ),
        },
        {
            "label": "Things mod — Hardening Catalyst (Wisp Forest)",
            "url": "https://guides.wispforest.io/things/items/hardening_catalyst/",
            "covers": "o mecanismo de tornar um item indestrutível na bigorna ao custo de XP.",
        },
    ],
    "unverified": [
        "O valor numérico do bônus de dano montado do Decaying Devotion. Circula como \"50%\" em "
        "guias de vídeo, sem fonte oficial. Leia o tooltip no jogo antes de comprometer pontos de talento.",
    ],
    "config_warning": (
        "O dev deixa dano de arma, dano de boss, vida de boss e cooldowns todos configuráveis. O "
        "Prominence II pode ter alterado qualquer número acima. Confirme no tooltip ou no EMI."
    ),
}


BUILDS = [DARKIN_BUILD]


def get_build(build_id: str) -> dict | None:
    for b in BUILDS:
        if b["id"] == build_id:
            return b
    return None
