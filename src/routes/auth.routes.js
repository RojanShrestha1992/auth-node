import router from "express";
import * as authController from '../controllers/auth.controller.js';
const authRouter = router();


/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 */
authRouter.post('/register', authController.register);
authRouter.get('/get-me', authController.getMe);
authRouter.get('/refresh-token', authController.refreshToken);


export default authRouter;