import { Request, Response } from 'express';
import { startKyc } from './service';
export async function createOnboarding(req: Request, res: Response){
  const payload = req.body;
  const result = await startKyc(payload);
  res.status(201).json(result);
}
