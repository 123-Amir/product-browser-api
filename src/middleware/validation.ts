import { Request, Response, NextFunction } from 'express';

export function validateQueryParams(req: Request, res: Response, next: NextFunction) {
  const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 20;
  if (isNaN(limit) || limit < 1 || limit > 100) {
    res.status(400).json({ error: 'limit must be between 1 and 100' });
    return;
  }
  next();
}
