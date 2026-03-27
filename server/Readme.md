# Book Management API

A lightweight RESTful API for managing users, books and reviews — built with Node.js, Express and MongoDB. Profile images are uploaded to AWS S3.

---

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Requirements](#requirements)
- [Environment Variables](#environment-variables)
- [Install & Run](#install--run)
- [API Endpoints](#api-endpoints)
- [Data Models](#data-models)
- [S3 Uploads](#s3-uploads)
- [Notes & Known Issues](#notes--known-issues)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

This repository contains the backend for a Book Management service with endpoints for user registration, book CRUD operations and book reviews. Users upload a profile image (stored on S3), books can be created/updated/deleted, and reviews can be added/edited/soft-deleted.

## Features

- User registration with profile image upload (S3)
- JWT-protected book and review endpoints
- Book listing with filtering and sorting
- Soft-delete support for books and reviews
- Input validation using Mongoose and helper validators

## Tech Stack

- Node.js + Express
- MongoDB with Mongoose
- AWS S3 (aws-sdk) for file uploads
- JSON Web Tokens (jsonwebtoken)
- Multer for parsing file uploads
- bcrypt for password hashing
- dotenv for configuration

## Requirements

- Node.js installed (LTS recommended)
- MongoDB instance (connection string)
- AWS account with an S3 bucket and programmatic credentials

## Environment Variables

Create a `.env` file in the project root and set the following variables (as referenced in `config.mjs`):

```
MONGODB_URI=your_mongo_connection_string
PORT=8080
JWT_SECRET=your_jwt_secret
Access_key=YOUR_AWS_ACCESS_KEY_ID
Secret_access_key=YOUR_AWS_SECRET_ACCESS_KEY
region=your_aws_region
```

Note: The codebase contains a few config/property name inconsistencies (see "Notes & Known Issues" below). Use the environment variable names above as a starting point.

## Install & Run

Install dependencies:

```
npm install
```

Start the server:

```
node index.mjs
```

(You can use `nodemon index.mjs` for development if you have `nodemon` installed.)

The server binds to the port set in `PORT` (defaults to 8080).

## API Endpoints

Health
- `GET /` — Basic health check; returns "Book Management".

User
- `POST /register` — Register a new user (multipart/form-data). Required fields: `title` (Mr/Mrs/Miss), `name`, `phone` (10 digits), `email`, `password` (8-15 chars, mixed), `profileImage` (file). Optional: `address` (JSON).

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

- `GET /user/:id` — Get user details by user id.

Books (Protected — requires Authorization header `Bearer <token>`)
- `POST /books` — Create a book. Required: `title`, `excerpt`, `userId`, `ISBN`, `category`, `subcategory`, `releasedAt` (YYYY-MM-DD).
- `GET /books` — List books. Optional query filters: `userId`, `category`, `subcategory`.
- `GET /books/:bookId` — Get book details with reviews.
- `PUT /books/:bookId` — Update book (fields in request body).
- `DELETE /books/:bookId` — Soft-delete book.

Reviews (Protected)
- `POST /books/:bookId/review` — Add a review. Body: `reviewedBy` (default "Guest"), `rating` (1-5 required), `review` (optional).
- `PUT /books/:bookId/review/:reviewId` — Update review.
- `DELETE /books/:bookId/review/:reviewId` — Soft-delete review.

Authentication
- The API expects a JWT in the `Authorization` header as `Bearer <token>`.
- Note: There is no login route in the current code. You will need to implement a login/token-issuance endpoint or otherwise supply valid JWTs for protected routes.

## Data Models (summary)

User
- `title` (Mr|Mrs|Miss), `name`, `phone`, `email`, `password` (hashed), `address` (street, city, pincode), `profileImage` (S3 URL)

Book
- `title`, `excerpt`, `userId` (ref User), `ISBN`, `category`, `subcategory`, `releasedAt` (Date), `reviews` (Number), `isDeleted`, `deletedAt`

Review
- `bookId` (ref Book), `reviewedBy`, `reviewedAt`, `rating` (1-5), `review`, `isDeleted`

## S3 Uploads

- The code uploads files to the S3 bucket named `book-management-backend` (see `src/aws/uploadFile.mjs`).
- Ensure that the bucket exists and the AWS credentials set in environment variables have `s3:PutObject` permissions.
- The upload path uses the `book-management/` prefix and generates unique object keys with timestamps.

## Notes & Known Issues

The following inconsistencies were observed while inspecting the codebase — please review and correct as needed before deployment:

- `config.mjs` exposes `jwtSecret`, but `src/middlewares/auth.mjs` uses `config.secretToken`. Align these to the same property (recommended: `JWT_SECRET` → `config.jwtSecret` and use it in the middleware).
- `config.mjs` exposes `accessKey` while `src/aws/uploadFile.mjs` uses `config.secretKey` for `accessKeyId`. Make the AWS credential property names consistent (e.g., `accessKeyId` and `secretAccessKey`).
- `src/controllers/userController.mjs` expects a single `file` object (`req.file`) but the application registers `multer().any()` (which may populate `req.files`). Normalize how multer is configured and how files are accessed.
- There is no login/token-issuance endpoint to obtain JWTs for protected routes. Add a login endpoint that issues tokens using the configured JWT secret.
- `package.json` currently lacks `start`/`dev` scripts. Consider adding:

```json
"scripts": {
	"start": "node index.mjs",
	"dev": "nodemon index.mjs"
}
```

## Contributing

Contributions are welcome. Open an issue or submit a PR with a clear description and tests where appropriate. Follow the existing code style and include descriptive commit messages.

## License

This project does not include a license file. Add a LICENSE to clarify usage and distribution terms.

---


