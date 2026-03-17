"use server";
import { AuthError } from "next-auth";
import { signIn, signOut } from "../auth";
import { API_URL } from "@/env/server";
import { getUserAdmin } from "@/services/service-admin";

interface APISignInSchema {
	email: string;
	password: string;
}

// DO NOT CHANGE FETCH API TO WRAPPER API.POST, IT WILL BREAK
const signInService = async (data: APISignInSchema): Promise<User | null> => {
	const res = await fetch(`${API_URL}/api/studentlogin`, {
		method: "POST",
		body: JSON.stringify(data),
		headers: {
			"Content-Type": "application/json",
		},
	});

	if (!res.ok)
		throw new Error(`A autenticação falhou: ${res.status} ${res.statusText}`);

	const user: User = await res.json();

	if (!user.CustomerId) return null;

	const { data: adminUser } = await getUserAdmin({
		customerId: user.CustomerId,
	});

	return { ...user, Role: adminUser?.role ?? "USER" };
};

const login = async (value: APISignInSchema) => {
	try {
		await signIn("credentials", {
			email: value.email,
			password: value.password,
			redirect: false,
		});

		return { ok: true, data: null };
	} catch (e) {
		if (e instanceof AuthError) {
			switch (e.type) {
				case "CredentialsSignin":
					return { ok: false, data: "Credenciais inválidas" };
				case "CallbackRouteError":
					return { ok: false, data: "Credenciais inválidas" };
				default:
					return { ok: false, data: "Ocorreu um erro ao fazer login" };
			}
		}
	}
};

const logout = async () => {
	await signOut({ redirectTo: "https://meucurso.com.br", redirect: true });
};

export { signInService, login, logout };
