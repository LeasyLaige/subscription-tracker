import { emailTemplates } from "./email-template.js";
import dayjs from "dayjs";
import transporter, { accountEmail } from "../config/nodemailer.js";

export type SubscriptionData = {
  user: { name: string; email: string };
  name: string;
  renewalDate: Date;
  price: number;
  currency: string;
  frequency: string;
  paymentMethod: string;
}

export const sendReminderEmail = async (to: string, type: string, subscription: SubscriptionData) => {
  if (!to || !type) throw new Error('Email and type are required to send an email');

  const template = emailTemplates.find(t => t.label === type);

  if (!template) throw new Error(`No email template found for type: ${type}`);

  const mailInfo = {
    userName: subscription.user.name,
    subscriptionName: subscription.name,
    renewalDate: dayjs(subscription.renewalDate).format('MMM D, YYYY'),
    planName: subscription.name,
    price: `${subscription.currency} ${subscription.price} ${subscription.frequency}`,
    paymentMethod: subscription.paymentMethod,
    accountSettingsLink: "https://your-app.com/account/settings", // Replace with actual link if available
    supportLink: "https://your-app.com/support", // Replace with actual link if available
    daysLeft: dayjs(subscription.renewalDate).diff(dayjs(), 'day')
  }

  const message = template.generateBody(mailInfo);
  const subject = template.generateSubject(mailInfo);

  const mailOptions = {
    from: accountEmail,
    to: to,
    subject: subject,
    html: message
  }

  await transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Error sending email:', error);
    } else {
      console.log('Email sent:', info.response);
    }
  });
}