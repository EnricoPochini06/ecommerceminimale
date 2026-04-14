import { createError, defineEventHandler, getQuery } from 'h3';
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
  const query = getQuery(event);
  const search = String(query.q ?? '').trim();

  if (!search) {
    return [];
  }

  try {
    const [rows] = await pool.execute<ProductRow[]>(
    `SELECT *
     FROM Prodotto
     WHERE nome LIKE CONCAT('%', ?, '%')
       OR descrizione LIKE CONCAT('%', ?, '%')`,
     [search, search]
    );
    

    return rows;
  } catch {
    throw createError({
      statusCode: 500,
      statusMessage: 'Errore database'
    });
  }
});
