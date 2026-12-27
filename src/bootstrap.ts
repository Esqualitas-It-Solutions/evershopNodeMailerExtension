import { registerEmailService } from '@evershop/evershop/lib/mail/emailHelper';
import nodemailer from "nodemailer";

export default () => {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_SERVER,
    port: process.env.SMTP_PORT,
    secure: process.env.SMTP_SECURE == 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  registerEmailService({
    sendEmail: async (args) => {
      try {
        const info = await transporter.sendMail({
          from: args.from,
          to: args.to,
          subject: args.subject,
          html: args.body,
        });

        console.log("Message sent: %s", info.messageId);
      } catch (error) {
        throw new Error(`Resend failed to send the email: ${error}`);
      }
    }
  });
};