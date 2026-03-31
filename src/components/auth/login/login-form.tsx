"use client";
import { zodResolver, zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { useLogin } from "@/hooks/handle-login";
import { type LoginSchemaType, loginSchema } from "@/lib/form-validation";
import {
	type LoginSchemaType,
	loginSchema,
} from "@/lib/validation/form-validation";
import { useLogin } from "@/services/client/service-auth-client";
import { useModal } from "@/store/modal-store";

const LoginForm = () => {
	const form = useForm<LoginSchemaType>({
		resolver: zodResolver(loginSchema),
		defaultValues: {
			email: "",
			password: "",
		},
	});
	const { mutateAsync: login, isPending } = useLogin();

	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit((e) => login(e))}
				className="col gap-6 "
			>
				<FormField
					control={form.control}
					name="email"
					render={({ field }) => (
						<FormItem>
							<FormLabel>Email</FormLabel>
							<FormControl>
								<Input
									autoComplete="off"
									{...field}
								/>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>
				<FormField
					control={form.control}
					name="password"
					render={({ field }) => (
						<FormItem>
							<FormLabel>Senha</FormLabel>
							<FormControl>
								<PasswordInput {...field} />
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>

				<Button
					variant={"mc"}
					type="submit"
					disabled={isPending}
				>
					Entrar
				</Button>
			</form>
		</Form>
	);
};

export { LoginForm };
