## AWS DynamoDB Full-Stack CRUD App

This is a simple full-stack application with an Express.js backend using AWS DynamoDB and a React (Vite) frontend styled with Tailwind CSS.

### Prerequisites

- Node.js 18+
- An AWS account with credentials for DynamoDB
- A DynamoDB table with primary partition key `id` (String)

### Project Structure

- `backend/` — Express API connecting to DynamoDB
- `frontend/` — Vite React app with Tailwind

---

## Backend

1. Copy environment file:

```bash
cp backend/.env.example backend/.env
```

2. Set environment variables in `backend/.env`:

- `AWS_REGION`
- `DYNAMODB_TABLE_NAME`
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `PORT` (optional)

3. Install and run:

```bash
cd backend
npm install
npm run dev
```

API endpoints (JSON):

- `GET /items`
- `GET /items/:id`
- `POST /items` body: `{ name, description }` (optional `id`)
- `PUT /items/:id` body: `{ name?, description? }`
- `DELETE /items/:id`

### DynamoDB Table

Create a table named by `DYNAMODB_TABLE_NAME` with partition key:

- `id` (String)

---

## Frontend

1. Copy environment file:

```bash
cp frontend/.env.example frontend/.env
```

2. Optionally set `VITE_API_BASE` to your backend URL.

3. Install and run:

```bash
cd frontend
npm install
npm run dev
```

Open the app at the URL printed by Vite (default `http://localhost:5173`).

---

## Test CRUD

1. Start backend and frontend as above.
2. In the UI:
   - Add new item with name and description.
   - Edit an item and save.
   - Delete an item.
3. Use a tool like curl/Postman to call API directly if desired.

```bash
curl http://localhost:4000/items
```

---

## Notes

- The backend uses AWS SDK v3 with `DynamoDBDocumentClient`.
- IDs are generated with UUID v4 when not provided.
- Errors return proper HTTP status codes with `{ error: string }`.


