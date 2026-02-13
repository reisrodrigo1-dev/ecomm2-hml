import { relations } from "drizzle-orm";
import { usersTable } from "@/db/schema";

export const userRelations = relations(usersTable, () => ({}));
