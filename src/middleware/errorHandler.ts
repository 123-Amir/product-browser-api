import { Request, Response, NextFunction } from 'express';

export function errorHandler(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err.status === 400 || err.statusCode === 400 || err.message === 'Invalid cursor') {
    return res.status(400).json({ error: 'Bad request' });
  }
  if (err.status === 404 || err.statusCode === 404) {
    return res.status(404).json({ error: 'Not found' });
  }
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
}

export function notFoundHandler(_req: Request, res: Response) {
  res.status(404).json({ error: 'Not found' });
}
