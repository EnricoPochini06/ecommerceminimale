import { createError, defineEventHandler } from 'h3';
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

export default defineEventHandler(async () => {
  try {
    const [rows] = await pool.execute<ProductRow[]>(
      'SELECT * FROM Prodotto WHERE in_evidenza = 1'
    );
    return rows;
  } catch {
    throw createError({
      statusCode: 500,
      statusMessage: 'Errore database'
    });
  }
});
