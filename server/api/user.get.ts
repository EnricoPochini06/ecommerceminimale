import pool from '~/server/utils/db';
import jwt from 'jsonwebtoken';

export default defineEventHandler(async (event) => {
  const authHeader = event.req.headers['authorization'];
  if (!authHeader) {
    console.error('Token mancante');
    throw createError({ statusCode: 401, statusMessage: 'Token non fornito' });
  }

  const token = authHeader.split(' ')[1];
  const secretKey = process.env.JWT_SECRET_KEY;

  if (!secretKey) {
    console.error('JWT_SECRET_KEY non definita');
    throw createError({ statusCode: 500, statusMessage: 'JWT secret non definita' });
  }

  try {
    const decoded = jwt.verify(token, secretKey) as { id: number };
    console.log('Decoded token ID:', decoded.id);

    const [rows] = await pool.execute(
      'SELECT id, username, email, propic FROM User WHERE id = ?',
      [decoded.id]
    );

    if ((rows as any[]).length === 0) {
      throw createError({ statusCode: 404, statusMessage: 'User not found' });
    }

    return (rows as any[])[0];
  } catch (err: any) {
    console.error('Errore API /user:', err.message || err);
    throw createError({
      statusCode: 500,
      statusMessage: 'Errore durante il recupero dei dati utente'
    });
  }
});