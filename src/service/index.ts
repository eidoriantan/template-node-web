import express from 'express';
import cors from 'cors';
import 'dotenv/config';

import epCars from './cars/';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('build'));

app.use('/api/cars', epCars);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
