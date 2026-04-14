import { createError, defineEventHandler } from 'h3';
import type { ResultSetHeader } from 'mysql2';
import pool from '~/server/utils/db';
import { requireAuth } from './utils/auth';

export default defineEventHandler(async (event) => {
  const { id: userId } = requireAuth(event);

  try {
    const [result] = await pool.execute<ResultSetHeader>(
      'DELETE FROM Carrello WHERE user_id = ?',
      [userId]
    );

    return {
      message: 'Checkout completato con successo',
      cartItem: result
    };
  } catch {
    throw createError({
      statusCode: 500,
      statusMessage: 'Errore durante il checkout'
    });
  }
});
