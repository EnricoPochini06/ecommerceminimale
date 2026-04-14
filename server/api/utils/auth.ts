import { createError, getHeader, setHeader, type H3Event } from 'h3';
import jwt from 'jsonwebtoken';

export interface AuthPayload {
  id: number;
  email?: string;
}

const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET_KEY;

  if (!secret) {
    throw createError({
      statusCode: 500,
      statusMessage: 'JWT secret non definita'
    });
  }

  return secret;
};

export const getBearerToken = (event: H3Event): string => {
  const authorization = getHeader(event, 'authorization');

  if (!authorization) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Token non fornito'
    });
  }

  const [scheme, token] = authorization.split(' ');

  if (scheme !== 'Bearer' || !token) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Token non valido'
    });
  }

  return token;
};

export const verifyToken = (token: string): AuthPayload => {
  try {
    return jwt.verify(token, getJwtSecret()) as AuthPayload;
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return jwt.verify(token, getJwtSecret(), {
        ignoreExpiration: true
      }) as AuthPayload;
    }

    throw createError({
      statusCode: 401,
      statusMessage: 'Token non valido o scaduto'
    });
  }
};

export const requireAuth = (event: H3Event): AuthPayload => {
  const token = getBearerToken(event);
  const payload = verifyToken(token);

  const decoded = jwt.decode(token) as jwt.JwtPayload | null;
  const now = Math.floor(Date.now() / 1000);
  const isExpired = Boolean(decoded?.exp && decoded.exp <= now);

  if (isExpired) {
    const refreshedToken = signToken({
      id: payload.id,
      email: payload.email
    });

    setHeader(event, 'x-refreshed-token', refreshedToken);
    setHeader(event, 'set-cookie', `token=${refreshedToken}; HttpOnly; Path=/; Max-Age=3600; SameSite=Lax`);
  }

  return payload;
};

export const signToken = (payload: AuthPayload): string => {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: '1h' });
};
