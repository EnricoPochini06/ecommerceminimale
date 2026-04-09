import { createError } from 'h3';
import jwt from 'jsonwebtoken';
import pool from '~/server/utils/db';

export default defineEventHandler(async (event) => {
  const authHeader = event.req.headers['authorization'];
  if (!authHeader) {
    throw createError({ statusCode: 401, statusMessage: 'Token non fornito' });
  }

  const token = authHeader.split(' ')[1];
  const secretKey = process.env.JWT_SECRET_KEY;
  if (!secretKey) {
    throw createError({ statusCode: 500, statusMessage: 'JWT secret non definita' });
  }

  let decoded;
  try {
    decoded = jwt.verify(token, secretKey) as { id: number };
  } catch (err) {
    throw createError({ statusCode: 401, statusMessage: 'Token non valido o scaduto' });
  }

  const userId = decoded.id;
  const [cartItems] = await pool.execute(
    `SELECT p.id, p.nome, p.descrizione, p.prezzo, p.img, c.quantity 
     FROM Carrello c JOIN Prodotto p ON c.product_id = p.id 
     WHERE c.user_id = ? `,
    [userId]
  );

  return cartItems;
});