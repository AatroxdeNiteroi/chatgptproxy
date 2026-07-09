.PHONY: install backend frontend build test dev

install:
	cd backend && uv venv .venv && . .venv/bin/activate && uv pip install -r requirements.txt
	cd frontend && pnpm install

backend:
	cd backend && . .venv/bin/activate && uvicorn app.main:app --reload

frontend:
	cd frontend && pnpm dev

build:
	cd frontend && pnpm build

test:
	cd backend && . .venv/bin/activate && pytest -q

# Build the SPA then serve everything from FastAPI on :8000
dev: build
	cd backend && . .venv/bin/activate && uvicorn app.main:app
