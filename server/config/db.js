import mongoose from 'mongoose';

let cached = global._mongooseConn;
if (!cached) cached = global._mongooseConn = { conn: null, promise: null };

export const connectDB = async () => {
  if (cached.conn) return cached.conn;
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error('MONGO_URI is not set');

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, { bufferCommands: false })
      .then((m) => {
        console.log('MongoDB connected:', m.connection.host);
        return m;
      });
  }
  cached.conn = await cached.promise;
  return cached.conn;
};
