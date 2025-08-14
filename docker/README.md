# Docker

This folder contains Dockerfiles and docker-compose setup for the frontend, backend, and database.

## Usage
- Build and run all services: `docker-compose up --build`
- Access frontend and backend via exposed ports.

## Structure
- `Dockerfile.frontend` — Next.js build
- `Dockerfile.backend` — Node.js/Express build
- `docker-compose.yml` — Orchestrates frontend, backend, and PostgreSQL
