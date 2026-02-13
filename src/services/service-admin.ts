"use server";

import { eq } from "drizzle-orm";
import { db } from "@/db";
import { type SelectUser, usersTable } from "@/db/schema";
import serviceSession from "@/services/service-session";

export const getUserAdmin = async (): Promise<
	ApiResponse<SelectUser | null>
> => {
	const session = await serviceSession();

	if (!session?.user)
		return {
			ok: false,
			data: null,
			message: "teste",
		};

	const user = await db
		.select()
		.from(usersTable)
		.where(eq(usersTable.email, session.user.Email));

	if (!user[0])
		return {
			ok: false,
			data: null,
			message: "Usuário não encontrado",
		};

	return {
		data: user[0],
		message: null,
		ok: true,
	};
};
