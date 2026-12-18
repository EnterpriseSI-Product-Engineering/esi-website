import mongoose from "mongoose";

// Cache on globalThis so dev hot-reload doesn't open a new connection per edit.
const cache = (globalThis._mongo ??= { promise: null });

export function connectDB() {
  // Drop a failed attempt from the cache so the next request retries.
  cache.promise ??= mongoose.connect(process.env.MONGODB_URI).catch((e) => {
    cache.promise = null;
    throw e;
  });
  return cache.promise;
}
