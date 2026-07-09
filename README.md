# Darkin Deathbringer — Prominence II Theorycrafter

Um **theorycrafter interativo** para a build *Darkin Blade — Unholy Death Knight (Solo)* do
modpack **Prominence II** (Minecraft). Nasceu como um guia HTML estático e foi reconstruído como um
app **React + Python**: as fórmulas do mod viraram **calculadoras ao vivo**, o visual é totalmente
**personalizável**, e todos os dados ficam num backend pesquisado e auditável.

> Mesmo objetivo do guia original — só que muito melhor: intuitivo, fluido, personalizável e com a
> informação verificada até onde as fontes oficiais permitem.

## O que tem de especial

- **Calculadoras interativas** — Omnivamp (breakpoints de cura), Sword Decimation (dano/raio por
  altura de queda) e Stagger/Posture Break saíram do papel: mexa nos sliders e os números, gráficos
  e visualizações reagem ao vivo.
- **Totalmente personalizável** — presets de espectro (Unholy/Blood/Frost/Molten), seletor de cor
  livre, intensidade do brilho, cantos retos↔arredondados, três pares tipográficos, densidade,
  animações e brasas on/off. Tudo salvo no navegador via CSS variables.
- **Dados pesquisados de verdade** — cada número é cruzado com a wiki oficial da Soulslike Weaponry,
  o changelog do Death Knights e o do Prominence II. Inclui as diferenças que o **modpack** introduz
  (vida do boss 600→400, dano −60%, Decaying Devotion +5→+10) e uma lista honesta do que ainda
  precisa ser confirmado in-game.
- **Backend como fonte da verdade** — o Python serve o conteúdo, tabelas pré-computadas (sliders sem
  latência) e endpoints de cálculo autoritativos. O motor de fórmulas é coberto por testes.

## Stack

| Camada   | Tecnologia                                             |
| -------- | ------------------------------------------------------ |
| Frontend | React 18 · Vite · TypeScript · Framer Motion           |
| Backend  | Python 3.11 · FastAPI · Uvicorn                        |
| Testes   | Pytest (motor de cálculo)                              |

## Estrutura

```
backend/
  app/
    calc.py     # motor de fórmulas puro (Omnivamp, Decimation, Stagger, boss heal…)
    data.py     # base de dados pesquisada da build + fontes
    models.py   # schemas Pydantic
    main.py     # API FastAPI + serve o frontend buildado
  tests/        # testes do motor de cálculo
frontend/
  src/
    calc.ts               # espelho instantâneo das fórmulas (feedback dos sliders)
    theme/ThemeContext.tsx # motor de temas (CSS variables + localStorage)
    components/            # seções, calculadoras, gráficos, drawer, figura SVG
    App.tsx               # shell: progresso de scroll, nav, drawer
```

## Como rodar

### Backend (porta 8000)

```bash
cd backend
uv venv .venv && source .venv/bin/activate      # ou: python -m venv .venv && source .venv/bin/activate
uv pip install -r requirements.txt              # ou: pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend (porta 5173, com proxy /api → 8000)

```bash
cd frontend
pnpm install      # ou npm install
pnpm dev          # abre http://localhost:5173
```

### Build de produção (backend serve tudo numa porta só)

```bash
cd frontend && pnpm build          # gera frontend/dist
cd ../backend && uvicorn app.main:app   # http://localhost:8000 serve API + SPA
```

## Testes

```bash
cd backend && source .venv/bin/activate && pytest
```

## API

| Método | Rota                     | Descrição                                       |
| ------ | ------------------------ | ----------------------------------------------- |
| GET    | `/api/health`            | healthcheck                                     |
| GET    | `/api/builds`            | lista de builds                                 |
| GET    | `/api/builds/{id}`       | build completa + tabelas pré-computadas + fontes|
| GET    | `/api/themes`            | presets de tema                                 |
| POST   | `/api/calc/omnivamp`     | cura por golpe para um nível de dano            |
| POST   | `/api/calc/decimation`   | raio/knockup/dano para uma altura de queda      |
| POST   | `/api/calc/stagger`      | posture loss e golpes até quebrar               |
| POST   | `/api/calc/boss-heal`    | autocura do Decaying King por golpe             |

## Fontes & precisão

Os valores são verificados contra a [wiki da Marium's Soulslike Weaponry](https://github.com/mariumbacchus/Soulslike-Weaponry/wiki),
o changelog do mod **Death Knights (RPG Series)** e o changelog do **Prominence II**. Como o modpack
deixa dano, vida de boss e cooldowns configuráveis, sempre confirme no tooltip in-game ou no EMI — a
seção "Confirmar in-game" do app lista tudo que nenhuma fonte oficial cravou.
