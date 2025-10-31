require('dotenv').config();
const express = require('express');
const { resolve } = require('path');

const connectDB = require('./config/db');
const authRouter = require('./routes/auth');

const app = express();
const port = process.env.PORT || 3010;

// parse JSON bodies
app.use(express.json());

// static site
app.use(express.static('static'));

// API routes
app.use('/api', authRouter);

app.get('/', (req, res) => {
  res.sendFile(resolve(__dirname, 'pages/index.html'));
});

// connect to DB (skips if no MONGODB_URI present)
connectDB();

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});
