import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import itemsRouter from './routes/items.js';
import detect from 'detect-port';

dotenv.config();

const app = express();
const REQUESTED_PORT = Number(process.env.PORT) || 4000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'DynamoDB CRUD API' });
});

app.use('/items', itemsRouter);

// Global error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  res.status(status).json({ error: message });
});

async function start() {
  const freePort = await detect(REQUESTED_PORT);
  const port = freePort;
  if (port !== REQUESTED_PORT) {
    // eslint-disable-next-line no-console
    console.warn(`Port ${REQUESTED_PORT} is in use. Falling back to ${port}.`);
  }
  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`Server listening on http://localhost:${port}`);
  });
}

start().catch((e) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start server:', e);
  process.exit(1);
});


