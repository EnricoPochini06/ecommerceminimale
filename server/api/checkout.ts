import { createError } from 'h3';
import jwt from 'jsonwebtoken';
import pool from '~/server/utils/db';
import { verifyToken } from './utils/auth'; 

export default defineEventHandler(async (event) => {
  const authHeader = event.req.headers['authorization'];
  if (!authHeader) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Token non fornito'
    });
  }

  const token = authHeader.split(' ')[1];

  // Verifica e rinnovamento del token (se scaduto)
  let decoded;
  try {
    decoded = await verifyToken(token);  // Verifica il token e rinnovalo se necessario
  } catch (err) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Token non valido o scaduto'
    });
  }

  const userId = decoded.id; // ID utente dal token decodificato

  // Recupera l'ID del prodotto dal corpo della richiesta
  const body = await readBody(event);
  const { productId } = body;

  if (!productId) {
    throw createError({
      statusCode: 400,
      statusMessage: 'ID prodotto mancante'
    });
  }

  try {
    const [result] = await pool.execute(
      `DELETE FROM Carrello WHERE user_id = ?`,
      [userId]
    );

    return {
      message: 'Prodotto rimosso dal carrello con successo',
      cartItem: result
    };
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Errore nella rimozione del prodotto dal carrello'
    });
  }
});