import { createEnv } from "@t3-oss/env-nextjs";
import z from "zod";

export const {
	API_ECOMM_PREFIX: API_URL,
	AUTH_SECRET,
	DATABASE_URL,
	PORT,
} = createEnv({
	server: {
		PORT: z.coerce.number().default(3000),
		API_ECOMM_PREFIX: z
			.string()
			.default("https://apiecommerce.meucurso.com.br"),
		DATABASE_URL: z.string().nonempty(),
		AUTH_SECRET: z.string().nonempty(),
	},
	experimental__runtimeEnv: {},
	emptyStringAsUndefined: true,
});
