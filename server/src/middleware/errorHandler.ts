import type { ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';
import { HttpError } from '../utils/HttpError.ts';

export const errorHandler: ErrorRequestHandler = (error: unknown, _request, response, _next) => {
  if (error instanceof ZodError) {
    response.status(400).json({ error: { message: 'Invalid request', details: error.issues } });
  } else if (error instanceof HttpError) {
    response.status(error.status).json({ error: { message: error.message } });
  } else {
    console.error('Unhandled API error:', error);
    response.status(500).json({ error: { message: 'Unable to process this request. Check the server logs.' } });
  }
};
