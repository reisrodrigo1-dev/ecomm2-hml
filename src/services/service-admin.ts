"use server";

import { eq } from "drizzle-orm";
import { db, usersTable } from "@/db";
import type { SelectUser } from "@/db/schema";

export const getUserAdmin = async ({
	customerId,
}: {
	customerId: string;
}): Promise<ApiResponse<SelectUser | null>> => {
	const user = await db.query.usersTable.findFirst({
		where: eq(usersTable.customerId, customerId),
	});

	if (!user)
		return {
			ok: false,
			data: null,
			message: "Usuário não encontrado",
		};

	return {
		ok: true,
		data: user,
		message: null,
	};
};
