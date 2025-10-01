import dayjs from 'dayjs';
import Subscription from '../models/subscription.model.js';
import { createRequire } from 'module';
import { sendReminderEmail } from '../utils/send-email.js';

import type { SubscriptionData } from '../utils/send-email.js';

const require = createRequire(import.meta.url);
const { serve } = require('@upstash/workflow/express');

const REMINDERS = [7, 5, 2, 1]; // days before renewal


type WorkflowCtx<P> = {
  requestPayload: P;
  run<T>(name: string, fn: () => Promise<T> | T): Promise<T>;
  sleepUntil(label: string, date: Date): Promise<void>;
};


export const sendReminders = serve(async (context: WorkflowCtx<{ subscriptionId: string }>) => {
  const { subscriptionId } = context.requestPayload;
  const subscription = await fetchSubscription(context, subscriptionId);

  if (!subscription || subscription.status !== 'active') return;

  const renewalDate = dayjs(subscription.renewalDate);

  if (renewalDate.isBefore(dayjs())) {
    console.log(`Renewal date has passed for subscription ${subscriptionId}. Stopping workflow.`);
    return;
  }

  for (const daysBefore of REMINDERS) {
    const reminderDate = renewalDate.subtract(daysBefore, 'day');

    if (reminderDate.isAfter(dayjs())) {
      await sleepUntilReminder(context, `Reminder ${daysBefore} days before`, reminderDate);
    }
    
    // Ensure subscription is a plain object and user has name and email
    const subObj = subscription;
    // Ensure user is populated and has name/email
    const user = subObj.user && typeof subObj.user === 'object' && 'name' in subObj.user && 'email' in subObj.user
    ? subObj.user as { name: string; email: string }
    : { name: '', email: '' };
    
    const subData: SubscriptionData = {
      ...subObj,
      frequency: subObj.frequency ?? '', // Ensure frequency is always a string
      renewalDate: subObj.renewalDate ? new Date(subObj.renewalDate) : new Date(),
      user: {
        name: user.name,
        email: user.email,
      }
    };

    if (dayjs().isSame(reminderDate, 'day')) {
      await triggerReminder(context, `${daysBefore} days before reminder`, subData);
    }
  }
});

const fetchSubscription = async (context: WorkflowCtx<{ subscriptionId: string }>, subscriptionId: string) => {
  return await context.run('get subscription', async () => {
    return Subscription.findById(subscriptionId).populate('user', 'name email');
  })
}

const sleepUntilReminder = async (context: WorkflowCtx<{ subscriptionId: string }>, label: string, date: dayjs.Dayjs) => {
  console.log(`Sleeping until ${label} reminder for subscription ${context.requestPayload.subscriptionId} at ${date.toISOString()}`);

  await context.sleepUntil(label, date.toDate());
}

const triggerReminder = async (
  context: WorkflowCtx<{ subscriptionId: string }>,
  label: string,
  subscription: SubscriptionData
): Promise<void> => {
  return await context.run(label, async () => {
    console.log(`Triggering ${label} reminder for subscription ${context.requestPayload.subscriptionId}`);

    sendReminderEmail(
      subscription.user.email,
      label,
      subscription
    );
  });
}

