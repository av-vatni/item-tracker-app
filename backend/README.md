## Backend (Express + DynamoDB)

Environment variables required:

- `AWS_REGION`
- `DYNAMODB_TABLE_NAME`
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `PORT` (optional, default 4000)

Copy `.env.example` to `.env` and fill in values.

### Install & Run

```bash
cd backend
npm install
npm run db:ensure
npm run dev
```

### API Endpoints

- `GET /items` — list all items
- `GET /items/:id` — get item by id
- `POST /items` — create item `{ name, description }` (id auto-generated if omitted)
- `PUT /items/:id` — update item `{ name?, description? }`
- `DELETE /items/:id` — delete item

All responses are JSON. Errors include appropriate HTTP codes and `{ error }` message.

### Utilities

- `npm run db:ensure` — create the table if missing (on-demand capacity)
- `npm run db:delete` — delete the table
- `npm run dev:ensure` — ensure table then start dev server


