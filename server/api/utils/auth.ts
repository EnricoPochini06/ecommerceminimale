import jwt from 'jsonwebtoken';
import { createError } from 'h3';

const secretKey = process.env.JWT_SECRET_KEY;
if (!secretKey) {
  throw new Error('JWT_SECRET_KEY non definita');
}

// Funzione per verificare il token e, se necessario, rinnovarlo
export const verifyToken = async (token: string) => {
  try {
    // Verifica il token
    const decoded = jwt.verify(token, secretKey) as { id: number; exp: number };
    
    // Se il token è valido e non scaduto, restituisce il decoded
    if (decoded.exp && decoded.exp > Math.floor(Date.now() / 1000)) {
      return decoded;
    }
    
    // Se il token è scaduto, rinnovalo
    return await refreshToken(decoded.id);
    
  } catch (err) {
    throw new Error('Token non valido o scaduto');
  }
};

// Funzione per rinnovare il token
export const refreshToken = async (userId: number) => {
  const newToken = jwt.sign(
    { id: userId },
    secretKey,
    { expiresIn: '1h' } // Durata del nuovo token (ad esempio 1 ora)
  );
  
  return { token: newToken, userId };
};