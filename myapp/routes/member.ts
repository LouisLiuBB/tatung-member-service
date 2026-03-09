import { Router } from 'express';
import { MemberController } from '../controllers/MemberController';
import { authBearer } from '../middlware/authBearer';
import { createHandler } from '../helpers/handlerFactory';

const router = Router();

// TODO 會員
router.get('/', authBearer, createHandler(MemberController, 'index'));

export default router;
