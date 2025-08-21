import { Router } from 'express';
import asyncWrap from '../utils/async-wrap';

const router = Router();
router.get('/', asyncWrap(async (req, res) => {
  await new Promise(resolve => setTimeout(resolve, 1500));
  res.json([
    {
      id: 1,
      brand: 'Toyota',
      model: 'Raize'
    },
    {
      id: 2,
      brand: 'Toyota',
      model: 'Corolla'
    }
  ]);
}));

export default router;
