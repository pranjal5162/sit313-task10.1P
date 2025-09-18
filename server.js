import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import sgMail from '@sendgrid/mail';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 8000;

// Enable CORS for frontend
app.use(cors({ origin: 'http://localhost:5173' }));

// Parse JSON requests
app.use(bodyParser.json());

// SendGrid setup
sgMail.setApiKey(process.env.SEND_API);

// POST endpoint to send welcome email
app.post('/send-email', async (req, res) => {
  const { email, subject, text } = req.body;

  if (!email) return res.status(400).send('Email is required');

  const msg = {
    to: email,
    from: 'pranjalkatiyar997@gmail.com', // Verified sender
    subject: subject || 'Welcome!',
    text: text || 'Hello, welcome new subscriber!',
  };

  try {
    await sgMail.send(msg);
    res.send('Welcome email sent successfully!');
  } catch (err) {
    console.error('SendGrid error:', err);
    res.status(500).send('Failed to send email.');
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
