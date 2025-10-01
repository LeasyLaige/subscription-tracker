import { Response, NextFunction, Request } from 'express';
import Subscription from '../models/subscription.model.js';
import { workflowClient } from '../config/upstash.js';
import { SERVER_URL } from '../config/env.js';

export const createSubscription = async (req: Request & { user?: { _id: string } }, res: Response, next: NextFunction) => {
  try {
    const subscription = await Subscription.create({
      ...req.body,
      user: req.user?._id as string,
    });

    const { workflowRunId } = await workflowClient.trigger({
      url: `${SERVER_URL}/api/v1/workflows/subscription/reminder`,
      body: { subscriptionId: subscription._id.toString() },
      headers: { 'content-type': 'application/json' },
      retries: 0,
    });

    res.status(201).json({
      success: true,
      subscription,
      workflowRunId: workflowRunId
    });
  } catch (error) {
    next(error);
  }
}  

export const getUserSubscriptions = async (req: Request & { user?: { _id: string } }, res: Response, next: NextFunction) => {
  try {
    if (req.user?._id.toString() !== req.params.id) {
      const error = new Error('You are not the owner of this account') as Error & { statusCode?: number };
      error.statusCode = 401;
      throw error;
    }

    const subscriptions = await Subscription.find({ user: req.params.id });
    res.status(200).json(subscriptions);
  } catch (error) {
    next(error);
  }
}