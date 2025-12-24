const nodemailer = require("nodemailer");

const { NODE_EMAIL, NODE_PASS } = require("./server-config");
const AppError = require("../utils/errors/app-error");

const Transport = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: NODE_EMAIL,
    pass: NODE_PASS,
  },
});

async function sendEmail({ to, subject, text }) {
  try {
    const response = await Transport.sendMail({
      from: NODE_EMAIL,
      to: to,
      subject: subject,
      text: text,
    });
    return response;
  } catch (error) {
    throw new AppError(
      "Failed to send email",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

module.exports = {
  sendEmail,
};
