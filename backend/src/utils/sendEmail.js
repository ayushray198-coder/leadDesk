import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const sendEmail = async ({ to, subject, otp, name }) => {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  try {
    await transporter.verify();

    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      html: `
        <h2>Hello ${name}</h2>
        <p>Your OTP is</p>
        <h1>${otp}</h1>
      `,
    });

    console.log(info.response);

    return info;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export default sendEmail;