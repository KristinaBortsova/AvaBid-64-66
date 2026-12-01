import express from 'express';
import prisma from '../prisma.js';

const router = express.Router();

// GET /api/categories — список всех категорий
router.get('/', async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { id: 'asc' },
    });
    res.json(categories);
  } catch (error) {
    console.error('[ERROR /api/categories]', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

export default router;