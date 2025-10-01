import { Router, Request, Response } from 'express';
import { getUser, getUsers } from '../controllers/user.controller.js';
import authorize from '../middleware/auth.middleware.js';
import errorMiddleware from '../middleware/error.middleware.js';

const userRouter: Router = Router();

userRouter.get('/', getUsers);
userRouter.get('/:id', authorize, errorMiddleware, getUser);

userRouter.post('/', (req: Request, res: Response) : void => {
  res.send( { title: 'CREATE new user'} )
});

userRouter.put('/:id', (req: Request, res: Response) : void => {
  res.send( { title: 'UPDATE user details'} )
});

userRouter.delete('/:id', (req: Request, res: Response) : void => {
  res.send( { title: 'DELETE user'} )
});

export default userRouter;