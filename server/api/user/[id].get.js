import pool from '~/server/utils/db';

export default defineEventHandler(async (event) => {
  const token = event.headers['authorization']?.split(' ')[1];
  if (!token) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Token non fornito'
    });
  }

  try {
    const decoded = verify(token, process.env.JWT_SECRET_KEY);

    const userId = decoded.id;

    // Recupera l'utente dal database
    const [rows] = await pool.execute('SELECT id, username, email, propic FROM User WHERE id = ?', [userId]);

    if (rows.length === 0) {
      throw createError({
        statusCode: 404,
        statusMessage: 'User not found'
      });
    }

    return rows[0];  // Restituisci i dati dell'utente
  } catch (error) {
    if (error.statusCode) throw error;
    throw createError({
      statusCode: 500,
      statusMessage: 'Error retrieving user data'
    });
  }
});