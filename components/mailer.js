const mail = require('nodemailer');

// mail engine
const transporter = mail.createTransport({
  host: process.env.MAILER_HOST,
  port: process.env.MAILER_PORT,
  secure: true,
  auth: {
    user: process.env.MAILER_USER,
    pass: process.env.MAILER_PASSWORD
  }
});

//Send email from 'f' to 't'
const sendTo = async (f, t, subject, body) => {
  const mailOptions = {
    from: f,
    to: t,
    subject: subject,
    html: body
  };

  await transporter.sendMail(mailOptions, (err, info) => {
    if (err) {
      res.json({result: "failed", message: err.message});
    } else {
      res.json({result: "success", message: "email sent successfully"});
    }
  });

};

module.exports = {sendTo};