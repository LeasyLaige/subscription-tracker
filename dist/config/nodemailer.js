import nodemailer from 'nodemailer';
import { EMAIL_PASSWORD } from './env.js';
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'subscriptiontracker05@gmail.com',
        pass: EMAIL_PASSWORD
    }
});
export const accountEmail = 'subscriptiontracker05@gmail.com';
export default transporter;
//# sourceMappingURL=nodemailer.js.map