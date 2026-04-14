import { createError, defineEventHandler, readBody } from 'h3';
import type { ResultSetHeader } from 'mysql2';
import pool from '~/server/utils/db';
import { requireAuth } from './utils/auth';

interface AddToCartBody {
  productId?: number;
}

export default defineEventHandler(async (event) => {
  const { id: userId } = requireAuth(event);
  const body = await readBody<AddToCartBody>(event);
  const productId = Number(body?.productId);

  if (!Number.isInteger(productId) || productId <= 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'ID prodotto mancante'
    });
  }

  try {
    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO Carrello (user_id, product_id, quantity)
       VALUES (?, ?, 1)
       ON DUPLICATE KEY UPDATE quantity = quantity + 1`,
      [userId, productId]
    );

    return {
      message: 'Prodotto aggiunto al carrello con successo',
      cartItem: result
    };
  } catch {
    throw createError({
      statusCode: 500,
      statusMessage: 'Errore nell\'aggiungere il prodotto al carrello'
    });
  }
});
