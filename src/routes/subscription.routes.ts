import { Router, Request, Response, RequestHandler } from 'express';
import authorize from '../middleware/auth.middleware.js';
import { createSubscription, getUserSubscriptions } from '../controllers/subscription.controller.js';

const subscriptionRouter: Router = Router();

subscriptionRouter.get('/', (req: Request, res: Response) : void => {
  res.send({ title: 'GET all subscriptions' })
});
subscriptionRouter.get('/:id', (req: Request, res: Response) : void => {
  res.send({ title: 'GET subscription details' })
});
subscriptionRouter.get('/user/:id', authorize, getUserSubscriptions as RequestHandler);
subscriptionRouter.get('/upcoming-renewals', (req: Request, res: Response) : void => {
  res.send({ title: 'GET upcoming renewals' })
});


subscriptionRouter.post('/', authorize, createSubscription as RequestHandler);

subscriptionRouter.put('/:id', (req: Request, res: Response) : void => {
  res.send({ title: 'UPDATE subscription' })
});
subscriptionRouter.put('/:id/cancel', (req: Request, res: Response) : void => {
  res.send({ title: 'CANCEL subscription' })
});


subscriptionRouter.delete('/:id', (req: Request, res: Response) : void => {
  res.send({ title: 'DELETE subscription' })
});


export default subscriptionRouter;
