import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/send-email", async (req, res) => {
  const { name, email, title, message } = req.body;

  let transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
      user: "tejasvinishelke91@gmail.com",
      pass: "tejasvinishelke91@gmail.com",
    },
  });

  let mailOptions = {
    from: "yourgmail@gmail.com",
    to: "tejasvinishelke91@gmail.com",
    subject: `Contact Us: ${title}`,
    html: `
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Subject:</strong> ${title}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ status: "Message sent successfully! 🎉" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: "Failed to send message." });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
