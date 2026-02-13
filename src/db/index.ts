import { drizzle } from "drizzle-orm/postgres-js";

// biome-ignore lint/style/noNonNullAssertion: <pra não bugar>
export const db = drizzle(process.env.DATABASE_URL!);
