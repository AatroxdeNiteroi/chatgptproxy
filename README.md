# Teresópolis — Roteiro na serra

Um **roteiro de viagem** para Teresópolis (Serra dos Órgãos, RJ), pensado para
consultar **no celular durante a viagem**. Cada dia é dividido em três períodos
— **diurno**, **tarde** e **noturno** — e os programas ganham cor, ícone e
status para você bater o olho e entender o dia inteiro.

> Prioridade do projeto: visual intuitivo e agradável. Os jantares já
> combinados aparecem em destaque; o resto é sugestão editável, e os vagos
> ficam claramente marcados como "a definir".

## O que tem

- **Três períodos por dia** com cor própria — verde (diurno), âmbar (tarde),
  índigo (noturno) — para você ler o ritmo do dia num relance.
- **Seletor de dias** em trilho horizontal, com o dia de hoje já selecionado.
- **Status de cada programa** — Confirmado (combinado), Sugestão (editável),
  A definir (vago reservado) e Livre (folga) — com legenda no rodapé.
- **Noturnos combinados fixados** e em destaque: Viva Itália (sex), Imbuhy
  (dom) e Recanto Fondue (seg). Sábado à noite fica reservado "a definir".
- **Claro & escuro**, respeitando o tema do aparelho, com botão para alternar.
- **Roda offline**: o build single-file (`standalone/index.html`) abre no
  celular sem servidor nenhum.

## Stack

| Camada   | Tecnologia                               |
| -------- | ---------------------------------------- |
| Frontend | React 18 · Vite · TypeScript             |
| Backend  | Python 3.11 · FastAPI · Uvicorn          |
| Testes   | Pytest (dados do roteiro)                |
| Offline  | HTML/CSS/JS single-file (sem build)      |

## Estrutura

```
backend/
  app/
    data.py     # fonte única do roteiro (viagem, dias, períodos, programas)
    main.py     # API FastAPI (/api/itinerary) + serve o frontend
    models.py   # schemas Pydantic
  tests/        # testes garantindo que o roteiro bate com o combinado
frontend/
  src/
    api.ts      # busca /api/itinerary (com fallback embutido = roda sem backend)
    App.tsx     # a experiência: hero, trilho de dias, cards por período
    Ridge.tsx   # silhueta da serra (canvas) no topo
    icons.tsx   # ícones SVG inline
    types.ts    # tipos do roteiro
    styles/global.css
standalone/
  index.html    # build offline single-file — o mesmo roteiro, para o celular
```

`data.py` (Python), `api.ts` (React) e `standalone/index.html` compartilham o
mesmo roteiro. Ao editar um programa, ajuste os três para manter tudo em sincronia.

## Como rodar

### Backend (porta 8000)

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend (porta 5173, proxy /api → 8000)

```bash
cd frontend
pnpm install      # ou npm install
pnpm dev          # abre http://localhost:5173
```

### Build de produção (backend serve tudo numa porta só)

```bash
cd frontend && pnpm build          # gera frontend/dist
cd ../backend && uvicorn app.main:app   # http://localhost:8000 serve API + app
```

### Só o roteiro no celular (offline)

Abra `standalone/index.html` direto no navegador do celular — não precisa de
servidor, funciona sem internet.

## Testes

```bash
cd backend && source .venv/bin/activate && pytest
```

## API

| Método | Rota               | Descrição                                   |
| ------ | ------------------ | ------------------------------------------- |
| GET    | `/api/health`      | healthcheck                                 |
| GET    | `/api/itinerary`   | roteiro completo (viagem, períodos, dias)   |
| GET    | `/api/days/{key}`  | um dia específico (`qui`, `sex`, `sab`, …)  |

## O roteiro (9 – 14 de julho de 2026)

| Dia          | Diurno                         | Tarde                           | Noturno              |
| ------------ | ------------------------------ | ------------------------------- | -------------------- |
| Quinta 09/07 | Chegada / descanso             | Colina dos Mirantes             | Livre                |
| Sexta 10/07  | PARNASO (parque, trilhas)      | Mirante do Soberbo (pôr do sol) | **Viva Itália**      |
| Sábado 11/07 | Vale dos Frades (cachoeiras)   | Feirinha do Alto                | _a definir_          |
| Domingo 12/07| Granja Comary & vale           | Café colonial                   | **Imbuhy**           |
| Segunda 13/07| Mirante da Mulher de Pedra     | Cervejaria & compras            | **Recanto Fondue**   |
| Terça 14/07  | Café da manhã / check-out      | Retorno                         | Livre                |

Diurnos e tardes são **sugestões editáveis** — troque à vontade. Os noturnos em
negrito já estão combinados; ainda dá para preencher o sábado à noite.
