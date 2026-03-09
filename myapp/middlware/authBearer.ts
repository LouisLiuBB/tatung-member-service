import { Request, Response } from 'express';

// check if the request has a valid Bearer token
export function authBearer(req: Request, res: Response, next: Function) {
  const authHeader = req.headers['authorization'];  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).send('Unauthorized');
  }
  next();
}