# 🏔️ Bariloche Trip Planner

App de planejamento da viagem a **San Carlos de Bariloche (24 → 31)**, feito em **Python (FastAPI)** + **React (Vite)**.

## Funcionalidades

### 🗺️ Aba Mapa
- Parte da premissa de que a base é o hotel **Bjerghus Bariloche** (Cerro Otto, ~Av. de los Pioneros km 4) — **personalizável por endereço** (busca com geocodificação OpenStreetMap/Nominatim).
- Pontos de **café da manhã / cafeterias** próximos, com distância em linha reta até o hotel.
- Os **programas mais tradicionais de Bariloche** marcados no mapa (Circuito Chico, Cerro Campanario, Catedral, Colonia Suiza, Llao Llao, Isla Victoria, etc.).
- Filtros por categoria e lista lateral ordenada por proximidade.

> Coordenadas dos pontos são aproximadas — confirme o endereço exato antes de sair.

### 🗓️ Aba Roteiro
- Quadro com os dias **24 a 31**, inteiramente personalizável.
- **Biblioteca de programas reutilizáveis** (café da manhã, café da tarde, passeios…): arraste e solte em qualquer dia, quantas vezes quiser.
- Vários programas **pré-criados** + criação de novos (nome, emoji, categoria, notas).
- Marcar como **feito ✓**, mover entre dias, reordenar dentro do dia, remover.
- Tudo é salvo automaticamente no backend (arquivo `backend/data.json`).

## Como rodar

### 1. Instalar dependências
```bash
make install
```

### 2. Desenvolvimento (backend :8000 + frontend :5173 com hot reload)
```bash
make dev
```
Abra http://localhost:5173

### 3. Produção (build do React servido pelo FastAPI)
```bash
make build
make run
```
Abra http://localhost:8000

## Estrutura
```
backend/   FastAPI — API REST + persistência em JSON + proxy de geocodificação
frontend/  React + Vite + Leaflet — UI com abas Mapa e Roteiro
```

## API (resumo)
| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/state` | Estado completo (settings, lugares, programas, roteiro) |
| PUT | `/api/settings` | Atualiza hotel/base (nome, endereço, lat/lng) |
| GET | `/api/geocode?q=` | Busca endereço (Nominatim) |
| POST | `/api/programs` | Cria programa reutilizável |
| DELETE | `/api/programs/{id}` | Remove programa da biblioteca |
| POST | `/api/schedule` | Coloca um programa em um dia |
| PATCH | `/api/schedule/{id}` | Marca feito, move de dia, reordena, edita |
| DELETE | `/api/schedule/{id}` | Remove do dia |
