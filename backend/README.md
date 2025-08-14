# Backend

This folder contains the Node.js/Express backend for form validation and data storage.

## Tech Stack
- Node.js
- Express
- Prisma ORM
- PostgreSQL
- Joi (for validation)

## Features
- REST API for form validation and submission
- Validation logic matches scraped rules
- Stores submissions in PostgreSQL
- Unit tests with Jest

## Usage
1. Install dependencies: `npm install`
2. Set up PostgreSQL and configure `.env`
3. Run migrations: `npx prisma migrate dev`
4. Start the server: `npm run dev`
