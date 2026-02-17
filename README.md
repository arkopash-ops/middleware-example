# Middleware Example API

A TypeScript + Express + MongoDB backend that demonstrates middleware usage and role-based user management.

## What It Does

- Creates users with a role.
- Seeds default roles on first database connection.
- Returns all users or users filtered by role.
- Restricts the system to only one `DIRECTOR` user.
- Logs every request with timestamp, method, and URL.
- Centralizes API error responses through error middleware.

## Tech Stack

- Node.js
- TypeScript
- Express
- MongoDB (Mongoose)
- CORS

## Project Structure

```text
src/
├── app.ts
├── server.ts
├── config/
│ └── db.ts
├── controllers/
│ └── user.controller.ts
├── middlewares/
│ ├── error.middleware.ts
│ └── logger.middleware.ts
├── models/
│ ├── role.model.ts
│ └── user.model.ts
├── routes/
│ └── user.routes.ts
├── services/
│ └── user.service.ts
├── types/
│ └── user.types.ts
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js 18+
- MongoDB running locally on `mongodb://localhost:27017`

## Installation

```bash
npm install
```

## Run the Project

Development mode:

```bash
npm run dev
```

Build:

```bash
npm run build
```

Run compiled output:

```bash
npm start
```

Server runs on `http://localhost:8080`.

## Database Notes

The app currently connects to:

```text
mongodb://localhost:27017/myUsers
```

On first run, it seeds these roles:

- `DIRECTOR`
- `SCIENTIST`
- `ENGINEER`
- `COMMUNICATION`
- `PUBLIC`

## API Endpoints

Base path: `/user`

### Create User

`POST /user`

Request body:

```json
{
  "name": "Aryan",
  "role": "DIRECTOR"
}
```

Success response: `201`

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Aryan",
    "role": "..."
  }
}
```

### Get All Users

`GET /user`

Success response: `200`

```json
{
  "success": true,
  "message": "Users retrieved successfully.",
  "length": 1,
  "data": []
}
```

### Get Users By Role

`GET /user/role/:role`

Example:

```http
GET /user/role/SCIENTIST
```

Success response: `200`

```json
{
  "success": true,
  "message": "Users by Role retrieved successfully.",
  "length": 1,
  "data": []
}
```

## Business Rules

- User creation fails if the role does not exist.
- Only one user can have role `DIRECTOR`.
- `GET /user` returns an error if no users exist.
- `GET /user/role/:role` returns an error if the role does not exist or no users are assigned to that role.

## Error Format

All handled errors return:

```json
{
  "success": false,
  "message": "Error message"
}
```

## Quick Test

You can use `test.REST` in this repo (VS Code REST Client style) to quickly test:

- `POST /user`
- `GET /user`
- `GET /user/role/SCIENTIST`
