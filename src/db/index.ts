import { drizzle } from "drizzle-orm/postgres-js";
import * as relations from "./relations";
import * as schema from "./schema";
import { DATABASE_URL } from "@/env/server";

export * from "./relations";
export * from "./schema";

export const db = drizzle(DATABASE_URL, {
	schema: { ...schema, ...relations },
});
