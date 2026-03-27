# Books Management System App 

A production-style, full‑stack Book Management application: React (Vite) frontend, Node.js + Express backend, MongoDB persistence, and AWS S3 profile-image uploads.

---

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Quickstart](#quickstart)
	- [Backend](#backend)
	- [Frontend](#frontend)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Deployment & Production Notes](#deployment--production-notes)
- [Known Issues & Recommendations](#known-issues--recommendations)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

This repository contains a Book Management system that provides:
- User registration and authentication (JWT)
- Profile image upload to AWS S3
- CRUD operations for books
- Reviews for books with soft-delete support
- A single-page React frontend that consumes the API

The project is split into two top-level folders: `server/` (API) and `client/` (frontend).

## Features

- User signup (with profile image upload)
- User login (JWT issuance)
- Protected endpoints for creating, updating and deleting books and reviews
- Book listing with filtering (by `userId`, `category`, `subcategory`) and sorting
- Soft-deletes for books and reviews
- Input validation via Mongoose and helper validators

## Architecture

- server/
	- index.mjs — app entry
	- config.mjs — environment configuration
	- src/controllers — request handlers
	- src/models — Mongoose schemas
	- src/middlewares — auth middleware
	- src/aws — S3 upload helper
- client/
	- src/ — React app (pages, components, services)

## Tech Stack

- Frontend: React (Vite), axios, react-router
- Backend: Node.js, Express, Mongoose (MongoDB)
- Auth: JSON Web Tokens (jsonwebtoken)
- Storage: AWS S3 (aws-sdk)
- File parsing: multer
- Password hashing: bcrypt

## Prerequisites

- Node.js (LTS recommended)
- MongoDB (local or Atlas)
- AWS account with S3 bucket and programmatic credentials

## Quickstart

Instructions assume you will run the backend and frontend separately from their respective folders.

### Backend

1. Open a terminal and install dependencies:

```bash
cd server
npm install
```

2. Create a `.env` file inside the `server/` folder with the required environment variables (see below).

3. Start the server:

```bash
# development
node index.mjs

# (optional) add to package.json for convenience:
# "start": "node index.mjs", "dev": "nodemon index.mjs"
```

The server listens on the `PORT` defined in the environment (defaults to `8080`).

### Frontend

1. Install dependencies and run the dev server:

```bash
cd client
npm install

# point the client to the API (optional, defaults to http://localhost:8080)
# create a .env.local at client/ with:
# VITE_API_URL=http://localhost:8080

npm run dev
```

The Vite dev server will open the app (typically at `http://localhost:5173`).

## Environment Variables

Place these variables in `server/.env` (or environment system) before starting the server.

- `MONGODB_URI` — MongoDB connection string
- `PORT` — Server port (optional, default 8080)
- `JWT_SECRET` — Secret used to sign JWT tokens
- `Access_key` — AWS access key ID (as referenced in `config.mjs`)
- `Secret_access_key` — AWS secret access key (as referenced in `config.mjs`)
- `region` — AWS region for the S3 bucket

Recommended (more common) environment variable names: `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` — consider aligning `config.mjs` with these names.

For the frontend, set `VITE_API_URL` (in `client/.env.local`) to the API base URL, e.g. `http://localhost:8080`.

## API Reference

All endpoints are rooted at the backend base URL (default `http://localhost:8080`).

Health
- `GET /` — Returns a simple health string.

Auth & User
- `POST /register` — Register a user (multipart/form-data).
	- Required fields: `title` (Mr/Mrs/Miss), `name`, `phone` (10 digits), `email`, `password`, `profileImage` (file).

	Example (curl):

	```bash
	curl -X POST http://localhost:8080/register \
		-F "title=Mr" \
		-F "name=John Doe" \
		-F "phone=1234567890" \
		-F "email=john@example.com" \
		-F "password=Passw0rd!" \
		-F "profileImage=@/path/to/photo.jpg"
	```

- `POST /login` — Login a user. Body: `{ "email": "...", "password": "..." }`.

	Example (curl):

	```bash
	curl -X POST http://localhost:8080/login \
		-H "Content-Type: application/json" \
		-d '{"email":"john@example.com","password":"Passw0rd!"}'
	```

	Response contains `token` (JWT). Use this token for protected endpoints.

- `GET /user/:id` — Get user details by id.

Books (Protected — requires `Authorization: Bearer <token>`)
- `POST /books` — Create a book. Body (JSON): `title, excerpt, userId, ISBN, category, subcategory, releasedAt (YYYY-MM-DD)`.
- `GET /books` — List books (optional query: `userId`, `category`, `subcategory`).
- `GET /books/:bookId` — Get book details including reviews.
- `PUT /books/:bookId` — Update a book.
- `DELETE /books/:bookId` — Soft-delete a book.

Reviews (Protected)
- `POST /books/:bookId/review` — Add a review. Body: `reviewedBy` (optional), `rating` (1–5), `review` (optional).
- `PUT /books/:bookId/review/:reviewId` — Update a review.
- `DELETE /books/:bookId/review/:reviewId` — Soft-delete a review.

Example: Create a book (curl)

```bash
curl -X POST http://localhost:8080/books \
	-H "Authorization: Bearer $TOKEN" \
	-H "Content-Type: application/json" \
	-d '{"title":"My Book","excerpt":"Summary","userId":"<USER_ID>","ISBN":"1234567890","category":"Fiction","subcategory":"Novel","releasedAt":"2023-12-01"}'
```

## Deployment & Production Notes

- Use a process manager (pm2, systemd, Docker) to run the server in production.
- Serve the built frontend (`client/dist`) from a static host or from a CDN.
- Do NOT commit `.env` or secrets to source control. Use a secret manager or environment injection in CI/CD.
- Ensure the S3 bucket is configured with correct permissions and the credentials used are limited to required operations.
- Enable HTTPS for production traffic.

## Known Issues & Recommendations

While auditing the codebase, a few inconsistencies and hardening opportunities were observed:

- Config / AWS keys naming: `config.mjs` and `src/aws/uploadFile.mjs` reference different property names (e.g., `accessKey` vs `secretKey`). Align environment variable names and `config.mjs` mapping. Consider using standard `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`.
- CORS: The API does not enable CORS. Add the `cors` middleware (`npm install cors`) and `app.use(cors())` so the frontend can call the API from a different origin during development.
- Multer / file handling: The server initializes `multer().any()` and controllers check both `req.file` and `req.files`. Standardize to a single approach (prefer `single('profileImage')` for the signup route).
- Package scripts: Add `start` and `dev` scripts to `server/package.json` for developer convenience.
- Add input sanitization and rate-limiting for production readiness.

## Contributing

Contributions are welcome. Please open issues for bugs or feature requests and submit PRs with clear scope and tests where applicable.

## License

This project does not include an open-source license file. Add a `LICENSE` at the repository root to clarify terms.

---

Questions? Open an issue or contact the maintainer.

