export default defineEventHandler(async (event) => {
  const token = getRequestHeader(event, 'Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Token non fornito',
    });
  }
 
});