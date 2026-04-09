import pool from '~/server/utils/db';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { email, password } = body;

  // Verifica che email e password siano presenti
  if (!email || !password) {
    console.error('Errore: uno o più campi mancanti:', { email, password });
    throw createError({
      statusCode: 400,
      statusMessage: 'Email o password mancante',
    });
  }

  try {
    // Verifica se l'utente esiste
    console.log('Verifica se l\'utente esiste...');
    const [user] = await pool.execute('SELECT * FROM User WHERE email = ?', [email]);

    if (user.length === 0) {
      console.error('Errore: l\'utente non trovato per l\'email:', email);
      throw createError({
        statusCode: 401,
        statusMessage: 'Email o password errata',
      });
    }

    // Confronta la password con l'hash nel database
    console.log('Verifica della password...');
    const passwordMatch = await bcrypt.compare(password, user[0].password);

    if (!passwordMatch) {
      console.error('Errore: la password non corrisponde per l\'utente:', email);
      throw createError({
        statusCode: 401,
        statusMessage: 'Email o password errata',
      });
    }

    // Genera il token JWT
    console.log('Generazione del token JWT...');
    const token = jwt.sign(
      { id: user[0].id, email: user[0].email },
      process.env.JWT_SECRET_KEY,
      { expiresIn: '1h' }
    );

    if (event.node.req) {
      event.node.res.setHeader('Set-Cookie', `token=${token}; HttpOnly; Path=/; Max-Age=3600; SameSite=Lax; Secure`);
    }

    console.log('Login effettuato con successo!');
    return {
      message: 'Login effettuato con successo!',
      token,
      user: user[0],
    };

  } catch (error) {
    console.error('Errore durante il login:', error); // Log completo dell'errore

    if (error instanceof Error) {
      console.error('Dettagli dell\'errore:', error.message, error.stack);
    }

    throw createError({
      statusCode: 500,
      statusMessage: 'Errore nel login',
    });
  }
});