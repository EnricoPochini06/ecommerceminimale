import pool from '~/server/utils/db';

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id');
  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'ID is required'
    });
  }

  try {
      const [rows] = await pool.execute('SELECT * FROM Prodotto WHERE Prodotto.fornitore_id = ? ', [id]);
    if (rows.length === 0) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Product not found'
      });
    }
    return rows;
  } catch (error) {
    if (error.statusCode) throw error;
    throw createError({
      statusCode: 500,
      statusMessage: 'Database error'
    });
  }
});