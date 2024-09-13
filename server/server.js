require('dotenv').config();

const express = require('express');
const axios = require('axios');
const rateLimit = require('express-rate-limit');
const metascraper = require('metascraper')([
  require('metascraper-title')(),
  require('metascraper-description')(),
  require('metascraper-image')(),
]);
const cheerio = require('cheerio');
const helmet = require('helmet');
const escapeHtml = require('escape-html');
const cookieParser = require('cookie-parser');
const Joi = require('joi');
const crypto = require('crypto');
const cors = require('cors');

const app = express();

function generateCSRFToken() {
  return crypto.randomBytes(32).toString('hex');
}


app.use(cors({
  // origin: process.env.REACT_APP_CLIENT_URL,
  // credentials: true,
}));

// Set up security middleware
app.use(helmet()); // Security middleware

// Set up middleware for parsing cookies and JSON bodies
app.use(cookieParser()); // Parse cookies
app.use(express.json()); // Parse JSON bodies

// Apply rate limiting
const limiter = rateLimit({
  windowMs: 1000, // 1 second window
  max: 5, // limit each IP to 5 requests per windowMs
  message: 'Too many requests from this IP, please try again after a second.',
});
app.use(limiter);

// Main route 
app.get('/', (req, res) => {
  const title = escapeHtml('Appointments Manager');

  res.send(`
    <html>
      <head>
        <title>${title}</title>
      </head>
      <body style="font-family: Arial, sans-serif; text-align: center; padding: 20px;">
        <h1>Welcome to the Appointments Manager Application Backend</h1>
      </body>
    </html>
  `);
});

app.get('/csrf-token', (_req, res) => {
  const token = generateCSRFToken();
  res.cookie('XSRF-TOKEN', token, {
    httpOnly: true, // Ensure the cookie is not accessible via JavaScript
    secure: true, // Ensure the cookie is only sent over HTTPS
    sameSite: 'Strict', // Ensure the cookie is not sent with cross-site requests
  });
  res.json({ csrfToken: token });
});


// Protected route for fetching metadata
app.post('/fetch-metadata', async (req, res) => {
  const csrfToken = req.headers['X-CSRF-Token'];
  if (csrfToken !== req.cookies['XSRF-TOKEN']) {
    return res.status(403).json({ message: 'Invalid CSRF token' });
  }
  // Validate the input URLs
  const { error } = Joi.array().items(Joi.string().uri()).min(3).required().validate(req.body.urls);

  if (error) {
    return res.status(400).json({
      message: 'Invalid input',
      details: error.details.map(detail => detail.message),
    });
  }

  const { urls } = req.body;
  console.log(urls);
});

const PORT = process.env.REACT_APP_PORT || 8000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  })
};

module.exports = app;