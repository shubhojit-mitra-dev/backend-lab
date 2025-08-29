import express from 'express';
import itemsRouter from './Items/Items.routes.js';

export const app = express();

app.use(express.json());

app.use('/api/items', itemsRouter);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!', error: err.message });
});