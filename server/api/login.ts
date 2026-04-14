import { createError, defineEventHandler, readBody } from 'h3';
import type { RowDataPacket } from 'mysql2';
import bcrypt from 'bcrypt';
import pool from '~/server/utils/db';
import { signToken } from './utils/auth';

interface LoginBody {
  email?: string;
  password?: string;
}

interface UserRow extends RowDataPacket {
  id: number;
  username: string;
  email: string;
  password: string;
  propic: string;
}

export default defineEventHandler(async (event) => {
  const body = await readBody<LoginBody>(event);
  const email = body?.email?.trim();
  const password = body?.password;

  if (!email || !password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email o password mancante'
    });
  }

  try {
    const [users] = await pool.execute<UserRow[]>(
      'SELECT * FROM User WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      throw createError({
        statusCode: 401,
        statusMessage: 'Email o password errata'
      });
    }

    const user = users[0];
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      throw createError({
        statusCode: 401,
        statusMessage: 'Email o password errata'
      });
    }

    const token = signToken({ id: user.id, email: user.email });

    event.node.res.setHeader(
      'Set-Cookie',
      `token=${token}; HttpOnly; Path=/; Max-Age=3600; SameSite=Lax`
    );

    return {
      message: 'Login effettuato con successo',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        propic: user.propic
      }
    };
  } catch (error) {
    if (error && typeof error === 'object' && 'statusCode' in error) {
      throw error;
    }

    throw createError({
      statusCode: 500,
      statusMessage: 'Errore nel login'
    });
  }
});
