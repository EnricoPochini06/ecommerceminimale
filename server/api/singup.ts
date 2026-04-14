import { createError, defineEventHandler, readBody } from 'h3';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import bcrypt from 'bcrypt';
import pool from '~/server/utils/db';
import { signToken } from './utils/auth';

interface SignupBody {
  username?: string;
  email?: string;
  password?: string;
  propic?: string;
}

interface ExistingUserRow extends RowDataPacket {
  id: number;
}

export default defineEventHandler(async (event) => {
  const body = await readBody<SignupBody>(event);
  const username = body?.username?.trim();
  const email = body?.email?.trim();
  const password = body?.password;
  const propic = body?.propic?.trim();

  if (!username || !email || !password || !propic) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Tutti i campi sono obbligatori.'
    });
  }

  try {
    const [existingUsers] = await pool.execute<ExistingUserRow[]>(
      'SELECT id FROM User WHERE email = ? OR username = ?',
      [email, username]
    );

    if (existingUsers.length > 0) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Username o email già in uso'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await pool.execute<ResultSetHeader>(
      'INSERT INTO User (username, email, password, propic) VALUES (?, ?, ?, ?)',
      [username, email, hashedPassword, propic]
    );

    const token = signToken({ id: result.insertId, email });

    return {
      message: 'Utente registrato con successo',
      token,
      user: {
        id: result.insertId,
        username,
        email,
        propic
      }
    };
  } catch (error) {
    if (error && typeof error === 'object' && 'statusCode' in error) {
      throw error;
    }

    throw createError({
      statusCode: 500,
      statusMessage: 'Errore nel salvataggio dell\'utente'
    });
  }
});
