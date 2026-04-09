import pool from '~/server/utils/db';

export default defineEventHandler(async (event) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM Prodotto WHERE in_evidenza = 1');
    return rows;
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Database error'
    });
  }
});