.PHONY: install dev run build backend frontend

install:
	pip install -r backend/requirements.txt
	cd frontend && npm install

backend:
	cd backend && python -m uvicorn main:app --reload --port 8000

frontend:
	cd frontend && npm run dev

dev:
	(cd backend && python -m uvicorn main:app --reload --port 8000 &) && cd frontend && npm run dev

build:
	cd frontend && npm run build

run:
	cd backend && python -m uvicorn main:app --port 8000
