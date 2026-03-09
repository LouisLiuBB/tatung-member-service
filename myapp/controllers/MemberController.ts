import { Request, Response } from 'express';
import { TatungService } from '../services/TatungService';

export class MemberController {

  public async index(_req: Request, res: Response) {

    try {
      const result = await TatungService.getMemberVirCoupon('accessToken');
      res.json(result);
    } catch (err: any) {
      res.status(err.status).json(err.data);
    }
  }
}