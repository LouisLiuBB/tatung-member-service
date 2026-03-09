import { Router } from 'express';
import { LoginController } from '../controllers/LoginController';
import { createHandler } from '../helpers/handlerFactory';

const router = Router();

// TODO: 登入畫面
router.get('/', createHandler(LoginController, 'index'));

export default router;
