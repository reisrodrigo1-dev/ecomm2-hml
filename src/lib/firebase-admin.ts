import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';

const requireEnv = (name: string) => {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
};

const getPrivateKey = () => {
  return requireEnv('FIREBASE_PRIVATE_KEY').replace(/\\n/g, '\n');
};

export const getFirebaseAdmin = () => {
  const existingApp = getApps()[0];

  const app =
    existingApp ??
    initializeApp({
      credential: cert({
        projectId: requireEnv('FIREBASE_PROJECT_ID'),
        clientEmail: requireEnv('FIREBASE_CLIENT_EMAIL'),
        privateKey: getPrivateKey()
      }),
      storageBucket: requireEnv('FIREBASE_STORAGE_BUCKET')
    });

  return {
    db: getFirestore(app),
    storage: getStorage(app)
  };
};
