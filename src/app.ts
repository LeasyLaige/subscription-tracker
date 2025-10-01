import express from 'express';

import { Request, Response } from 'express';
import { PORT } from './config/env.js';
import { Express } from 'express-serve-static-core';

import userRouter from './routes/user.routes.js';
import subscriptionRouter from './routes/subscription.routes.js';
import authRouter from './routes/auth.routes.js';
import connectToDatabase from './database/mongodb.js';
import errorMiddleware from './middleware/error.middleware.js';
import cookieParser from 'cookie-parser';
import arcjetMiddleware from './middleware/arcjet.middleware.js';
import workflowRouter from './routes/workflow.routes.js';


const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(arcjetMiddleware); 

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/subscriptions', subscriptionRouter);
app.use('/api/v1/workflows', workflowRouter);

app.use(errorMiddleware)

app.get('/', (req: Request, res: Response) : void => {
  res.send('Welcome to the Subscription Tracker API!');
});

app.listen(PORT as string, async () => {
  console.log(`Subscription Tracker API is running on http://localhost:${PORT}`);
  
  await connectToDatabase();
});

export default app;