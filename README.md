# UI-form-web-scrapping

# UI Form Web Scraping Project

## Overview
This project replicates the first two steps of the Udyam registration process with:
- Web scraping (Python)
- Responsive frontend (Next.js + TypeScript + Tailwind CSS)
- REST API backend (Node.js + Express + Prisma + PostgreSQL)
- Full test coverage
- Dockerized deployment

## Structure
- `/scraper` — Python web scraper for Udyam portal
- `/frontend` — Next.js app for the UI form
- `/backend` — Node.js/Express API server
- `/docker` — Docker setup for deployment

## Features
- Dynamic form rendering from scraped schema
- Real-time validation (PAN, Aadhaar, etc.)
- Progress tracker and auto-fill city/state from PIN
- REST API with validation and PostgreSQL storage
- Unit tests for frontend and backend
- Dockerized, ready for Vercel/Netlify (frontend) and Railway/Heroku (backend)

## Setup
Each folder contains its own README for setup instructions.

---

Continue to next steps for detailed implementation in each folder.