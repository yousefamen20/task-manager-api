const mongoose = require('mongoose');

// Keep the connection promise on a global object so it survives between
// invocations when Vercel reuses a warm serverless function instance.
let cached = global._mongooseCache;
if (!cached) {
  cached = global._mongooseCache = { promise: null };
}

async function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri) {
    throw new Error('MONGODB_URI is not defined');
  }

  // 1 = already connected: reuse it
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, { serverSelectionTimeoutMS: 5000 })
      .catch((err) => {
        cached.promise = null; // allow a retry on the next request
        throw err;
      });
  }

  await cached.promise;
  return mongoose.connection;
}

module.exports = connectDB;