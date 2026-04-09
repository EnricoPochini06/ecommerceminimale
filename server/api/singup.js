import pool from '~/server/utils/db';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { username, email, password, propic } = body;

  // Verifica che i campi siano presenti
  if (!username || !email || !password || !propic) {
    console.error('Errore: uno o più campi mancanti:', { username, email, password, propic });
    throw createError({
      statusCode: 400,
      statusMessage: 'Tutti i campi sono obbligatori.',
    });
  }

  try {
    // Verifica se l'utente esiste già
    console.log('Verifica se l\'utente esiste già...');
    const [existingUser] = await pool.execute('SELECT * FROM User WHERE email = ? OR username = ?', [email, username]);

    if (existingUser.length > 0) {
      console.error('Errore: l\'utente esiste già:', existingUser);
      throw createError({
        statusCode: 400,
        statusMessage: 'Username o email già in uso',
      });
    }

    // Hash della password
    console.log('Hashing della password...');
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log('Password hashata con successo.');

    // Esegui la query di inserimento
    console.log('Esecuzione della query di inserimento utente...');
    const [result] = await pool.execute(
      'INSERT INTO User (username, email, password, propic) VALUES (?, ?, ?, ?)',
      [username, email, hashedPassword, propic]
    );

    // Verifica se l'inserimento è stato effettuato correttamente
    console.log('Utente inserito con successo:', result);

    // Crea il token JWT
    const token = jwt.sign(
      { id: result.insertId, email: email },
      process.env.JWT_SECRET_KEY,
      { expiresIn: '1h' }
    );

    return {
      message: 'Utente registrato con successo!',
      token,
      user: { id: result.insertId, email: email, username, propic },
    };

  } catch (error) {
    console.error('Errore durante il salvataggio dell\'utente:', error); // Log dell'errore completo

    // Log delle informazioni dell'errore
    if (error instanceof Error) {
      console.error('Dettagli dell\'errore:', error.message, error.stack);
    }

    throw createError({
      statusCode: 500,
      statusMessage: 'Errore nel salvataggio dell\'utente',
    });
  }
});