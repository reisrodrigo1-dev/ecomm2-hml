import { createEnv } from "@t3-oss/env-nextjs";
import z from "zod";

export const {
	NEXT_PUBLIC_BLOB_LINK: BLOB_URL,
	NEXT_PUBLIC_CAPTCHA_KEY: CAPTCHA_KEY,
	NEXT_PUBLIC_NEXTAUTH_URL: NEXTAUTH_URL,
} = createEnv({
	client: {
		NEXT_PUBLIC_CAPTCHA_KEY: z.string().nonempty(),
		NEXT_PUBLIC_NEXTAUTH_URL: z.string().nonempty(),
		NEXT_PUBLIC_BLOB_LINK: z.url().nonempty(),
	},
	experimental__runtimeEnv: {
		NEXT_PUBLIC_CAPTCHA_KEY: process.env.NEXT_PUBLIC_CAPTCHA_KEY,
		NEXT_PUBLIC_NEXTAUTH_URL: process.env.NEXT_PUBLIC_NEXTAUTH_URL,
		NEXT_PUBLIC_BLOB_LINK: process.env.NEXT_PUBLIC_BLOB_LINK,
	},
	emptyStringAsUndefined: true,
});
