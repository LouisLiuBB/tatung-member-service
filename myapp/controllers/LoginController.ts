import { Request, Response } from 'express';
import { TatungService } from '../services/TatungService';

export class LoginController {

  public async index(_req: Request, res: Response) {

    try {
      const result = await TatungService.registerAccount({
        "registerToken": "string",
        "name": "string",
        "password": "Aa12345678",
        "birthday": "2026-03-09T04:15:01.932Z",
        "sex": "M",
        "zip": "string",
        "city": "string",
        "district": "string",
        "address": "string",
        "mobile": "string",
        "email": "string",
        "homePhoneArea": "string",
        "homePhone": "string",
        "homePhoneExtension": "string",
        "marketSurvey": "string",
        "favoriteShop": "string",
        "clientId": "string",
        "clientSecret": "string"
      });
      res.json(result);
    } catch (err: any) {
      res.status(err.status).json(err.data);
    }
  }
}
