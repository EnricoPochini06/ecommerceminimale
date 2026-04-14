import { createError, defineEventHandler } from 'h3';
import type { RowDataPacket } from 'mysql2';
import pool from '~/server/utils/db';
import { requireAuth } from './utils/auth';

interface CartItemRow extends RowDataPacket {
  id: number;
  nome: string;
  descrizione: string;
  prezzo: number;
  img: string;
  quantity: number;
}

export default defineEventHandler(async (event) => {
  const { id: userId } = requireAuth(event);

  try {
    const [cartItems] = await pool.execute<CartItemRow[]>(
      `SELECT p.id, p.nome, p.descrizione, p.prezzo, p.img, c.quantity
       FROM Carrello c
       JOIN Prodotto p ON c.product_id = p.id
       WHERE c.user_id = ?`,
      [userId]
    );

    return cartItems;
  } catch {
    throw createError({
      statusCode: 500,
      statusMessage: 'Errore nel recupero del carrello'
    });
  }
});
