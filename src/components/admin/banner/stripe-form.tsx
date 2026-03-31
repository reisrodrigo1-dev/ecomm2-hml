"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { InputFile } from "@/components/form/input/input-file";
import { InputFormCustom } from "@/components/form/input/input-form-custom";
import { Spinner } from "@/components/special/spinner";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { useStripe } from "@/hooks/handle-create-stripe";
import {
	type AdminEditBannerStripe,
	adminEditBannerStripe,
} from "@/lib/validation/admin-form-validation";

const StripeForm = () => {
	const form = useForm<AdminEditBannerStripe>({
		resolver: zodResolver(adminEditBannerStripe),
		defaultValues: {
			url: "",
			campaignName: "",
		},
	});

	const { mutate, isPending } = useStripe();

	const reset = () => form.reset();

	const submit = (data: AdminEditBannerStripe) =>
		mutate(data, {
			onSuccess: () => form.reset(),
		});

	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit(submit)}
				className="col gap-5"
			>
				<div className="col gap-3">
					<InputFormCustom
						label="Link de redirecionamento"
						control={form.control}
						name="url"
						disabled={isPending}
					/>
					<InputFormCustom
						control={form.control}
						label="Nome da campanha"
						name="campaignName"
						disabled={isPending}
					/>
					<InputFile
						control={form.control}
						label="Imagem"
						name="image"
						type="file"
						disabled={isPending}
					/>
				</div>
				<div className="flex gap-5 self-end">
					<Button
						type="button"
						variant={"destructive"}
						onClick={reset}
						disabled={isPending}
					>
						Resetar
					</Button>
					<Button
						disabled={isPending}
						type="submit"
					>
						{isPending ? <Spinner /> : "Salvar"}
					</Button>
				</div>
			</form>
		</Form>
	);
};

export { StripeForm };
