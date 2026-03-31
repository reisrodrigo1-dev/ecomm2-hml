import { DATABASE_URL } from '@/env/server';
import { defineConfig } from 'drizzle-kit';


export default defineConfig({
  schema: './src/db/index.ts',
  out: './src/db/migrations',
  dialect: 'postgresql',
  verbose: true,
  strict: true,
  dbCredentials: {
    url: DATABASE_URL,
  },
});
