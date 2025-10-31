const mongoose = require('mongoose');

/**
 * Connect to MongoDB if MONGODB_URI is provided.
 * This function is safe to call even when no URI is present (it will log a warning).
 */
module.exports = function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn('MONGODB_URI not provided. Skipping MongoDB connection.');
    return;
  }

  mongoose
    .connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => {
      console.error('MongoDB connection error:', err.message || err);
    });
};
