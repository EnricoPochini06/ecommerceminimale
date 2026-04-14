import { createError, defineEventHandler, getRouterParam } from 'h3';
import type { RowDataPacket } from 'mysql2';
import pool from '~/server/utils/db';

interface ProductRow extends RowDataPacket {
  id: number;
  nome: string;
  descrizione: string;
  prezzo: number;
  img: string;
  in_evidenza: number;
  quantita: number;
  fornitore_id: number;
}

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'));

  if (!Number.isInteger(id) || id <= 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'ID non valido'
    });
  }

  try {
    const [rows] = await pool.execute<ProductRow[]>(
      'SELECT * FROM Prodotto WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Prodotto non trovato'
      });
    }

    return rows[0];
  } catch (error) {
    if (error && typeof error === 'object' && 'statusCode' in error) {
      throw error;
    }

    throw createError({
      statusCode: 500,
      statusMessage: 'Errore database'
    });
  }
});
