import { useMutation } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import type { RefObject } from "react";
import type ReCAPTCHA from "react-google-recaptcha";
import { toast } from "sonner";
import { RegisterError } from "@/errors/register-error";
import { replayPendingCart } from "@/lib/replay-pending-cart";
import type { RegisterSchemaType } from "@/lib/validation/form-validation";
import { login } from "@/services/service-auth";
import { signUp } from "@/services/service-register";
import { useModal } from "@/store/modal-store";
import { usePendingCart } from "@/store/pending-cart-store";

const handleSignUp = (captchaRef: RefObject<ReCAPTCHA | null>) => {
	const { handleRegisterModalOpen } = useModal();
	const router = useRouter();
	const queryClient = useQueryClient();

	const formatRequest = (data: RegisterSchemaType): RegisterSchemaType => {
		const { DateOfBirth, MainPhone, CPF } = data;

		return {
			...data,
			FullName: data.FullName.trim(),
			Email: data.Email.trim(),
			MainPhone: MainPhone.replace(/\D/g, ""),
			CPF: CPF.replace(/\D/g, ""),
			DateOfBirth: DateOfBirth.replace(/[/]/g, "-"),
		};
	};

	return useMutation({
		mutationKey: ["signup-mutation"],
		mutationFn: async ({
			data,
			token,
		}: {
			data: RegisterSchemaType;
			token: string;
		}) => {
			const result = await signUp({
				...formatRequest(data),
				Token: token,
			});

			if (!result.ok) throw new Error(result.data);

			await login({
				email: data.Email,
				password: data.Password,
			});

			return data;
		},

		onSuccess: async (data) => {
			const { pendingItem, clearPendingItem } = usePendingCart.getState();

			if (pendingItem) {
				try {
					await replayPendingCart(pendingItem);
					clearPendingItem();
					toast.success("Item adicionado ao carrinho após login!");
				} catch (error) {
					clearPendingItem();
					toast.error(
						error instanceof Error
							? error.message
							: "Erro ao adicionar item pendente ao carrinho.",
					);
				}
			}

			await queryClient.invalidateQueries({ queryKey: ["cart"] });
			toast.success("Conta criada com sucesso!");
			handleRegisterModalOpen();

			if (pendingItem?.redirectToCart) {
				router.push("/carrinho");
			}
		},

		onError: ({ message }) => {
			captchaRef.current?.reset();

			if (message.includes("REDIRECT")) return;

			let errorCode: RegisterErrors;

			switch (true) {
				case message.includes("CAPTCHA"):
					errorCode = "CAPTCHA";
					break;
				case message.includes("Invalid CPF"):
					errorCode = "INVALID_CPF";
					break;
				case message.includes("This user is already"):
					errorCode = "SAME_USER";
					break;
				case message.includes("CPF já foi usado"):
					errorCode = "SAME_CPF";
					break;
				case message.includes("email já está em uso"):
					errorCode = "SAME_EMAIL";
					break;
				default:
					errorCode = "DEFAULT";
			}

			toast.error(new RegisterError(errorCode).message);
		},
	});
};

export { handleSignUp };
