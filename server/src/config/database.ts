import mongoose from 'mongoose';

export async function connectDatabase(uri?: string) {
  if (!uri) {
    console.info('MongoDB disabled: tutorials are served from local metadata.');
    return;
  }
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  console.info('MongoDB connected.');
}

export async function disconnectDatabase() {
  await mongoose.disconnect();
}
