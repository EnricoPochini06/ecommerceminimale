import { createError } from 'h3';
import jwt from 'jsonwebtoken';
import pool from '~/server/utils/db';
import { verifyToken } from './utils/auth';  // Importa la funzione per verificare/rinnovare il token

export default defineEventHandler(async (event) => {
  const authHeader = event.req.headers['authorization'];

  if (!authHeader) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Token non fornito'
    });
  }

  const token = authHeader.split(' ')[1];  // Estrai il token dall'header

  if (!token) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Token non valido'
    });
  }

  // Verifica e rinnovo del token (se scaduto)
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
    // Aggiungi il prodotto al carrello (inserimento o aggiornamento della quantità)
    const [result] = await pool.execute(
      `INSERT INTO Carrello (user_id, product_id, quantity)
       VALUES (?, ?, 1)
       ON DUPLICATE KEY UPDATE quantity = quantity + 1`,
      [userId, productId]
    );

    return {
      message: 'Prodotto aggiunto al carrello con successo',
      cartItem: result
    };
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Errore nell\'aggiungere il prodotto al carrello'
    });
  }
});