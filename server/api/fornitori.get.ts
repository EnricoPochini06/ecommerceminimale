import { createError, defineEventHandler } from 'h3';
import type { RowDataPacket } from 'mysql2';
import pool from '~/server/utils/db';

interface FornitoreRow extends RowDataPacket {
  id: number;
  nome: string;
  indirizzo: string;
  telefono: string;
}

export default defineEventHandler(async () => {
  try {
    const [rows] = await pool.execute<FornitoreRow[]>('SELECT * FROM Fornitore');
    return rows;
  } catch {
    throw createError({
      statusCode: 500,
      statusMessage: 'Errore database'
    });
  }
});
