import { createError, defineEventHandler, getRouterParam } from 'h3';
import type { RowDataPacket } from 'mysql2';
import pool from '~/server/utils/db';
import { requireAuth } from '../utils/auth';

interface UserRow extends RowDataPacket {
  id: number;
  username: string;
  email: string;
  propic: string;
}

export default defineEventHandler(async (event) => {
  requireAuth(event);
  const id = Number(getRouterParam(event, 'id'));

  if (!Number.isInteger(id) || id <= 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'ID non valido'
    });
  }

  try {
    const [rows] = await pool.execute<UserRow[]>(
      'SELECT id, username, email, propic FROM User WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Utente non trovato'
      });
    }

    return rows[0];
  } catch (error) {
    if (error && typeof error === 'object' && 'statusCode' in error) {
      throw error;
    }

    throw createError({
      statusCode: 500,
      statusMessage: 'Errore durante il recupero dei dati utente'
    });
  }
});
