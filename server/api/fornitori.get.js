import pool from '~/server/utils/db';

export default defineEventHandler(async (event) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM Fornitore');
    return rows;
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Database error'
    });
  }
});