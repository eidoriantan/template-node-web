import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import 'dotenv/config';

import epCars from './cars/';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('build'));

app.use('/api/cars', epCars);

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err)
  res.json({
    success: false,
    message: err.message
  })
})

const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

process.on('SIGTERM', async () => {
  console.log('SIGTERM signal received: gracefully shutting down')
  server.close();
});

export { app, server };
